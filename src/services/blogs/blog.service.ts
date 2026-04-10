import { apiClient } from "@/services/http/client";
import { IS_DEMO_MODE } from "@/services/http/config";
import type { BlogItem, BlogListResponse } from "./blog.types";

type DemoBlogSeed = {
  id: string;
  title: string;
  content: string;
  heroImage: string;
  categories: string[];
  publishedAt: string;
};

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const DEMO_BLOGS: BlogItem[] = [
  {
    _id: "demo-1",
    title: "Strategy Note: Breakout Retest Grid",
    slug: "strategy-note-breakout-retest-grid",
    heroImage: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&w=1600&q=80",
    content:
      "Breakout retest setups can offer cleaner entries when momentum confirms after the first move. In this note, we map a practical grid approach that helps scale into strength while keeping risk tightly controlled. The framework focuses on structure, invalidation levels, and disciplined execution.",
    categories: ["Strategy", "Execution"],
    meta: {
      title: "Strategy Note: Breakout Retest Grid",
      description: "Breakout retest with grid scaling and disciplined risk control.",
    },
    status: "published",
    publishedAt: "2026-05-27T00:00:00.000Z",
    createdAt: "2026-05-27T00:00:00.000Z",
  },
  {
    _id: "demo-2",
    title: "Weekly Wrap: Risk Calendar Highlights",
    slug: "weekly-wrap-risk-calendar-highlights",
    heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    content:
      "This week’s risk calendar brings multiple high-impact events across rates, inflation, and employment data. We summarize the most important windows and explain how traders can avoid overexposure during volatile release sessions.",
    categories: ["Macro", "Risk"],
    meta: {
      title: "Weekly Wrap: Risk Calendar Highlights",
      description: "Macro risk calendar highlights and practical positioning guidance.",
    },
    status: "published",
    publishedAt: "2026-05-26T00:00:00.000Z",
    createdAt: "2026-05-26T00:00:00.000Z",
  },
  {
    _id: "demo-3",
    title: "Market Lens: Volatility Skew",
    slug: "market-lens-volatility-skew",
    heroImage: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=1200&q=80",
    content:
      "Volatility skew reveals where options markets are pricing asymmetric fear or optimism. This article breaks down how skew can be interpreted across indices and single names, and how to combine it with trend context for better trade selection.",
    categories: ["Options", "Volatility"],
    meta: {
      title: "Market Lens: Volatility Skew",
      description: "Understanding volatility skew and what it signals for positioning.",
    },
    status: "published",
    publishedAt: "2026-05-25T00:00:00.000Z",
    createdAt: "2026-05-25T00:00:00.000Z",
  },
  {
    _id: "demo-4",
    title: "Research Brief: Macro Regime Shift",
    slug: "research-brief-macro-regime-shift",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    content:
      "Cross-asset behavior suggests a potential macro regime transition. We review rate sensitivity, sector leadership, and liquidity trends to identify where momentum is rotating and how portfolio risk should adapt.",
    categories: ["Research", "Macro"],
    meta: {
      title: "Research Brief: Macro Regime Shift",
      description: "Signals of a macro regime transition across major asset classes.",
    },
    status: "published",
    publishedAt: "2026-05-23T00:00:00.000Z",
    createdAt: "2026-05-23T00:00:00.000Z",
  },
  {
    _id: "demo-5",
    title: "Macro Note: Credit Spreads Watch",
    slug: "macro-note-credit-spreads-watch",
    heroImage: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    content:
      "Credit spreads are a useful stress barometer for risk assets. In this note we track spread behavior versus equity momentum, and outline practical signs that can indicate whether current moves are healthy continuation or early caution.",
    categories: ["Credit", "Macro"],
    meta: {
      title: "Macro Note: Credit Spreads Watch",
      description: "Credit spread behavior and what it means for broader risk sentiment.",
    },
    status: "published",
    publishedAt: "2026-05-20T00:00:00.000Z",
    createdAt: "2026-05-20T00:00:00.000Z",
  },
  {
    _id: "demo-6",
    title: "Strategy Note: Trendline Breaks",
    slug: "strategy-note-trendline-breaks",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    content:
      "Trendline breaks can be powerful when paired with volume and structure confirmation. We cover a repeatable checklist to avoid false signals and focus only on high-quality breaks that align with higher-timeframe direction.",
    categories: ["Strategy", "Technical"],
    meta: {
      title: "Strategy Note: Trendline Breaks",
      description: "A practical checklist for validating trendline break setups.",
    },
    status: "published",
    publishedAt: "2026-05-19T00:00:00.000Z",
    createdAt: "2026-05-19T00:00:00.000Z",
  },
  {
    _id: "demo-7",
    title: "Market Note: Index Correlation Shift",
    slug: "market-note-index-correlation-shift",
    heroImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    content:
      "Correlation shifts across major indices can change diversification assumptions quickly. We analyze recent movement in index pairs and explain how this can influence position sizing and hedge selection.",
    categories: ["Indices", "Risk"],
    meta: {
      title: "Market Note: Index Correlation Shift",
      description: "Tracking correlation shifts across major indices.",
    },
    status: "published",
    publishedAt: "2026-05-18T00:00:00.000Z",
    createdAt: "2026-05-18T00:00:00.000Z",
  },
];

export async function getBlogs(params?: Record<string, string | number | boolean | undefined>): Promise<BlogListResponse> {
  if (IS_DEMO_MODE) {
    const status = typeof params?.status === "string" ? params.status : undefined;
    const publishedOnly = status === "published" ? DEMO_BLOGS.filter((item) => item.status === "published") : DEMO_BLOGS;

    return {
      results: publishedOnly,
      page: 1,
      limit: publishedOnly.length,
      totalPages: 1,
      totalResults: publishedOnly.length,
    };
  }

  const response = await apiClient.get<BlogListResponse>("/blogs", { params });
  return response.data;
}

export async function getBlogBySlug(slug: string): Promise<BlogItem> {
  if (IS_DEMO_MODE) {
    const post = DEMO_BLOGS.find((entry) => entry.slug === slug || toSlug(entry.title) === slug);
    if (!post) {
      throw new Error("Blog not found");
    }

    return post;
  }

  const response = await apiClient.get<BlogItem>(`/blogs/slug/${slug}`);
  return response.data;
}
