import type { Metadata } from "next"
import { PageShell, PageHero, CtaCard } from "@/components/SiteChrome"
import { OG_IMAGE } from "@/lib/og"

export const metadata: Metadata = {
  title: "What's New in AEO - Answer Engine Optimization Updates",
  description:
    "The latest research, data, and industry reports on answer engine optimization, AI search citations, and how AI systems like ChatGPT, Perplexity, and Gemini discover content.",
  alternates: { canonical: "/whats-new" },
  openGraph: {
    images: [OG_IMAGE],
    title: "What's New in AEO - Answer Engine Optimization Updates",
    description:
      "Latest research and industry reports on AI search citations, AEO, and content visibility in ChatGPT, Perplexity, and Gemini.",
    url: "https://aicrawltest.com/whats-new",
    type: "website",
  },
}

const UTM = "?utm_source=aicrawltest&utm_medium=referral"

const UPDATES = [
  {
    source: "Yext Research",
    date: "2025",
    title: "AI Visibility in 2025: How Gemini, ChatGPT, and Perplexity Cite Brands",
    summary:
      "Yext analysed 6.8 million citations across 1.6 million AI-generated responses and found citation behaviour varies dramatically by platform - Gemini favours brand-owned sites with structured data, ChatGPT leans on Wikipedia and directories, and Perplexity surfaces Reddit nearly half the time. Only 11% of cited domains appeared across multiple platforms.",
    url: `https://www.yext.com/blog/ai-visibility-in-2025-how-gemini-chatgpt-perplexity-cite-brands${UTM}`,
    tag: "Research",
  },
  {
    source: "Position.digital",
    date: "2026",
    title: "150+ AI SEO Statistics for 2026",
    summary:
      "A comprehensive data roundup: over 65% of searches now end without a click due to AI-generated answers, ChatGPT usage grew 156% in 12 months, and Perplexity grew 287%. Position 1 CTR drops 58% when an AI Overview is present. The GEO market is projected to grow from $848M in 2025 to $33.7B by 2034.",
    url: `https://www.position.digital/blog/ai-seo-statistics/${UTM}`,
    tag: "Data",
  },
  {
    source: "PR News",
    date: "2025",
    title: "94% of AI Citations Come from Earned Media. Brand Blogs Are Invisible.",
    summary:
      "A sobering finding for content marketers: AI systems overwhelmingly cite third-party earned media coverage rather than brand-owned blogs and product pages. The study challenges the assumption that publishing on your own site is enough - and points to a clear need for authoritative external mentions alongside on-site optimisation.",
    url: `https://everything-pr.com/94-of-ai-citations-come-from-earned-media-brand-blogs-are-invisible/${UTM}`,
    tag: "Insights",
  },
]

export default function WhatsNewPage() {
  return (
    <PageShell>

      <PageHero eyebrow="Industry Updates" title={<>What&apos;s new in AEO</>} intro={<>The latest research and data on answer engine optimisation - how AI systems cite content, what drives visibility in ChatGPT, Perplexity, and Gemini, and where the industry is heading.</>} />

      {/* Updates */}
      <section className="container pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {UPDATES.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="rounded-[6px] bg-white border border-[#ECEEF1] shadow-[0_10px_30px_-18px_rgba(20,30,60,0.25)] group p-6 flex flex-col transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(20,30,60,0.35)]"
              style={{ textDecoration: "none" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="self-start rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium" style={{ backgroundColor: "#EAF0FD", color: "#0A0A0A" }}>{item.tag}</span>
                <span className="text-[12px]" style={{ color: "#6B7079" }}>{item.source} · {item.date}</span>
              </div>
              <h2 className="text-1 mb-3 group-hover:text-[#1A2CF0]" style={{ color: "#0A0A0A" }}>{item.title}</h2>
              <p className="text-4 mb-8" style={{ color: "#5A606B" }}>{item.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-[12px] group-hover:text-[#1A2CF0]" style={{ color: "#0A0A0A" }}>
                Read on {item.source} →
              </span>
            </a>
          ))}
        </div>
      </section>

      <CtaCard title="Check your site’s AI crawlability" text="Free, instant, live checks - no account required." />

    </PageShell>
  )
}
