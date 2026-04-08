import { useEffect, useMemo, useState, useTransition } from "react";
import { createAnalyticsAdapter, type AnalyticsAdapter, type RegionSummary } from "./analytics";
import { loadLatestNews } from "./latest";
import type { NormalizedNewsData, StoryCluster } from "../types";

export interface NewsState {
  data: NormalizedNewsData | null;
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
  refresh: () => void;
  isPreview: boolean;
}

export function useLatestNews(): NewsState {
  const [data, setData] = useState<NormalizedNewsData | null>(null);
  const [status, setStatus] = useState<NewsState["status"]>("loading");
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  useEffect(() => {
    let cancelled = false;
    startTransition(() => setStatus("loading"));
    void loadLatestNews()
      .then((payload) => {
        if (cancelled) {
          return;
        }
        setData(payload);
        setStatus("success");
        setError(payload.isPreview ? "未检测到最新静态产物，当前显示内置预览数据。" : null);
      })
      .catch((reason: unknown) => {
        if (cancelled) {
          return;
        }
        setData(null);
        setStatus("error");
        setError(reason instanceof Error ? reason.message : "加载最新新闻数据失败。");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const refresh = () => {
    setStatus("loading");
    void loadLatestNews()
      .then((payload) => {
        setData(payload);
        setStatus("success");
        setError(payload.isPreview ? "未检测到最新静态产物，当前显示内置预览数据。" : null);
      })
      .catch((reason: unknown) => {
        setStatus("error");
        setError(reason instanceof Error ? reason.message : "加载最新新闻数据失败。");
      });
  };

  return { data, status, error, refresh, isPreview: Boolean(data?.isPreview) };
}

export function useAnalyticsAdapter(): AnalyticsAdapter {
  return useMemo(() => createAnalyticsAdapter(), []);
}

export function useRegionSummary(adapter: AnalyticsAdapter) {
  const [regions, setRegions] = useState<RegionSummary[]>([]);

  useEffect(() => {
    let cancelled = false;
    void adapter.fetchRegions().then((payload) => {
      if (!cancelled) {
        setRegions(payload);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [adapter]);

  return regions;
}

export function useFilteredStories(stories: StoryCluster[], selectedCategory: string, search: string) {
  return useMemo(() => {
    const needle = search.trim().toLowerCase();
    return stories
      .filter((story) => selectedCategory === "global-hot" || story.category === selectedCategory)
      .filter((story) => {
        if (!needle) {
          return true;
        }
        const haystack = [
          story.title_display,
          story.summary,
          story.category,
          story.top_signal ?? "",
          ...story.member_items.map((item) => item.title_original)
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(needle);
      })
      .sort((left, right) => right.rank_score - left.rank_score);
  }, [search, selectedCategory, stories]);
}
