import { getDefaultUiCategories, type NormalizedNewsData } from "../types";

export const demoNewsData: NormalizedNewsData = {
  generatedAt: "2026-04-08T09:20:00.000Z",
  run: {
    run_id: "demo-run",
    triggered_by: "preview",
    trigger_mode: "codex-manual",
    generated_at: "2026-04-08T09:20:00.000Z",
    source_counts: {
      "bbc-world": 1,
      "npr-world": 1,
      "guardian-world": 1,
      "gdelt-global": 1
    },
    story_counts: {
      "global-hot": 0,
      politics: 0,
      conflict: 1,
      economy: 1,
      "ai-tech": 1,
      "climate-energy": 0
    },
    warnings: ["当前为内置演示数据；生成最新静态产物后会自动切换。"],
    output_paths: {
      latest: "site/data/latest.json",
      run: "site/data/runs/demo-run.json",
      stories: []
    }
  },
  manifest: {
    run_id: "demo-run",
    triggered_by: "preview",
    trigger_mode: "codex-manual",
    generated_at: "2026-04-08T09:20:00.000Z",
    source_counts: {
      "bbc-world": 1,
      "npr-world": 1,
      "guardian-world": 1,
      "gdelt-global": 1
    },
    story_counts: {
      "global-hot": 0,
      politics: 0,
      conflict: 1,
      economy: 1,
      "ai-tech": 1,
      "climate-energy": 0
    },
    warnings: ["当前为内置演示数据；生成最新静态产物后会自动切换。"],
    output_paths: {
      latest: "site/data/latest.json",
      run: "site/data/runs/demo-run.json",
      stories: []
    }
  },
  categories: getDefaultUiCategories(),
  sources: [
    {
      id: "bbc-world",
      name: "BBC World",
      country: "GB",
      language: "en",
      type: "public-broadcaster",
      ownership_or_affiliation: "BBC",
      access_mode: "rss",
      risk_level: "low",
      enabled: true,
      homepage_url: "https://www.bbc.com/news/world",
      weight: 1
    },
    {
      id: "npr-world",
      name: "NPR World",
      country: "US",
      language: "en",
      type: "public-broadcaster",
      ownership_or_affiliation: "NPR",
      access_mode: "rss",
      risk_level: "low",
      enabled: true,
      homepage_url: "https://www.npr.org/sections/world/",
      weight: 0.95
    },
    {
      id: "guardian-world",
      name: "The Guardian World",
      country: "GB",
      language: "en",
      type: "private-media",
      ownership_or_affiliation: "Guardian Media Group",
      access_mode: "rss",
      risk_level: "low",
      enabled: true,
      homepage_url: "https://www.theguardian.com/world",
      weight: 0.92
    }
  ],
  stories: [
    {
      story_id: "gaza-talks-demo",
      title_display: "加沙停火谈判进入关键窗口，多国调停同步升温",
      category: "conflict",
      rank_score: 93.4,
      member_items: [
        {
          id: "bbc-1",
          canonical_url: "https://example.com/gaza-1",
          title_original: "World leaders push for a new ceasefire framework in Gaza talks",
          published_at: "2026-04-08T09:00:00.000Z",
          source_id: "bbc-world",
          source_name: "BBC World",
          country: "GB",
          language: "en",
          snippet: "Diplomats from the US, Qatar and Egypt are pressing for a phased agreement.",
          entities: ["Gaza", "Qatar", "Egypt"],
          fetch_method: "rss",
          category_hint: "conflict"
        },
        {
          id: "npr-1",
          canonical_url: "https://example.com/gaza-2",
          title_original: "Negotiators say Gaza ceasefire talks hinge on sequencing and guarantees",
          published_at: "2026-04-08T08:20:00.000Z",
          source_id: "npr-world",
          source_name: "NPR World",
          country: "US",
          language: "en",
          snippet: "Mediators say both sides remain divided on timing, though diplomatic traffic has intensified.",
          entities: ["Gaza", "Mediators"],
          fetch_method: "rss",
          category_hint: "conflict"
        }
      ],
      country_spread: ["GB", "US", "QA", "EG"],
      source_spread: ["BBC World", "NPR World"],
      timeline: [
        {
          published_at: "2026-04-08T08:20:00.000Z",
          title: "Negotiators say Gaza ceasefire talks hinge on sequencing and guarantees",
          source_name: "NPR World",
          url: "https://example.com/gaza-2"
        },
        {
          published_at: "2026-04-08T09:00:00.000Z",
          title: "World leaders push for a new ceasefire framework in Gaza talks",
          source_name: "BBC World",
          url: "https://example.com/gaza-1"
        }
      ],
      summary: "多家国际媒体同步跟进停火谈判进展，当前焦点集中在执行顺序、安全担保和调停方后续动作。",
      analysis: {
        story_id: "gaza-talks-demo",
        summary_facts: [
          {
            label: "事实摘要",
            text: "加沙停火谈判仍在推进中，美国、卡塔尔和埃及相关斡旋活动明显升温，但协议细节尚未落定。",
            citation_ids: ["bbc-world:bbc-1", "npr-world:npr-1"]
          }
        ],
        perspective_comparison: [
          {
            label: "视角对照",
            text: "英美媒体都把重点放在谈判是否能从原则沟通转向执行安排，但对突破前景的措辞谨慎程度略有差异。",
            citation_ids: ["bbc-world:bbc-1", "npr-world:npr-1"]
          }
        ],
        uncertainty_points: [
          {
            label: "待确认点",
            text: "现有样本仍不足以确认最终文本是否已进入敲定阶段，后续需要继续跟踪官方表态和地面执行安排。",
            citation_ids: ["bbc-world:bbc-1"]
          }
        ],
        public_reaction: [
          {
            label: "关注信号",
            text: "虽然当前未接入社交平台数据，但跨国媒体持续密集跟进，说明该议题仍处于高关注状态。",
            citation_ids: ["bbc-world:bbc-1", "npr-world:npr-1"]
          }
        ],
        citations: [
          {
            id: "bbc-world:bbc-1",
            source_id: "bbc-world",
            source_name: "BBC World",
            title: "World leaders push for a new ceasefire framework in Gaza talks",
            url: "https://example.com/gaza-1",
            published_at: "2026-04-08T09:00:00.000Z",
            country: "GB",
            language: "en"
          },
          {
            id: "npr-world:npr-1",
            source_id: "npr-world",
            source_name: "NPR World",
            title: "Negotiators say Gaza ceasefire talks hinge on sequencing and guarantees",
            url: "https://example.com/gaza-2",
            published_at: "2026-04-08T08:20:00.000Z",
            country: "US",
            language: "en"
          }
        ]
      },
      top_signal: "cross-border spread"
    },
    {
      story_id: "ai-chip-demo",
      title_display: "AI 芯片供应链压力上升，能源与先进封装成为新瓶颈",
      category: "ai-tech",
      rank_score: 88.2,
      member_items: [
        {
          id: "guardian-1",
          canonical_url: "https://example.com/chips-1",
          title_original: "Chipmakers race to secure power and talent as AI demand accelerates",
          published_at: "2026-04-08T07:40:00.000Z",
          source_id: "guardian-world",
          source_name: "The Guardian World",
          country: "GB",
          language: "en",
          snippet: "Energy access and advanced packaging are emerging as the next bottlenecks.",
          entities: ["Chipmakers", "AI"],
          fetch_method: "rss",
          category_hint: "ai-tech"
        }
      ],
      country_spread: ["GB", "US", "TW"],
      source_spread: ["The Guardian World"],
      timeline: [
        {
          published_at: "2026-04-08T07:40:00.000Z",
          title: "Chipmakers race to secure power and talent as AI demand accelerates",
          source_name: "The Guardian World",
          url: "https://example.com/chips-1"
        }
      ],
      summary: "AI 需求继续推高算力产业链压力，电力、人才和先进封装正在成为新的约束点。",
      analysis: {
        story_id: "ai-chip-demo",
        summary_facts: [
          {
            label: "事实摘要",
            text: "芯片企业正围绕电力接入、先进封装和人才储备重新配置产能，以应对 AI 需求的持续抬升。",
            citation_ids: ["guardian-world:guardian-1"]
          }
        ],
        perspective_comparison: [
          {
            label: "视角对照",
            text: "当前样本更偏产业链视角，强调制造与资源约束，后续可继续补充资本市场和政策层面的来源。",
            citation_ids: ["guardian-world:guardian-1"]
          }
        ],
        uncertainty_points: [
          {
            label: "待确认点",
            text: "现阶段还难以判断这些瓶颈会在多大程度上影响 AI 基础设施扩张节奏，需要结合更多季度数据验证。",
            citation_ids: ["guardian-world:guardian-1"]
          }
        ],
        public_reaction: [
          {
            label: "关注信号",
            text: "该话题仍处于行业高关注区间，但目前可见信号主要来自媒体和产业观察，尚未接入社交反馈。",
            citation_ids: ["guardian-world:guardian-1"]
          }
        ],
        citations: [
          {
            id: "guardian-world:guardian-1",
            source_id: "guardian-world",
            source_name: "The Guardian World",
            title: "Chipmakers race to secure power and talent as AI demand accelerates",
            url: "https://example.com/chips-1",
            published_at: "2026-04-08T07:40:00.000Z",
            country: "GB",
            language: "en"
          }
        ]
      },
      top_signal: "single-system coverage"
    },
    {
      story_id: "tariff-response-demo",
      title_display: "欧洲评估美国新贸易提案，关税反制预期升温",
      category: "economy",
      rank_score: 82.6,
      member_items: [
        {
          id: "gdelt-1",
          canonical_url: "https://example.com/tariffs-1",
          title_original: "European officials debate tariff responses after a new US trade proposal",
          published_at: "2026-04-08T06:40:00.000Z",
          source_id: "gdelt-global",
          source_name: "GDELT DOC 2.0",
          country: "INTL",
          language: "multi",
          snippet: "Trade ministries across Europe are assessing supply-chain exposure and retaliation options.",
          entities: ["European officials", "US"],
          fetch_method: "gdelt-doc",
          category_hint: "economy"
        }
      ],
      country_spread: ["INTL", "US", "EU"],
      source_spread: ["GDELT DOC 2.0"],
      timeline: [
        {
          published_at: "2026-04-08T06:40:00.000Z",
          title: "European officials debate tariff responses after a new US trade proposal",
          source_name: "GDELT DOC 2.0",
          url: "https://example.com/tariffs-1"
        }
      ],
      summary: "欧洲多国正在重新评估供应链暴露和关税回应方案，贸易议题重新升至跨区域关注焦点。",
      analysis: {
        story_id: "tariff-response-demo",
        summary_facts: [
          {
            label: "事实摘要",
            text: "新的美国贸易提案正在推动欧洲评估反制与缓冲方案，政策影响可能外溢至更广泛的供应链议题。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        perspective_comparison: [
          {
            label: "视角对照",
            text: "当前样本更像发现层信号，先反映话题扩散，再为后续补充官方与主流媒体来源提供线索。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        uncertainty_points: [
          {
            label: "待确认点",
            text: "需要继续确认各国财政、贸易和产业部门的正式表态，判断政策影响是否会从预期演变为实质行动。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        public_reaction: [
          {
            label: "关注信号",
            text: "这类贸易政策议题往往先在专业媒体和政策圈升温，是否扩散为大众关注仍取决于后续具体措施。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        citations: [
          {
            id: "gdelt-global:gdelt-1",
            source_id: "gdelt-global",
            source_name: "GDELT DOC 2.0",
            title: "European officials debate tariff responses after a new US trade proposal",
            url: "https://example.com/tariffs-1",
            published_at: "2026-04-08T06:40:00.000Z",
            country: "INTL",
            language: "multi"
          }
        ]
      },
      top_signal: "cross-border spread"
    }
  ],
  summary: {
    totalStories: 3,
    totalSources: 4,
    totalCountries: 8,
    refreshedAt: "2026-04-08T09:20:00.000Z"
  },
  isPreview: true
};
