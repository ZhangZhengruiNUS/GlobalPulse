import type { CollectedItem, StoryCluster } from "../../shared/contracts";
import { inferCategoryFromText, slugify, unique } from "../../shared/helpers";

export interface ClusterDraft {
  story_id: string;
  title_display: string;
  category: StoryCluster["category"];
  member_items: CollectedItem[];
}

const STOP_WORDS = new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "of",
  "to",
  "in",
  "for",
  "with",
  "on",
  "after",
  "amid",
  "as",
  "new",
  "over",
  "into"
]);

export function clusterStories(items: CollectedItem[]): ClusterDraft[] {
  const clusters: ClusterDraft[] = [];

  for (const item of [...items].sort((left, right) => right.published_at.localeCompare(left.published_at))) {
    const signature = buildTokenSignature(item.title_original);
    const matched = clusters.find((cluster) =>
      hasStrongOverlap(signature, buildTokenSignature(cluster.title_display), item, cluster.member_items[0])
    );

    if (matched) {
      matched.member_items.push(item);
      continue;
    }

    clusters.push({
      story_id: slugify(item.title_original) || item.id,
      title_display: item.title_original,
      category: inferCategoryFromText(`${item.title_original} ${item.snippet}`),
      member_items: [item]
    });
  }

  return clusters;
}

function buildTokenSignature(value: string): string[] {
  return unique(
    value
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((token) => token.length > 2 && !STOP_WORDS.has(token))
      .slice(0, 10)
  );
}

function hasStrongOverlap(
  left: string[],
  right: string[],
  current: CollectedItem,
  existing: CollectedItem
): boolean {
  if (current.canonical_url === existing.canonical_url) {
    return true;
  }
  const overlap = left.filter((token) => right.includes(token));
  const entityOverlap = current.entities.filter((entity) => existing.entities.includes(entity)).length;
  return overlap.length >= 3 || (overlap.length >= 2 && entityOverlap >= 1);
}
