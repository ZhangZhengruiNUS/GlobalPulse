import type { CollectedItem, SourceRegistryItem } from "../../shared/contracts";
import { inferCategoryFromText, normalizeWhitespace, slugify, unique } from "../../shared/helpers";
import { fetchGdeltItems, fetchRssItems, type RawFetchItem } from "./fetchers";
import { GDELT_DISCOVERY_QUERY, SOURCE_REGISTRY } from "../sources/registry";
import type { PipelineContext } from "./context";

export interface CollectionResult {
  items: CollectedItem[];
  sourceCounts: Record<string, number>;
}

export async function collectNews(context: PipelineContext): Promise<CollectionResult> {
  if (context.useMockData) {
    const items = buildMockCollectedItems();
    return {
      items,
      sourceCounts: countBySource(items)
    };
  }

  const enabledSources = SOURCE_REGISTRY.filter((source) => source.enabled);
  const batches = await Promise.all(
    enabledSources.map(async (source) => {
      try {
        const rawItems = await collectFromSource(source);
        return rawItems.map((item) => normalizeCollectedItem(source, item));
      } catch (error) {
        context.warnings.push(
          `${source.name} fetch failed: ${error instanceof Error ? error.message : "unknown error"}`
        );
        return [] as CollectedItem[];
      }
    })
  );

  const items = dedupeByUrl(batches.flat());
  return {
    items,
    sourceCounts: countBySource(items)
  };
}

async function collectFromSource(source: SourceRegistryItem): Promise<RawFetchItem[]> {
  if (source.access_mode === "gdelt-doc") {
    return fetchGdeltItems(GDELT_DISCOVERY_QUERY, 45);
  }
  if (source.access_mode === "rss") {
    return fetchRssItems(source, 18);
  }
  return [];
}

function normalizeCollectedItem(source: SourceRegistryItem, raw: RawFetchItem): CollectedItem {
  const textForCategory = `${raw.title} ${raw.snippet}`;
  const entities = extractEntities(textForCategory);
  return {
    id: `${source.id}-${slugify(raw.title)}`,
    canonical_url: raw.url,
    title_original: normalizeWhitespace(raw.title),
    published_at: normalizePublishedAt(raw.publishedAt),
    source_id: source.id,
    source_name: source.name,
    country: source.country,
    language: source.language,
    snippet: normalizeWhitespace(raw.snippet),
    entities,
    fetch_method: source.access_mode,
    category_hint: inferCategoryFromText(textForCategory)
  };
}

function normalizePublishedAt(value?: string): string {
  if (!value) {
    return new Date().toISOString();
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString();
  }
  return parsed.toISOString();
}

function extractEntities(value: string): string[] {
  const matches = value.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}\b/g) ?? [];
  return unique(matches).slice(0, 8);
}

function dedupeByUrl(items: CollectedItem[]): CollectedItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.canonical_url)) {
      return false;
    }
    seen.add(item.canonical_url);
    return true;
  });
}

function countBySource(items: CollectedItem[]): Record<string, number> {
  return items.reduce<Record<string, number>>((counts, item) => {
    counts[item.source_id] = (counts[item.source_id] ?? 0) + 1;
    return counts;
  }, {});
}

function buildMockCollectedItems(): CollectedItem[] {
  const publishedAt = new Date().toISOString();
  return [
    {
      id: "bbc-1",
      canonical_url: "https://example.com/story-1",
      title_original: "World leaders push for a new ceasefire framework in Gaza talks",
      published_at: publishedAt,
      source_id: "bbc-world",
      source_name: "BBC World",
      country: "GB",
      language: "en",
      snippet: "Diplomats from the US, Qatar and Egypt are pressing for a phased agreement and hostage release.",
      entities: ["World leaders", "Gaza", "Qatar", "Egypt"],
      fetch_method: "rss",
      category_hint: "conflict"
    },
    {
      id: "npr-1",
      canonical_url: "https://example.com/story-2",
      title_original: "Negotiators say Gaza ceasefire talks hinge on sequencing and guarantees",
      published_at: publishedAt,
      source_id: "npr-world",
      source_name: "NPR World",
      country: "US",
      language: "en",
      snippet: "Mediators say both sides remain divided on timing, though diplomatic traffic has intensified.",
      entities: ["Gaza", "Mediators"],
      fetch_method: "rss",
      category_hint: "conflict"
    },
    {
      id: "guardian-1",
      canonical_url: "https://example.com/story-3",
      title_original: "Chipmakers race to secure power and talent as AI demand accelerates",
      published_at: publishedAt,
      source_id: "guardian-world",
      source_name: "The Guardian World",
      country: "GB",
      language: "en",
      snippet: "Executives say energy access and advanced packaging are emerging as the next bottlenecks.",
      entities: ["Chipmakers", "AI"],
      fetch_method: "rss",
      category_hint: "ai-tech"
    },
    {
      id: "gdelt-1",
      canonical_url: "https://example.com/story-4",
      title_original: "European officials debate tariff responses after a new US trade proposal",
      published_at: publishedAt,
      source_id: "gdelt-global",
      source_name: "GDELT DOC 2.0",
      country: "INTL",
      language: "multi",
      snippet: "Trade ministries across Europe are assessing supply-chain exposure and retaliation options.",
      entities: ["European officials", "US"],
      fetch_method: "gdelt-doc",
      category_hint: "economy"
    }
  ];
}
