import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
import { useAnalyticsAdapter, useFilteredStories, useLatestNews, useRegionSummary } from "./data/hooks";
import { UI_CATEGORY_META, type CategoryId, type Citation, type StoryAnalysisBlock, type StoryCluster, type UiCategory } from "./types";

function formatDate(value?: string) {
  if (!value) {
    return "待生成";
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

function Brand({
  stories,
  countries,
  analyticsEnabled
}: {
  stories: number;
  countries: number;
  analyticsEnabled: boolean;
}) {
  return (
    <header className="topbar">
      <div className="brand-lockup">
        <span className="brand-mark" aria-hidden="true">
          GP
        </span>
        <div>
          <p className="eyebrow">Global newsroom intelligence</p>
          <h1>GlobalPulse</h1>
        </div>
      </div>
      <div className="topbar-meta">
        <span>{stories} 条故事</span>
        <span>{countries} 个国家</span>
        <span className={analyticsEnabled ? "pill pill-live" : "pill"}>
          {analyticsEnabled ? "地区统计已接入" : "地区统计待接入"}
        </span>
      </div>
    </header>
  );
}

function Hero({ refreshedAt, preview }: { refreshedAt?: string; preview: boolean }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">国际新闻情报台</p>
        <h2>看故事脉冲，不看单点噪声。</h2>
        <p>
          GlobalPulse 把国际新闻拆成「事件」「来源」「观点」三个层次，先聚合同一故事，再标出不同国家媒体怎么报、哪里有分歧、当前热度凭什么排在前面。
        </p>
      </div>
      <div className="hero-grid" aria-hidden="true">
        <div className="hero-stat">
          <span>当前模式</span>
          <strong>{preview ? "预览样例" : "已发布产物"}</strong>
        </div>
        <div className="hero-stat">
          <span>最近刷新</span>
          <strong>{formatDate(refreshedAt)}</strong>
        </div>
        <div className="hero-stat wide">
          <span>编辑规则</span>
          <strong>一条事件，多源交叉；事实层和观点层分开展示。</strong>
        </div>
      </div>
    </section>
  );
}

function StatusBanner({
  status,
  error,
  runId,
  runAt,
  onRefresh
}: {
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
  runId?: string;
  runAt?: string;
  onRefresh: () => void;
}) {
  const title = status === "loading" ? "正在刷新新闻公报" : "当前公报可用";

  return (
    <section className="status-banner">
      <div className="status-copy">
        <p className="eyebrow">运行状态</p>
        <h2>{title}</h2>
        <p>{error ?? "当前静态站已加载最新故事、引用与排序结果。"}</p>
      </div>
      <div className="status-actions">
        <button type="button" className="refresh-button" onClick={onRefresh}>
          刷新公报
        </button>
        <div className="status-rail">
          <span>{runId || "未生成 run id"}</span>
          <span>{runAt ? formatDate(runAt) : "未写入时间戳"}</span>
        </div>
      </div>
    </section>
  );
}

function CategoryNav({
  categories,
  selected,
  onSelect
}: {
  categories: UiCategory[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <nav className="category-nav" aria-label="新闻分类">
      {categories.map((item) => (
        <button
          key={item.id}
          type="button"
          className={item.id === selected ? "category-tab active" : "category-tab"}
          onClick={() => onSelect(item.id)}
          title={item.description}
        >
          {getCategoryLabel(item.id)}
        </button>
      ))}
    </nav>
  );
}

function RegionPanel({ enabled, regions }: { enabled: boolean; regions: Array<{ region: string; visits: number }> }) {
  return (
    <section className="region-panel">
      <div className="section-head compact">
        <div>
          <p className="eyebrow">访问地区</p>
          <h2>区域信号</h2>
        </div>
        <p className="section-note">{enabled ? "来自轻量统计适配器" : "未配置后端，自动降级为占位态。"}</p>
      </div>
      {enabled && regions.length ? (
        <ul className="region-list">
          {regions.slice(0, 5).map((item) => (
            <li key={item.region}>
              <span>{item.region}</span>
              <strong>{item.visits}</strong>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-inline">
          <strong>地区统计尚未启用</strong>
          <p>配置 `VITE_GLOBALPULSE_ANALYTICS_ENDPOINT` 后，这里会展示国家 / 地区级访问分布。</p>
        </div>
      )}
    </section>
  );
}

function StoryList({
  stories,
  selectedId,
  onSelect
}: {
  stories: StoryCluster[];
  selectedId: string | null;
  onSelect: (story: StoryCluster) => void;
}) {
  return (
    <section className="story-feed" aria-label="故事列表">
      <div className="section-head">
        <div>
          <p className="eyebrow">排序结果</p>
          <h2>最新故事</h2>
        </div>
        <p className="section-note">按多源、跨国、时效、影响面综合排序。</p>
      </div>
      <div className="story-list">
        {stories.length ? (
          stories.map((story) => {
            const selected = story.story_id === selectedId;
            return (
              <button
                key={story.story_id}
                type="button"
                className={selected ? "story-row active" : "story-row"}
                onClick={() => onSelect(story)}
              >
                <div className="story-row-top">
                  <span className="story-category">{getCategoryLabel(story.category)}</span>
                  <span className="story-score">{Math.round(story.rank_score)}</span>
                </div>
                <h3>{story.title_display}</h3>
                <p>{story.summary}</p>
                <div className="story-row-meta">
                  <span>{story.source_spread.length} 个来源</span>
                  <span>{story.country_spread.length} 个国家</span>
                  <span>{story.member_items.length} 条报道</span>
                </div>
              </button>
            );
          })
        ) : (
          <div className="empty-panel">
            <p className="eyebrow">暂无故事</p>
            <h2>站点已就绪，数据待发布</h2>
            <p>执行 `npm run data:seed` 或 `npm run news:cycle` 后，这里会自动显示生成的静态产物。</p>
          </div>
        )}
      </div>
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
      <h3>{title}</h3>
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
        <p className="detail-placeholder">本区块暂无内容。</p>
      )}
    </section>
  );
}

function StoryDetail({ story }: { story: StoryCluster | null }) {
  if (!story) {
    return (
      <aside className="story-detail empty-panel">
        <p className="eyebrow">已选故事</p>
        <h2>尚未选中故事</h2>
        <p>从左侧列表选择一条故事后，这里会展示事实摘要、对照观点、时间线与原始来源。</p>
      </aside>
    );
  }

  const analysis = story.analysis;

  return (
    <aside className="story-detail">
      <div className="detail-head">
        <div>
          <p className="eyebrow">{getCategoryLabel(story.category)}</p>
          <h2>{story.title_display}</h2>
        </div>
        <div className="detail-score">
          <span>rank</span>
          <strong>{Math.round(story.rank_score)}</strong>
        </div>
      </div>
      <p className="detail-summary">{story.summary}</p>
      <dl className="detail-metrics">
        <div>
          <dt>来源</dt>
          <dd>{story.source_spread.length}</dd>
        </div>
        <div>
          <dt>国家</dt>
          <dd>{story.country_spread.length}</dd>
        </div>
        <div>
          <dt>报道</dt>
          <dd>{story.member_items.length}</dd>
        </div>
      </dl>
      <AnalysisSection title="发生了什么" blocks={analysis.summary_facts} citations={analysis.citations} />
      <AnalysisSection title="谁在怎么报道" blocks={analysis.perspective_comparison} citations={analysis.citations} />
      <AnalysisSection title="争议点 / 不确定点" blocks={analysis.uncertainty_points} citations={analysis.citations} />
      <AnalysisSection title="公众反应" blocks={analysis.public_reaction} citations={analysis.citations} />
      <section className="detail-section">
        <h3>时间线</h3>
        <ul className="timeline-list">
          {story.timeline.map((item) => (
            <li key={`${item.url}-${item.published_at}`}>
              <span>{formatDate(item.published_at)}</span>
              <a href={item.url} target="_blank" rel="noreferrer">
                {item.title}
              </a>
              <strong>{item.source_name}</strong>
            </li>
          ))}
        </ul>
      </section>
      <section className="detail-section">
        <h3>原始来源</h3>
        <ul className="citation-list">
          {analysis.citations.map((citation) => (
            <li key={citation.id}>
              <a href={citation.url} target="_blank" rel="noreferrer">
                {citation.source_name}
              </a>
              <span>{citation.title}</span>
              <p>
                {[citation.country, citation.language, formatDate(citation.published_at)].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

export function App() {
  const { data, status, error, refresh } = useLatestNews();
  const analytics = useAnalyticsAdapter();
  const regions = useRegionSummary(analytics);
  const [selectedCategory, setSelectedCategory] = useState("global-hot");
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const categories = data?.categories?.length ? data.categories : [];
  const filteredStories = useFilteredStories(data?.stories ?? [], selectedCategory, deferredSearch);

  const selectedStory = useMemo(() => {
    return filteredStories.find((story) => story.story_id === selectedStoryId) ?? filteredStories[0] ?? null;
  }, [filteredStories, selectedStoryId]);

  useEffect(() => {
    if (!selectedStory && filteredStories[0]) {
      setSelectedStoryId(filteredStories[0].story_id);
    }
  }, [filteredStories, selectedStory]);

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
      setSelectedStoryId(null);
    });
    analytics.track({
      kind: "filter_change",
      path: window.location.pathname,
      category
    });
  };

  const handleSelectStory = (story: StoryCluster) => {
    setSelectedStoryId(story.story_id);
    analytics.track({
      kind: "story_select",
      path: window.location.pathname,
      storyId: story.story_id,
      category: story.category
    });
  };

  return (
    <div className="app-shell">
      <div className="background-orb background-orb-a" aria-hidden="true" />
      <div className="background-orb background-orb-b" aria-hidden="true" />
      <div className="app-frame">
        <Brand
          stories={data?.summary.totalStories ?? 0}
          countries={data?.summary.totalCountries ?? 0}
          analyticsEnabled={analytics.enabled}
        />
        <Hero refreshedAt={data?.summary.refreshedAt ?? data?.generatedAt} preview={Boolean(data?.isPreview)} />
        <StatusBanner
          status={status}
          error={error}
          runId={data?.run?.run_id}
          runAt={data?.run?.generated_at ?? data?.generatedAt}
          onRefresh={refresh}
        />
        <section className="control-strip">
          <CategoryNav categories={categories} selected={selectedCategory} onSelect={handleSelectCategory} />
          <label className="search-box">
            <span>检索</span>
            <input
              type="search"
              placeholder="搜索标题、摘要、来源…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </section>
        <RegionPanel enabled={analytics.enabled} regions={regions} />
        <main className="workspace">
          <StoryList stories={filteredStories} selectedId={selectedStory?.story_id ?? null} onSelect={handleSelectStory} />
          <StoryDetail story={selectedStory} />
        </main>
      </div>
    </div>
  );
}
