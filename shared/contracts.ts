export const CATEGORY_DEFINITIONS = [
  { id: "global-hot", label: "Global Hot", description: "Cross-category global ranking" },
  { id: "politics", label: "Politics", description: "Policy, diplomacy, and power shifts" },
  { id: "conflict", label: "Conflict", description: "War, defense, and geopolitics" },
  { id: "economy", label: "Economy", description: "Macro, markets, and industry" },
  { id: "ai-tech", label: "AI & Tech", description: "AI, chips, and strategic technology" },
  { id: "climate-energy", label: "Climate & Energy", description: "Climate, energy, and resources" }
] as const;

export type CategoryId = (typeof CATEGORY_DEFINITIONS)[number]["id"];

export type SourceAccessMode = "gdelt-doc" | "rss" | "x-api" | "reddit-api" | "manual";

export type SourceType =
  | "wire"
  | "public-broadcaster"
  | "state-media"
  | "private-media"
  | "aggregator"
  | "social-platform";

export interface SourceRegistryItem {
  id: string;
  name: string;
  country: string;
  language: string;
  type: SourceType;
  ownership_or_affiliation: string;
  access_mode: SourceAccessMode;
  risk_level: "low" | "medium" | "high";
  enabled: boolean;
  homepage_url: string;
  feed_url?: string;
  weight: number;
  notes?: string;
}

export interface Citation {
  id: string;
  source_id: string;
  source_name: string;
  title: string;
  url: string;
  published_at?: string;
  country?: string;
  language?: string;
  note?: string;
}

export interface CollectedItem {
  id: string;
  canonical_url: string;
  title_original: string;
  published_at: string;
  source_id: string;
  source_name: string;
  country: string;
  language: string;
  snippet: string;
  entities: string[];
  fetch_method: SourceAccessMode;
  category_hint?: CategoryId;
  raw_score?: number;
}

export interface StoryAnalysisBlock {
  label: string;
  text: string;
  citation_ids: string[];
}

export interface StoryAnalysis {
  story_id: string;
  summary_facts: StoryAnalysisBlock[];
  perspective_comparison: StoryAnalysisBlock[];
  uncertainty_points: StoryAnalysisBlock[];
  public_reaction: StoryAnalysisBlock[];
  citations: Citation[];
}

export interface StoryTimelineEntry {
  published_at: string;
  title: string;
  source_name: string;
  url: string;
}

export interface StoryCluster {
  story_id: string;
  title_display: string;
  category: CategoryId;
  rank_score: number;
  member_items: CollectedItem[];
  country_spread: string[];
  source_spread: string[];
  timeline: StoryTimelineEntry[];
  summary: string;
  analysis: StoryAnalysis;
  top_signal?: string;
}

export interface RunManifest {
  run_id: string;
  triggered_by: string;
  trigger_mode: "codex-manual" | "github-actions-manual" | "scheduled";
  generated_at: string;
  source_counts: Record<string, number>;
  story_counts: Record<CategoryId, number>;
  warnings: string[];
  output_paths: {
    latest: string;
    run: string;
    stories: string[];
  };
}

export interface PublishedDataset {
  manifest: RunManifest;
  categories: typeof CATEGORY_DEFINITIONS;
  stories: StoryCluster[];
}
