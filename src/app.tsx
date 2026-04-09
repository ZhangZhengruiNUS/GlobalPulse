import { startTransition, useEffect, useMemo, useState } from "react";
import { useAnalyticsAdapter, useFilteredStories, useLatestNews, useRegionSummary } from "./data/hooks";
import { getReadableStory, getStorySignalLabel } from "./presentation";
import {
  UI_CATEGORY_META,
  type CategoryId,
  type Citation,
  type StoryAnalysisBlock,
  type StoryCluster,
  type UiCategory
} from "./types";

const COMPACT_LAYOUT_QUERY = "(max-width: 1180px)";

function formatDate(value?: string) {
  if (!value) {
    return "待更新";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

function getCategoryLabel(categoryId: string) {
  return categoryId in UI_CATEGORY_META ? UI_CATEGORY_META[categoryId as CategoryId].label : categoryId;
}

function getDatasetLabel(status: "idle" | "loading" | "success" | "error", preview: boolean) {
  if (status === "loading") {
    return "更新中";
  }
  if (status === "error") {
    return "加载异常";
  }
  return preview ? "演示样本" : "正式数据";
}

function getRunModeLabel(triggerMode?: string) {
  if (triggerMode === "scheduled") {
    return "定时运行";
  }
  if (triggerMode === "github-actions-manual") {
    return "Actions 手动触发";
  }
  return "本地手动触发";
}

function getSourceCoverage(story: StoryCluster) {
  return `${story.source_spread.length} 家来源 / ${story.country_spread.length} 个地区`;
}

function getSourcePreview(story: StoryCluster) {
  const names = story.source_spread.slice(0, 3);
  if (!names.length) {
    return "来源待补充";
  }
  const suffix = story.source_spread.length > names.length ? ` +${story.source_spread.length - names.length}` : "";
  return `${names.join(" / ")}${suffix}`;
}

function useCompactLayout() {
  const [isCompactLayout, setIsCompactLayout] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return window.matchMedia(COMPACT_LAYOUT_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const media = window.matchMedia(COMPACT_LAYOUT_QUERY);
    const update = (event: MediaQueryListEvent) => {
      setIsCompactLayout(event.matches);
    };

    setIsCompactLayout(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isCompactLayout;
}

function SummaryRow({
  status,
  preview,
  stories,
  countries,
  sources,
  refreshedAt,
  runMode,
  runId
}: {
  status: "idle" | "loading" | "success" | "error";
  preview: boolean;
  stories: number;
  countries: number;
  sources: number;
  refreshedAt?: string;
  runMode?: string;
  runId?: string;
}) {
  const datasetLabel = getDatasetLabel(status, preview);
  const datasetTone =
    status === "error" ? "summary-pill danger" : status === "loading" ? "summary-pill neutral" : "summary-pill";

  return (
    <div className="summary-row" aria-label="运行概览">
      <span className={datasetTone}>{datasetLabel}</span>
      <span>{stories} 条故事</span>
      <span>{countries} 个地区</span>
      <span>{sources} 家来源</span>
      <span>最新运行 {formatDate(refreshedAt)}</span>
      <span>{runMode || "运行信息待补充"}</span>
      <span>{runId ? `Run ID ${runId}` : "Run ID 未提供"}</span>
    </div>
  );
}

function BrandHeader({
  categories,
  selectedCategory,
  onSelectCategory,
  stories,
  countries,
  sources,
  refreshedAt,
  runId,
  runMode,
  status,
  preview
}: {
  categories: UiCategory[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  stories: number;
  countries: number;
  sources: number;
  refreshedAt?: string;
  runId?: string;
  runMode?: string;
  status: "idle" | "loading" | "success" | "error";
  preview: boolean;
}) {
  return (
    <header className="top-shell">
      <div className="top-shell-main">
        <div className="brand-copy compact">
          <p className="kicker">Global News Desk</p>
          <h1>GlobalPulse</h1>
          <p className="brand-note">围绕同一故事组织来源、分析与时间线，让阅读与比较发生在同一工作区里。</p>
        </div>
        <div className="masthead-note">
          <span>Editor View</span>
          <p>按故事聚合，按来源核对，按时间线持续跟进。</p>
        </div>
      </div>

      <SummaryRow
        status={status}
        preview={preview}
        stories={stories}
        countries={countries}
        sources={sources}
        refreshedAt={refreshedAt}
        runMode={runMode}
        runId={runId}
      />

      <div className="segmented-nav" role="tablist" aria-label="新闻分类">
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === selectedCategory ? "segment-button active" : "segment-button"}
            onClick={() => onSelectCategory(item.id)}
            title={item.description}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}

function StoryList({
  stories,
  selectedId,
  onSelect,
  compactMode,
  selectedCategory
}: {
  stories: StoryCluster[];
  selectedId: string | null;
  onSelect: (story: StoryCluster) => void;
  compactMode: boolean;
  selectedCategory: string;
}) {
  const activeCategory = UI_CATEGORY_META[selectedCategory as CategoryId];

  return (
    <section className="story-pane">
      <div className="section-head story-pane-head">
        <div>
          <p className="kicker">Story Rail</p>
          <h2>持续跟进中的国际议题</h2>
          <p className="section-note">{activeCategory?.description ?? "当前分类下的故事目录与更新线索。"}</p>
        </div>
        <div className="section-head-meta">
          <span>{stories.length} 条结果</span>
          <span>{compactMode ? "点击后进入详情层" : "点击后右侧同步更新"}</span>
        </div>
      </div>

      {stories.length ? (
        <div className="story-list-scroll">
          <div className="story-list">
            {stories.map((story, index) => {
              const selected = story.story_id === selectedId;
              return (
                <button
                  key={story.story_id}
                  type="button"
                  className={selected ? "story-row active" : "story-row"}
                  onClick={() => onSelect(story)}
                  aria-pressed={selected}
                >
                  <div className="story-row-top">
                    <div className="story-row-kicker">
                      <span className="story-rank">{String(index + 1).padStart(2, "0")}</span>
                      <span className="story-rule" aria-hidden="true" />
                    </div>
                    <span className="story-tag">{getCategoryLabel(story.category)}</span>
                  </div>
                  <h3>{story.title_display}</h3>
                  <p>{story.summary}</p>
                  <div className="story-source-line">
                    <span>来源</span>
                    <strong>{getSourcePreview(story)}</strong>
                  </div>
                  <div className="story-row-meta">
                    <span>{getStorySignalLabel(story)}</span>
                    <span>{getSourceCoverage(story)}</span>
                    <span>{formatDate(story.timeline[story.timeline.length - 1]?.published_at)}</span>
                    {compactMode ? <span className="story-action-hint">点击查看详情</span> : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="empty-state-panel inner detail-surface muted">
          <h3>当前没有可展示结果</h3>
          <p>可以切换分类，或者等待新一轮数据生成后再查看。</p>
        </div>
      )}
    </section>
  );
}

function resolveCitations(block: StoryAnalysisBlock, citations: Citation[]) {
  const index = new Map(citations.map((citation) => [citation.id, citation]));
  return block.citation_ids.map((id) => index.get(id)).filter(Boolean) as Citation[];
}

function AnalysisSection({
  title,
  blocks,
  citations
}: {
  title: string;
  blocks: StoryAnalysisBlock[];
  citations: Citation[];
}) {
  return (
    <section className="detail-section">
      <div className="section-heading-row">
        <p className="section-label">{title}</p>
        <h3>{title}</h3>
      </div>
      {blocks.length ? (
        <ul className="analysis-list">
          {blocks.map((block) => {
            const linked = resolveCitations(block, citations);
            return (
              <li key={`${title}-${block.label}-${block.text}`} className="analysis-card">
                <strong>{block.label}</strong>
                <p>{block.text}</p>
                {linked.length ? (
                  <div className="citation-chip-row">
                    {linked.map((citation) => (
                      <a key={citation.id} className="citation-chip" href={citation.url} target="_blank" rel="noreferrer">
                        {citation.source_name}
                      </a>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="detail-placeholder">当前没有可展示的分析块。</p>
      )}
    </section>
  );
}

function RegionInsights({ regions }: { regions: Array<{ region: string; visits: number }> }) {
  if (!regions.length) {
    return null;
  }

  return (
    <section className="detail-section">
      <div className="section-heading-row">
        <p className="section-label">Audience</p>
        <h3>地区访问</h3>
      </div>
      <ul className="region-list compact">
        {regions.slice(0, 5).map((item) => (
          <li key={item.region}>
            <span>{item.region}</span>
            <strong>{item.visits}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StoryDetailContent({ story, regions }: { story: StoryCluster | null; regions: Array<{ region: string; visits: number }> }) {
  if (!story) {
    return (
      <div className="empty-state-panel inner detail-placeholder-panel detail-surface muted">
        <h2>选择一条故事开始查看</h2>
        <p>详情区会固定展示事实摘要、时间线和来源引用，方便和左侧列表连续对照阅读。</p>
      </div>
    );
  }

  const analysis = story.analysis;

  return (
    <div className="detail-content">
      <div className="detail-head">
        <div>
          <p className="kicker">Selected Story</p>
          <h2>{story.title_display}</h2>
        </div>
        <div className="detail-score">
          <span>综合分</span>
          <strong>{Math.round(story.rank_score)}</strong>
        </div>
      </div>

      <div className="detail-meta-line">
        <span>{getCategoryLabel(story.category)}</span>
        <span>{getStorySignalLabel(story)}</span>
        <span>{getSourceCoverage(story)}</span>
      </div>

      <p className="detail-summary">{story.summary}</p>

      <div className="detail-intro-grid">
        <dl className="detail-metrics">
          <div>
            <dt>来源</dt>
            <dd>{story.source_spread.length}</dd>
          </div>
          <div>
            <dt>地区</dt>
            <dd>{story.country_spread.length}</dd>
          </div>
          <div>
            <dt>报道</dt>
            <dd>{story.member_items.length}</dd>
          </div>
        </dl>
        <div className="detail-brief">
          <p className="section-label">Desk Note</p>
          <p>这条故事目前主要由 {getSourcePreview(story)} 等来源持续推进，适合结合时间线与引用做横向比对。</p>
        </div>
      </div>

      <section className="detail-section detail-section-first">
        <div className="section-heading-row">
          <p className="section-label">Snapshot</p>
          <h3>阅读摘要</h3>
        </div>
        <p className="detail-reading-note">先读事实摘要，再对照视角差异与待确认点，最后回到时间线和来源引用核查细节。</p>
      </section>

      <AnalysisSection title="事实摘要" blocks={analysis.summary_facts} citations={analysis.citations} />
      <AnalysisSection title="视角对照" blocks={analysis.perspective_comparison} citations={analysis.citations} />
      <AnalysisSection title="待确认点" blocks={analysis.uncertainty_points} citations={analysis.citations} />
      <AnalysisSection title="关注信号" blocks={analysis.public_reaction} citations={analysis.citations} />

      <section className="detail-section">
        <div className="section-heading-row">
          <p className="section-label">Timeline</p>
          <h3>时间线</h3>
        </div>
        <ul className="timeline-list">
          {story.timeline.map((item) => (
            <li key={`${item.url}-${item.published_at}`}>
              <span>{formatDate(item.published_at)}</span>
              <a href={item.url} target="_blank" rel="noreferrer">
                {item.title}</a>
              <strong>{item.source_name}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="detail-section">
        <div className="section-heading-row">
          <p className="section-label">Sources</p>
          <h3>来源引用</h3>
        </div>
        <ul className="citation-list">
          {analysis.citations.map((citation) => (
            <li key={citation.id}>
              <a href={citation.url} target="_blank" rel="noreferrer">
                {citation.source_name}
              </a>
              <span>{citation.title}</span>
              <p>{[citation.country, citation.language, formatDate(citation.published_at)].filter(Boolean).join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>

      <RegionInsights regions={regions} />
    </div>
  );
}

function DesktopDetailPane({ story, regions }: { story: StoryCluster | null; regions: Array<{ region: string; visits: number }> }) {
  return (
    <aside className="detail-pane">
      <StoryDetailContent story={story} regions={regions} />
    </aside>
  );
}

function MobileDetailDialog({
  open,
  story,
  regions,
  onClose
}: {
  open: boolean;
  story: StoryCluster | null;
  regions: Array<{ region: string; visits: number }>;
  onClose: () => void;
}) {
  if (!open || !story) {
    return null;
  }

  return (
    <div className="detail-dialog-backdrop" role="presentation" onClick={onClose}>
      <div className="detail-dialog" role="dialog" aria-modal="true" aria-label="故事详情" onClick={(event) => event.stopPropagation()}>
        <div className="detail-dialog-toolbar">
          <span>故事详情</span>
          <button type="button" className="dialog-close-button" onClick={onClose}>
            关闭
          </button>
        </div>
        <div className="detail-dialog-scroll">
          <StoryDetailContent story={story} regions={regions} />
        </div>
      </div>
    </div>
  );
}

export function App() {
  const { data, status, error } = useLatestNews();
  const analytics = useAnalyticsAdapter();
  const regions = useRegionSummary(analytics);
  const isCompactLayout = useCompactLayout();
  const [selectedCategory, setSelectedCategory] = useState("global-hot");
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const categories = data?.categories?.length ? data.categories : [];
  const readableStories = useMemo(() => (data?.stories ?? []).map(getReadableStory), [data?.stories]);
  const filteredStories = useFilteredStories(readableStories, selectedCategory, "");

  const selectedStory = useMemo(() => {
    return filteredStories.find((story) => story.story_id === selectedStoryId) ?? null;
  }, [filteredStories, selectedStoryId]);

  useEffect(() => {
    if (isCompactLayout) {
      return;
    }
    if (!selectedStory && filteredStories[0]) {
      setSelectedStoryId(filteredStories[0].story_id);
    }
  }, [filteredStories, selectedStory, isCompactLayout]);

  useEffect(() => {
    if (!filteredStories.length) {
      setSelectedStoryId(null);
      setMobileDetailOpen(false);
      return;
    }

    if (selectedStoryId && filteredStories.some((story) => story.story_id === selectedStoryId)) {
      return;
    }

    if (isCompactLayout) {
      setSelectedStoryId(null);
      setMobileDetailOpen(false);
      return;
    }

    setSelectedStoryId(filteredStories[0].story_id);
  }, [filteredStories, selectedStoryId, isCompactLayout]);

  useEffect(() => {
    if (!isCompactLayout) {
      setMobileDetailOpen(false);
    }
  }, [isCompactLayout]);

  useEffect(() => {
    analytics.track({
      kind: "page_view",
      path: window.location.pathname,
      referrer: document.referrer || undefined,
      category: selectedCategory,
      storyId: selectedStory?.story_id
    });
  }, [analytics, selectedCategory, selectedStory?.story_id]);

  const handleSelectCategory = (category: string) => {
    startTransition(() => {
      setSelectedCategory(category);
      if (isCompactLayout) {
        setSelectedStoryId(null);
        setMobileDetailOpen(false);
      }
    });
    analytics.track({
      kind: "filter_change",
      path: window.location.pathname,
      category
    });
  };

  const handleSelectStory = (story: StoryCluster) => {
    setSelectedStoryId(story.story_id);
    if (isCompactLayout) {
      setMobileDetailOpen(true);
    }
    analytics.track({
      kind: "story_select",
      path: window.location.pathname,
      storyId: story.story_id,
      category: story.category
    });
  };

  const detailRegions = analytics.enabled ? regions : [];

  return (
    <div className="app-shell">
      <div className="app-frame">
        <BrandHeader
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          stories={data?.summary.totalStories ?? 0}
          countries={data?.summary.totalCountries ?? 0}
          sources={data?.summary.totalSources ?? 0}
          refreshedAt={data?.summary.refreshedAt ?? data?.generatedAt}
          runId={data?.run?.run_id}
          runMode={getRunModeLabel(data?.run?.trigger_mode)}
          status={status}
          preview={Boolean(data?.isPreview)}
        />

        {error ? <section className="inline-banner">{error}</section> : null}
        {data?.run?.warnings?.length ? <section className="inline-banner subtle">{data.run.warnings[0]}</section> : null}

        <main className="workspace">
          <StoryList
            stories={filteredStories}
            selectedId={selectedStory?.story_id ?? null}
            onSelect={handleSelectStory}
            compactMode={isCompactLayout}
            selectedCategory={selectedCategory}
          />
          {!isCompactLayout ? <DesktopDetailPane story={selectedStory} regions={detailRegions} /> : null}
        </main>
      </div>

      <MobileDetailDialog
        open={mobileDetailOpen}
        story={selectedStory}
        regions={detailRegions}
        onClose={() => setMobileDetailOpen(false)}
      />
    </div>
  );
}
