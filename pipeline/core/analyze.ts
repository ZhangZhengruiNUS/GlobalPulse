import type {
  Citation,
  CollectedItem,
  StoryAnalysis,
  StoryAnalysisBlock,
  StoryCluster
} from "../../shared/contracts";
import { normalizeWhitespace, unique } from "../../shared/helpers";

export function analyzeCluster(
  cluster: Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] }
): StoryAnalysis {
  const citations = buildCitations(cluster.member_items);
  const citationIndex = new Set(citations.map((citation) => citation.id));
  const primary = cluster.member_items[0];
  const secondary = cluster.member_items[1];
  const summaryFacts: StoryAnalysisBlock[] = [
    {
      label: "发生了什么",
      text: normalizeWhitespace(
        `当前聚合到 ${cluster.member_items.length} 条相关报道，覆盖 ${cluster.source_spread.length} 个媒体来源。主线信息显示：${primary.title_original}。`
      ),
      citation_ids: citations.slice(0, Math.min(2, citations.length)).map((citation) => citation.id)
    }
  ];

  if (secondary) {
    summaryFacts.push({
      label: "补充信息",
      text: normalizeWhitespace(`${secondary.source_name} 提供了额外时间线或背景信息，说明事件仍在持续演进。`),
      citation_ids: [buildCitationId(secondary)]
    });
  }

  const perspectiveComparison = buildPerspective(cluster, citations);
  const uncertaintyPoints = buildUncertainty(cluster, citations);
  const publicReaction = buildPublicAttention(cluster, citations);

  return {
    story_id: cluster.story_id,
    summary_facts: summaryFacts.map((block) => sanitizeBlock(block, citationIndex)),
    perspective_comparison: perspectiveComparison.map((block) => sanitizeBlock(block, citationIndex)),
    uncertainty_points: uncertaintyPoints.map((block) => sanitizeBlock(block, citationIndex)),
    public_reaction: publicReaction.map((block) => sanitizeBlock(block, citationIndex)),
    citations
  };
}

function buildCitations(items: CollectedItem[]): Citation[] {
  return items.map((item) => ({
    id: buildCitationId(item),
    source_id: item.source_id,
    source_name: item.source_name,
    title: item.title_original,
    url: item.canonical_url,
    published_at: item.published_at,
    country: item.country,
    language: item.language
  }));
}

function buildCitationId(item: CollectedItem): string {
  return `${item.source_id}:${item.id}`;
}

function buildPerspective(
  cluster: Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] },
  citations: Citation[]
): StoryAnalysisBlock[] {
  if (cluster.country_spread.length >= 2) {
    const countries = cluster.country_spread.join("、");
    return [
      {
        label: "跨国覆盖",
        text: `本条故事已被 ${countries} 等国家或地区来源持续跟进，说明它不只是单一媒体系统内部的热点。`,
        citation_ids: citations.slice(0, Math.min(3, citations.length)).map((citation) => citation.id)
      }
    ];
  }

  return [
    {
      label: "覆盖集中",
      text: `当前报道仍主要集中在 ${cluster.country_spread[0] ?? "单一"} 媒体系统，后续应补充更多国家样本再做更强结论。`,
      citation_ids: citations.slice(0, 2).map((citation) => citation.id)
    }
  ];
}

function buildUncertainty(
  cluster: Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] },
  citations: Citation[]
): StoryAnalysisBlock[] {
  const headlineTokens = unique(
    cluster.member_items.flatMap((item) =>
      item.title_original
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length > 4)
    )
  );

  const disagreement =
    cluster.member_items.length >= 2 && headlineTokens.length >= cluster.member_items.length * 3;

  return [
    {
      label: disagreement ? "焦点差异" : "待核实点",
      text: disagreement
        ? "不同来源对同一事件的标题焦点并不完全一致，人工审阅时应区分事实差异与编辑角度差异。"
        : "当前样本的表述方向相对一致，但具体细节仍应以后续原始报道更新为准。",
      citation_ids: citations.slice(0, Math.min(3, citations.length)).map((citation) => citation.id)
    }
  ];
}

function buildPublicAttention(
  cluster: Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] },
  citations: Citation[]
): StoryAnalysisBlock[] {
  return [
    {
      label: "公众关注信号",
      text: `本轮尚未接入 X / Reddit 官方接口，当前仅依据 ${cluster.member_items.length} 条媒体跟进和 ${cluster.country_spread.length} 个国家样本推断其关注度处于${
        cluster.rank_score >= 7 ? "较高" : "观察中"
      }状态。`,
      citation_ids: citations.slice(0, Math.min(2, citations.length)).map((citation) => citation.id)
    }
  ];
}

function sanitizeBlock(block: StoryAnalysisBlock, validIds: Set<string>): StoryAnalysisBlock {
  return {
    ...block,
    citation_ids: block.citation_ids.filter((citationId) => validIds.has(citationId))
  };
}
