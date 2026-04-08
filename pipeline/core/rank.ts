import type { SourceRegistryItem, StoryCluster } from "../../shared/contracts";
import { clamp, unique } from "../../shared/helpers";

const REPEAT_CATEGORY_PENALTY = 1.15;
const SATURATION_CATEGORY_PENALTY = 0.9;

export function rankClusters(
  clusters: Array<Omit<StoryCluster, "summary" | "rank_score" | "country_spread" | "source_spread" | "timeline" | "analysis">>,
  sourceRegistry: SourceRegistryItem[]
): Array<Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] }> {
  const sourceMap = new Map(sourceRegistry.map((source) => [source.id, source]));

  const scored = clusters.map((cluster) => {
    const countrySpread = unique(cluster.member_items.map((item) => item.country));
    const sourceSpread = unique(cluster.member_items.map((item) => item.source_name));
    const timeline = cluster.member_items
      .slice()
      .sort((left, right) => left.published_at.localeCompare(right.published_at))
      .map((item) => ({
        published_at: item.published_at,
        title: item.title_original,
        source_name: item.source_name,
        url: item.canonical_url
      }));
    const avgWeight =
      cluster.member_items.reduce((sum, item) => sum + (sourceMap.get(item.source_id)?.weight ?? 0.75), 0) /
      cluster.member_items.length;
    const freshness = computeFreshness(cluster.member_items[0]?.published_at ?? new Date().toISOString());
    const baseScore = clamp(
      cluster.member_items.length * 1.4 +
        countrySpread.length * 1.7 +
        sourceSpread.length * 1.2 +
        avgWeight * 4 +
        freshness,
      0,
      100
    );

    return {
      ...cluster,
      rank_score: Number(baseScore.toFixed(2)),
      country_spread: countrySpread,
      source_spread: sourceSpread,
      timeline
    };
  });

  return diversifyByCategory(scored);
}

function diversifyByCategory(
  clusters: Array<Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] }>
): Array<Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] }> {
  const remaining = [...clusters].sort((left, right) => right.rank_score - left.rank_score);
  const selected: Array<Omit<StoryCluster, "summary" | "analysis"> & { analysis?: StoryCluster["analysis"] }> = [];
  const categoryCounts = new Map<StoryCluster["category"], number>();

  while (remaining.length) {
    let bestIndex = 0;
    let bestAdjustedScore = -Infinity;

    remaining.forEach((cluster, index) => {
      const categoryCount = categoryCounts.get(cluster.category) ?? 0;
      const adjustedScore = clamp(
        cluster.rank_score -
          categoryCount * REPEAT_CATEGORY_PENALTY -
          Math.max(0, categoryCount - 1) * SATURATION_CATEGORY_PENALTY,
        0,
        100
      );

      if (adjustedScore > bestAdjustedScore) {
        bestIndex = index;
        bestAdjustedScore = adjustedScore;
      }
    });

    const [nextCluster] = remaining.splice(bestIndex, 1);
    selected.push({
      ...nextCluster,
      rank_score: Number(bestAdjustedScore.toFixed(2))
    });
    categoryCounts.set(nextCluster.category, (categoryCounts.get(nextCluster.category) ?? 0) + 1);
  }

  return selected;
}

function computeFreshness(publishedAt: string): number {
  const hours = (Date.now() - new Date(publishedAt).getTime()) / 3_600_000;
  if (hours <= 6) {
    return 3;
  }
  if (hours <= 18) {
    return 2;
  }
  if (hours <= 36) {
    return 1;
  }
  return 0.3;
}
