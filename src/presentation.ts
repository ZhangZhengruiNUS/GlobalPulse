import type { Citation, StoryAnalysis, StoryAnalysisBlock, StoryCluster } from "./types";

const BROKEN_TEXT_PATTERN = /�|鈥|銆|锛|鏈|褰撳|鍙戠敓|鍏紬|鏃堕棿|鏉ユ簮|妫€|璺ㄥ浗|寰呮牳|鍖哄煙|鎺掑簭|鏁呬簨|鏈€鏂/;

export function getReadableStory(story: StoryCluster): StoryCluster {
  const summary = isBrokenText(story.summary) ? buildFallbackSummary(story) : story.summary;
  const analysis = buildReadableAnalysis(story);

  return {
    ...story,
    summary,
    analysis
  };
}

export function getStorySignalLabel(story: StoryCluster): string {
  if (story.country_spread.length >= 3) {
    return "跨区域扩散";
  }
  if (story.source_spread.length >= 3) {
    return "多来源跟进";
  }
  if (story.rank_score >= 12) {
    return "高优先级";
  }
  return "持续观察";
}

export function isBrokenText(value?: string | null): boolean {
  if (!value) {
    return false;
  }
  return BROKEN_TEXT_PATTERN.test(value);
}

function buildReadableAnalysis(story: StoryCluster): StoryAnalysis {
  const citations = story.analysis.citations.length ? story.analysis.citations : buildCitations(story);

  return {
    story_id: story.story_id,
    summary_facts: normalizeBlocks(story.analysis.summary_facts, buildFactsBlock(story, citations)),
    perspective_comparison: normalizeBlocks(
      story.analysis.perspective_comparison,
      buildPerspectiveBlock(story, citations)
    ),
    uncertainty_points: normalizeBlocks(story.analysis.uncertainty_points, buildUncertaintyBlock(story, citations)),
    public_reaction: normalizeBlocks(story.analysis.public_reaction, buildPublicSignalBlock(story, citations)),
    citations
  };
}

function normalizeBlocks(blocks: StoryAnalysisBlock[], fallback: StoryAnalysisBlock[]): StoryAnalysisBlock[] {
  if (!blocks.length || blocks.some((block) => isBrokenText(block.label) || isBrokenText(block.text))) {
    return fallback;
  }

  return blocks.map((block, index) => ({
    ...block,
    label: block.label || fallback[index]?.label || "要点"
  }));
}

function buildFactsBlock(story: StoryCluster, citations: Citation[]): StoryAnalysisBlock[] {
  const latestHeadline = story.member_items[0]?.title_original ?? story.title_display;
  return [
    {
      label: "事实摘要",
      text: `${story.source_spread.length} 家来源正在跟进这条故事，覆盖 ${story.country_spread.length} 个国家或地区。当前最直接的报道线索是：${latestHeadline}`,
      citation_ids: citations.slice(0, 2).map((citation) => citation.id)
    }
  ];
}

function buildPerspectiveBlock(story: StoryCluster, citations: Citation[]): StoryAnalysisBlock[] {
  const sourceNames = story.source_spread.slice(0, 4).join("、");
  const countryLabel = story.country_spread.length > 1 ? `${story.country_spread.length} 个地区` : "单一媒体系统";
  return [
    {
      label: "视角对照",
      text: `${sourceNames || "当前来源"} 提供了本轮主要样本。整体看，这条故事已经从 ${countryLabel} 扩散，适合继续观察不同媒体对事实重点和解释框架的差异。`,
      citation_ids: citations.slice(0, 3).map((citation) => citation.id)
    }
  ];
}

function buildUncertaintyBlock(story: StoryCluster, citations: Citation[]): StoryAnalysisBlock[] {
  const headlineGap = story.member_items.length >= 3 ? "不同报道的关注重点已经开始分化。" : "当前样本仍然偏少。";
  return [
    {
      label: "待确认点",
      text: `${headlineGap} 在没有更多官方表态、后续跟进或跨来源补充前，具体进展和影响范围仍应保持谨慎判断。`,
      citation_ids: citations.slice(0, 2).map((citation) => citation.id)
    }
  ];
}

function buildPublicSignalBlock(story: StoryCluster, citations: Citation[]): StoryAnalysisBlock[] {
  const signal = getStorySignalLabel(story);
  return [
    {
      label: "关注信号",
      text: `当前前端仍以媒体样本为主，尚未接入社交平台反馈。基于来源数量、跨区域覆盖和排序分数，这条故事可暂时归为“${signal}”。`,
      citation_ids: citations.slice(0, 2).map((citation) => citation.id)
    }
  ];
}

function buildFallbackSummary(story: StoryCluster): string {
  const latestHeadline = story.member_items[0]?.title_original ?? story.title_display;
  return `${story.source_spread.length} 家来源跟进，覆盖 ${story.country_spread.length} 个国家或地区。当前核心线索围绕“${latestHeadline}”展开。`;
}

function buildCitations(story: StoryCluster): Citation[] {
  return story.member_items.map((item) => ({
    id: `${item.source_id}:${item.id}`,
    source_id: item.source_id,
    source_name: item.source_name,
    title: item.title_original,
    url: item.canonical_url,
    published_at: item.published_at,
    country: item.country,
    language: item.language
  }));
}
