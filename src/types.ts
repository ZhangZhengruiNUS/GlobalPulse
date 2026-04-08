import {
  CATEGORY_DEFINITIONS,
  type CategoryId,
  type Citation,
  type CollectedItem,
  type PublishedDataset,
  type RunManifest,
  type SourceRegistryItem,
  type StoryAnalysis,
  type StoryAnalysisBlock,
  type StoryCluster
} from "../shared/contracts";

export {
  CATEGORY_DEFINITIONS,
  type CategoryId,
  type Citation,
  type CollectedItem,
  type PublishedDataset,
  type RunManifest,
  type SourceRegistryItem,
  type StoryAnalysis,
  type StoryAnalysisBlock,
  type StoryCluster
};

export interface UiCategory {
  id: CategoryId;
  label: string;
  description: string;
}

export interface NewsSummary {
  totalStories: number;
  totalSources: number;
  totalCountries: number;
  refreshedAt: string;
}

export interface NormalizedNewsData {
  manifest: RunManifest | null;
  generatedAt: string;
  run: RunManifest | null;
  stories: StoryCluster[];
  sources: SourceRegistryItem[];
  categories: UiCategory[];
  summary: NewsSummary;
  isPreview: boolean;
}

export const UI_CATEGORY_META: Record<CategoryId, UiCategory> = {
  "global-hot": {
    id: "global-hot",
    label: "全球热榜",
    description: "不分领域，按跨国传播与影响力排序。"
  },
  politics: {
    id: "politics",
    label: "政治",
    description: "政策、外交、权力变化与制度博弈。"
  },
  conflict: {
    id: "conflict",
    label: "冲突",
    description: "战争、军事与地缘安全动态。"
  },
  economy: {
    id: "economy",
    label: "经济",
    description: "宏观经济、市场与产业链变化。"
  },
  "ai-tech": {
    id: "ai-tech",
    label: "AI / 科技",
    description: "AI、芯片、平台与关键技术趋势。"
  },
  "climate-energy": {
    id: "climate-energy",
    label: "气候 / 能源",
    description: "气候风险、能源政策与资源价格。"
  }
};

export function getDefaultUiCategories(): UiCategory[] {
  return CATEGORY_DEFINITIONS.map((category) => UI_CATEGORY_META[category.id]);
}
