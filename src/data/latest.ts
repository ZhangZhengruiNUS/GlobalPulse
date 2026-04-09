import { buildBasePath } from "../../shared/helpers";
import type {
  CategoryId,
  Citation,
  NormalizedNewsData,
  PublishedDataset,
  RunManifest,
  SourceRegistryItem,
  StoryAnalysis,
  StoryAnalysisBlock,
  StoryCluster,
  UiCategory
} from "../types";
import { demoNewsData } from "./demo";
import { getDefaultUiCategories, UI_CATEGORY_META } from "../types";

type LoosePayload = Partial<PublishedDataset> & {
  generatedAt?: string;
  run?: RunManifest;
  sources?: SourceRegistryItem[];
  summary?: Partial<NormalizedNewsData["summary"]>;
  categories?: Array<CategoryId | UiCategory | { id?: string; label?: string; description?: string }>;
};

function ensureAnalysisBlocks(value: unknown): StoryAnalysisBlock[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const blocks: StoryAnalysisBlock[] = [];
  for (const item of value) {
    if (typeof item === "string") {
      blocks.push({ label: "要点", text: item, citation_ids: [] });
      continue;
    }
    if (!item || typeof item !== "object") {
      continue;
    }
    const block = item as Partial<StoryAnalysisBlock>;
    if (typeof block.text !== "string" || !block.text) {
      continue;
    }
    blocks.push({
      label: typeof block.label === "string" && block.label ? block.label : "要点",
      text: block.text,
      citation_ids: Array.isArray(block.citation_ids) ? block.citation_ids.filter(Boolean) : []
    });
  }
  return blocks;
}

function ensureCitations(value: unknown): Citation[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const citations: Citation[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") {
      continue;
    }
    const citation = item as Partial<Citation>;
    if (!citation.url || !citation.source_name || !citation.title || !citation.id || !citation.source_id) {
      continue;
    }
    citations.push({
      id: citation.id,
      source_id: citation.source_id,
      source_name: citation.source_name,
      title: citation.title,
      url: citation.url,
      published_at: citation.published_at,
      country: citation.country,
      language: citation.language,
      note: citation.note
    });
  }
  return citations;
}

function ensureAnalysis(value: unknown, storyId: string): StoryAnalysis {
  if (!value || typeof value !== "object") {
    return {
      story_id: storyId,
      summary_facts: [],
      perspective_comparison: [],
      uncertainty_points: [],
      public_reaction: [],
      citations: []
    };
  }
  const analysis = value as Partial<StoryAnalysis>;
  return {
    story_id: analysis.story_id ?? storyId,
    summary_facts: ensureAnalysisBlocks(analysis.summary_facts),
    perspective_comparison: ensureAnalysisBlocks(analysis.perspective_comparison),
    uncertainty_points: ensureAnalysisBlocks(analysis.uncertainty_points),
    public_reaction: ensureAnalysisBlocks(analysis.public_reaction),
    citations: ensureCitations(analysis.citations)
  };
}

function ensureStories(value: unknown): StoryCluster[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const stories: StoryCluster[] = [];
  value.forEach((item, index) => {
    if (!item || typeof item !== "object") {
      return;
    }

    const story = item as Partial<StoryCluster>;
    if (!story.story_id || !story.title_display || !story.category) {
      return;
    }

    const analysis = ensureAnalysis(story.analysis, story.story_id);

    stories.push({
      story_id: story.story_id,
      title_display: story.title_display,
      category: story.category,
      rank_score: typeof story.rank_score === "number" ? story.rank_score : 0,
      member_items: Array.isArray(story.member_items) ? story.member_items : [],
      country_spread: Array.isArray(story.country_spread) ? story.country_spread.filter(Boolean) : [],
      source_spread: Array.isArray(story.source_spread) ? story.source_spread.filter(Boolean) : [],
      timeline: Array.isArray(story.timeline) ? story.timeline.filter(Boolean) : [],
      summary:
        typeof story.summary === "string" && story.summary
          ? story.summary
          : analysis.summary_facts[0]?.text ?? `Story ${index + 1}`,
      analysis,
      top_signal: story.top_signal
    });
  });

  return stories;
}

function ensureSources(value: unknown): SourceRegistryItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const sources: SourceRegistryItem[] = [];
  for (const item of value) {
    if (item && typeof item === "object") {
      sources.push(item as SourceRegistryItem);
    }
  }
  return sources;
}

function ensureCategories(value: LoosePayload["categories"]): UiCategory[] {
  if (!Array.isArray(value) || !value.length) {
    return getDefaultUiCategories();
  }

  const categories: UiCategory[] = [];
  for (const entry of value) {
    if (typeof entry === "string" && entry in UI_CATEGORY_META) {
      categories.push(UI_CATEGORY_META[entry as CategoryId]);
      continue;
    }
    if (!entry || typeof entry !== "object") {
      continue;
    }
    const item = entry as Partial<UiCategory> & { id?: string };
    if (!item.id || !(item.id in UI_CATEGORY_META)) {
      continue;
    }
    categories.push(UI_CATEGORY_META[item.id as CategoryId]);
  }

  return categories.length ? categories : getDefaultUiCategories();
}

function inferTotalCountries(stories: StoryCluster[]): number {
  const countries = new Set<string>();
  for (const story of stories) {
    for (const country of story.country_spread) {
      if (country) {
        countries.add(country);
      }
    }
  }
  return countries.size;
}

function inferTotalSources(
  stories: StoryCluster[],
  sources: SourceRegistryItem[],
  run: RunManifest | null
): number {
  if (sources.length) {
    return sources.length;
  }
  if (run) {
    return Object.keys(run.source_counts).length;
  }

  const sourceNames = new Set<string>();
  for (const story of stories) {
    for (const item of story.member_items) {
      sourceNames.add(item.source_id);
    }
  }
  return sourceNames.size;
}

export async function loadLatestNews(): Promise<NormalizedNewsData> {
  try {
    const response = await fetch(buildBasePath("data/latest.json", import.meta.env.BASE_URL), {
      cache: "no-store"
    });
    if (!response.ok) {
      return demoNewsData;
    }

    const payload = (await response.json()) as LoosePayload;
    const stories = ensureStories(payload.stories);
    const sources = ensureSources(payload.sources);
    const run = payload.run ?? payload.manifest ?? null;
    const categories = ensureCategories(payload.categories);
    const generatedAt =
      payload.generatedAt ??
      payload.run?.generated_at ??
      payload.manifest?.generated_at ??
      payload.summary?.refreshedAt ??
      new Date().toISOString();

    if (!stories.length) {
      return {
        ...demoNewsData,
        generatedAt,
        run,
        manifest: run,
        categories,
        sources: sources.length ? sources : demoNewsData.sources
      };
    }

    return {
      manifest: run,
      generatedAt,
      run,
      stories,
      sources,
      categories,
      summary: {
        totalStories: stories.length,
        totalSources: inferTotalSources(stories, sources, run),
        totalCountries: inferTotalCountries(stories),
        refreshedAt: generatedAt
      },
      isPreview: false
    };
  } catch {
    return demoNewsData;
  }
}
