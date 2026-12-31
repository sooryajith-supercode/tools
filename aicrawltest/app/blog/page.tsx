import type { Metadata } from "next"
import Link from "next/link"
import { BLOG_POSTS } from "@/lib/blog"
import { PageShell, PageHero, CtaCard } from "@/components/SiteChrome"
import { OG_IMAGE } from "@/lib/og"

const TITLE = "AI Search, GEO, AEO and AI Crawler Guides"
const DESCRIPTION =
  "Guides for marketing and SEO teams on AI search visibility, GEO and AEO, AI crawlers such as GPTBot and ClaudeBot, llms.txt and technical SEO for AI search."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI search visibility",
    "generative engine optimization",
    "answer engine optimization",
    "GEO vs AEO",
    "AI crawlers",
    "llms.txt",
    "robots.txt AI crawlers",
    "technical SEO for AI search",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    images: [OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: "https://aicrawltest.com/blog",
    type: "website",
  },
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default function BlogIndexPage() {
  const sorted = [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )

  return (
    <PageShell>

      <PageHero eyebrow="Resources" title={<>AI search visibility and crawlability guides</>} intro={<>Practical guides for marketing and SEO teams on AI search, GEO and AEO, AI crawlers and the technical foundations AI systems rely on.</>} />

      {/* Post grid */}
      <section className="container pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {sorted.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-[6px] bg-white border border-[#ECEEF1] shadow-[0_10px_30px_-18px_rgba(20,30,60,0.25)] group p-6 flex flex-col min-h-[260px] transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(20,30,60,0.35)]"
              style={{ textDecoration: "none" }}
            >
              <span className="self-start rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium mb-4" style={{ backgroundColor: "#EAF0FD", color: "#0A0A0A" }}>
                {post.category}
              </span>
              <h2 className="text-1 mb-3 group-hover:text-[#1A2CF0]" style={{ color: "#0A0A0A" }}>{post.title}</h2>
              <p className="text-4 mb-6" style={{ color: "#5A606B" }}>{post.description}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-[12px]" style={{ color: "#6B7079" }}>
                {formatDate(post.publishedAt)} · {post.readingTimeMinutes} min read
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaCard title="Check your site now" text="See how your site scores on AI search readiness - instantly, for free." />

    </PageShell>
  )
}
