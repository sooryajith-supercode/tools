import type { MetadataRoute } from "next"
import { BLOG_POSTS } from "@/lib/blog"
import { INDUSTRIES } from "@/lib/industries"

const SITE_URL = "https://aicrawltest.com"

// Commercial landing pages (app/<path>/page.tsx) and the date their content last changed
const LANDING_PAGES: { path: string; updated: string }[] = [
  { path: "/ai-visibility-checker", updated: "2026-12-14" },
  { path: "/ai-search-readiness", updated: "2026-12-14" },
  { path: "/aeo-checker", updated: "2026-12-14" },
  { path: "/ai-website-audit", updated: "2026-12-14" },
  { path: "/geo-checker", updated: "2026-12-14" },
  { path: "/ai-crawler-checker", updated: "2026-12-14" },
  { path: "/ai-visibility-test", updated: "2026-12-15" },
  ...INDUSTRIES.map((i) => ({ path: `/ai-visibility-test/${i.slug}`, updated: i.updatedAt })),
]

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = BLOG_POSTS.map((p) => p.updatedAt ?? p.publishedAt).sort().at(-1)

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const landingEntries: MetadataRoute.Sitemap = LANDING_PAGES.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: new Date(p.updated),
    changeFrequency: "monthly",
    priority: 0.9,
  }))

  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...landingEntries,
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestPost ? new Date(latestPost) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/whats-new`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/changelog`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...blogEntries,
  ]
}
