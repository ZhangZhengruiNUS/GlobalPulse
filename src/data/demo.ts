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
    warnings: ["当前为内置预览数据，静态产物生成后会自动切换。"],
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
    warnings: ["当前为内置预览数据，静态产物生成后会自动切换。"],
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
      title_display: "加沙停火谈判进入关键窗口，多国斡旋同步加速",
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
      summary: "当前聚合的媒体样本显示，停火方案仍围绕执行顺序和安全保证展开，但跨国斡旋密度明显上升。",
      analysis: {
        story_id: "gaza-talks-demo",
        summary_facts: [
          {
            label: "发生了什么",
            text: "加沙停火谈判仍未敲定，但美国、卡塔尔、埃及等调停方正在推动新的阶段性安排。",
            citation_ids: ["bbc-world:bbc-1", "npr-world:npr-1"]
          }
        ],
        perspective_comparison: [
          {
            label: "不同报道角度",
            text: "英美媒体都强调谈判仍卡在执行顺序与担保设计上，但对突破前景的表述谨慎程度略有差异。",
            citation_ids: ["bbc-world:bbc-1", "npr-world:npr-1"]
          }
        ],
        uncertainty_points: [
          {
            label: "待核实点",
            text: "当前样本尚不足以确认协议文本是否已经进入最终敲定阶段，后续需继续跟踪官方表态。",
            citation_ids: ["bbc-world:bbc-1"]
          }
        ],
        public_reaction: [
          {
            label: "公众关注信号",
            text: "本轮尚未接入社交平台数据，但从跨国媒体密集跟进看，该话题仍处于高关注状态。",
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
          snippet: "Executives say energy access and advanced packaging are emerging as the next bottlenecks.",
          entities: ["Chipmakers", "AI"],
          fetch_method: "rss",
          category_hint: "ai-tech"
        }
      ],
      country_spread: ["GB", "US", "TW", "KR"],
      source_spread: ["The Guardian World"],
      timeline: [
        {
          published_at: "2026-04-08T07:40:00.000Z",
          title: "Chipmakers race to secure power and talent as AI demand accelerates",
          source_name: "The Guardian World",
          url: "https://example.com/chips-1"
        }
      ],
      summary: "AI 算力扩张的约束条件正从芯片本体延伸到电力、封装和产业人才，故事已从技术新闻转向系统性供给问题。",
      analysis: {
        story_id: "ai-chip-demo",
        summary_facts: [
          {
            label: "发生了什么",
            text: "随着 AI 需求继续加速，芯片产业链的瓶颈已经从芯片设计延伸到电力、先进封装与人才供给。",
            citation_ids: ["guardian-world:guardian-1"]
          }
        ],
        perspective_comparison: [
          {
            label: "报道重点",
            text: "当前样本更偏产业与资源视角，后续可继续补充亚洲供应链媒体与财务媒体的对照报道。",
            citation_ids: ["guardian-world:guardian-1"]
          }
        ],
        uncertainty_points: [
          {
            label: "待核实点",
            text: "不同地区的产能缓解时间表尚不一致，需要继续观察资本开支与政策支持节奏。",
            citation_ids: ["guardian-world:guardian-1"]
          }
        ],
        public_reaction: [
          {
            label: "公众关注信号",
            text: "尽管尚未接入开发者社区与社交平台评论，媒体跟进已表明该话题正从行业议题外溢到市场议题。",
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
      top_signal: "supply-chain stress"
    },
    {
      story_id: "tariff-demo",
      title_display: "欧洲评估美国新贸易提案，关税与供应链暴露同步升温",
      category: "economy",
      rank_score: 82.8,
      member_items: [
        {
          id: "gdelt-1",
          canonical_url: "https://example.com/tariff-1",
          title_original: "European officials debate tariff responses after a new US trade proposal",
          published_at: "2026-04-08T06:50:00.000Z",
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
      country_spread: ["INTL", "US", "DE", "FR"],
      source_spread: ["GDELT DOC 2.0"],
      timeline: [
        {
          published_at: "2026-04-08T06:50:00.000Z",
          title: "European officials debate tariff responses after a new US trade proposal",
          source_name: "GDELT DOC 2.0",
          url: "https://example.com/tariff-1"
        }
      ],
      summary: "关税议题重新成为跨大西洋经济新闻的核心变量，企业与政府都在重新评估供应链暴露与反制空间。",
      analysis: {
        story_id: "tariff-demo",
        summary_facts: [
          {
            label: "发生了什么",
            text: "欧洲贸易部门正在评估美国新贸易提案可能带来的成本传导与反制方案。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        perspective_comparison: [
          {
            label: "不同国家视角",
            text: "该议题天然会出现产业保护、通胀压力与外交协商三条叙事线，后续应补充更多欧洲本地媒体样本。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        uncertainty_points: [
          {
            label: "待核实点",
            text: "目前尚不清楚具体执行范围与时间表，因此市场影响仍以预期交易为主。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        public_reaction: [
          {
            label: "公众关注信号",
            text: "尚未启用社交平台信号层，但从多国媒体对关税与供应链风险的快速响应看，议题热度仍在抬升。",
            citation_ids: ["gdelt-global:gdelt-1"]
          }
        ],
        citations: [
          {
            id: "gdelt-global:gdelt-1",
            source_id: "gdelt-global",
            source_name: "GDELT DOC 2.0",
            title: "European officials debate tariff responses after a new US trade proposal",
            url: "https://example.com/tariff-1",
            published_at: "2026-04-08T06:50:00.000Z",
            country: "INTL",
            language: "multi"
          }
        ]
      },
      top_signal: "trade-policy repricing"
    }
  ],
  summary: {
    totalStories: 3,
    totalSources: 3,
    totalCountries: 9,
    refreshedAt: "2026-04-08T09:20:00.000Z"
  },
  isPreview: true
};
