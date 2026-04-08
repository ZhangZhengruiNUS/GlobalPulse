import { describe, expect, it, vi } from "vitest";
import { analyzeCluster } from "../pipeline/core/analyze";
import { clusterStories } from "../pipeline/core/cluster";
import { fetchGdeltItemsWithRuntime } from "../pipeline/core/fetchers";
import { rankClusters } from "../pipeline/core/rank";
import { SOURCE_REGISTRY } from "../pipeline/sources/registry";
import type { CollectedItem, StoryCluster } from "../shared/contracts";

const FIXTURE_ITEMS: CollectedItem[] = [
  {
    id: "a",
    canonical_url: "https://example.com/a",
    title_original: "Ceasefire talks resume as mediators push new framework",
    published_at: "2026-04-08T02:00:00.000Z",
    source_id: "bbc-world",
    source_name: "BBC World",
    country: "GB",
    language: "en",
    snippet: "Diplomats are trying to sequence a deal.",
    entities: ["Mediators"],
    fetch_method: "rss",
    category_hint: "conflict"
  },
  {
    id: "b",
    canonical_url: "https://example.com/b",
    title_original: "Mediators push ceasefire framework as talks resume",
    published_at: "2026-04-08T03:00:00.000Z",
    source_id: "npr-world",
    source_name: "NPR World",
    country: "US",
    language: "en",
    snippet: "Negotiators remain apart on sequencing and guarantees.",
    entities: ["Mediators"],
    fetch_method: "rss",
    category_hint: "conflict"
  },
  {
    id: "c",
    canonical_url: "https://example.com/c",
    title_original: "Chipmakers brace for power constraints as AI demand surges",
    published_at: "2026-04-08T01:00:00.000Z",
    source_id: "guardian-world",
    source_name: "The Guardian World",
    country: "GB",
    language: "en",
    snippet: "Energy and packaging capacity are becoming bottlenecks.",
    entities: ["Chipmakers", "AI"],
    fetch_method: "rss",
    category_hint: "ai-tech"
  }
];

describe("pipeline clustering", () => {
  it("merges similar headlines into one story cluster", () => {
    const clusters = clusterStories(FIXTURE_ITEMS);
    expect(clusters).toHaveLength(2);
    expect(clusters[0].member_items).toHaveLength(2);
  });
});

describe("pipeline ranking and analysis", () => {
  it("prioritizes multi-country multi-source stories and keeps citations wired", () => {
    const ranked = rankClusters(clusterStories(FIXTURE_ITEMS), SOURCE_REGISTRY);
    expect(ranked[0].country_spread).toContain("GB");
    expect(ranked[0].country_spread).toContain("US");
    expect(ranked[0].rank_score).toBeGreaterThan(ranked[1].rank_score);

    const analysis = analyzeCluster(ranked[0]);
    expect(analysis.summary_facts[0].citation_ids.length).toBeGreaterThan(0);
    expect(analysis.perspective_comparison[0].citation_ids.length).toBeGreaterThan(0);
    expect(analysis.uncertainty_points[0].citation_ids.length).toBeGreaterThan(0);
    expect(analysis.public_reaction[0].citation_ids.length).toBeGreaterThan(0);
  });

  it("rebalances near-tie stories to avoid one category dominating the top slots", () => {
    const now = new Date().toISOString();
    const ranked = rankClusters(
      [
        buildCluster("conflict-lead", "conflict", [
          buildItem("c1-a", "bbc-world", "BBC World", "GB", now),
          buildItem("c1-b", "npr-world", "NPR World", "US", now),
          buildItem("c1-c", "aljazeera-all", "Al Jazeera", "QA", now)
        ]),
        buildCluster("conflict-follow", "conflict", [
          buildItem("c2-a", "bbc-world", "BBC World", "GB", now),
          buildItem("c2-b", "npr-world", "NPR World", "US", now)
        ]),
        buildCluster("economy-rise", "economy", [
          buildItem("e1-a", "guardian-world", "The Guardian World", "GB", now),
          buildItem("e1-b", "aljazeera-all", "Al Jazeera", "QA", now)
        ])
      ],
      SOURCE_REGISTRY
    );

    expect(ranked[0].story_id).toBe("conflict-lead");
    expect(ranked[1].story_id).toBe("economy-rise");
    expect(ranked[0].category).toBe("conflict");
    expect(ranked[1].category).toBe("economy");
  });
});

describe("source fetchers", () => {
  it("retries GDELT after a rate limit response and eventually returns articles", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("", { status: 429, headers: { "Retry-After": "1" } }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            articles: [
              {
                title: "Markets react to tariff proposal",
                url: "https://example.com/story",
                seendate: "2026-04-09T00:00:00Z",
                snippet: "Governments are weighing responses."
              }
            ]
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" }
          }
        )
      );
    const sleep = vi.fn(async () => undefined);

    const items = await fetchGdeltItemsWithRuntime("https://example.com/gdelt", 10, {
      fetchImpl,
      sleep
    });

    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(sleep).toHaveBeenCalledTimes(1);
    expect(items).toHaveLength(1);
    expect(items[0]?.title).toBe("Markets react to tariff proposal");
  });
});

function buildCluster(
  storyId: string,
  category: StoryCluster["category"],
  memberItems: CollectedItem[]
): Omit<StoryCluster, "summary" | "rank_score" | "country_spread" | "source_spread" | "timeline" | "analysis"> {
  return {
    story_id: storyId,
    title_display: storyId,
    category,
    member_items: memberItems
  };
}

function buildItem(
  id: string,
  sourceId: string,
  sourceName: string,
  country: string,
  publishedAt: string
): CollectedItem {
  return {
    id,
    canonical_url: `https://example.com/${id}`,
    title_original: `${sourceName} ${id}`,
    published_at: publishedAt,
    source_id: sourceId,
    source_name: sourceName,
    country,
    language: "en",
    snippet: `${sourceName} coverage ${id}`,
    entities: [sourceName],
    fetch_method: "rss",
    category_hint: "global-hot"
  };
}
