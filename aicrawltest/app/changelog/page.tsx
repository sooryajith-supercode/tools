import type { Metadata } from "next"
import { PageShell, PageHero } from "@/components/SiteChrome"
import { OG_IMAGE } from "@/lib/og"

export const metadata: Metadata = {
  title: "Changelog - New Checks and Updates",
  description: "A running log of new checks, features and fixes in the AI Crawl Test AI search readiness assessment.",
  alternates: { canonical: "/changelog" },
  openGraph: {
    images: [OG_IMAGE],
    title: "Changelog - AI Crawl Test",
    description: "New checks, features and fixes in the AI Crawl Test assessment.",
    url: "https://aicrawltest.com/changelog",
    type: "website",
  },
}

// Only changes that matter to people using the tool. Internal work (analytics, storage,
// admin endpoints, SEO metadata, build fixes) is deliberately left out.
// Report v3 entry: listed only once v3 is switched on for everyone (NEXT_PUBLIC_REPORT_V3=1)
const REPORT_V3_CHANGE = {
  version: "0.8.0",
  date: "2026-12-23",
  entries: [
    { type: "feat", text: "New report summary that answers three questions: how well AI understands your business, whether anything technical is stopping it, and (coming soon) whether AI mentions you" },
    { type: "feat", text: "Buyer interview: we ask AI 11 questions a buyer would ask, using only your website, and show the quote behind every answer plus a fix for every gap" },
    { type: "feat", text: "Technical checks are now grouped by severity (critical, important, optional), written in plain language, and can be copied for your developer in one click" },
    { type: "feat", text: "AI search bots and AI training bots are now reported separately. Blocking a training bot is shown as information, not an issue" },
    { type: "feat", text: "New critical checks: key pages returning errors, key pages set to noindex, and homepage content that only appears with JavaScript" },
    { type: "feat", text: "Fairer scoring: optional checks (llms.txt, Markdown versions, Link headers, OAuth discovery, public API, Open Graph and others) no longer count toward the 0-100 score, so some scores will change" },
  ],
}

const CHANGES = [
  ...(process.env.NEXT_PUBLIC_REPORT_V3 === "1" ? [REPORT_V3_CHANGE] : []),
  {
    version: "0.7.0",
    date: "2026-05-08",
    entries: [
      { type: "feat", text: 'New "What\'s new in AEO" page with curated industry research on how AI systems cite content, from Yext, Position.digital, and PR News' },
    ],
  },
  {
    version: "0.6.0",
    date: "2026-05-08",
    entries: [
      { type: "feat", text: 'New guide: "Per-Page Markdown Files: The Easiest Win for AI Crawlability"' },
    ],
  },
  {
    version: "0.3.0",
    date: "2026-05-08",
    entries: [
      { type: "feat", text: "Launched the Knowledge blog with practical guides on AI crawlability, llms.txt, robots.txt, JSON-LD, and answer engine optimisation" },
    ],
  },
  {
    version: "0.2.0",
    date: "2026-05-07",
    entries: [
      { type: "feat", text: "Live checks for robots.txt, sitemap.xml, and per-page Markdown alongside llms.txt" },
      { type: "feat", text: "Per-page Markdown check now looks at your homepage and one more page for a Markdown version" },
      { type: "feat", text: "robots.txt results now break down your User-agent, Allow, Disallow, and Sitemap rules" },
      { type: "feat", text: "Clearer results with a pass or fail card for every check" },
    ],
  },
  {
    version: "0.1.0",
    date: "2026-05-07",
    entries: [
      { type: "feat", text: "First release: a free AI crawlability test with a live llms.txt check" },
    ],
  },
]

const TYPE_STYLES: Record<string, { label: string; bg: string; color: string }> = {
  feat:  { label: "Feature", bg: "rgba(58,124,82,0.1)",   color: "#3a7c52" },
  fix:   { label: "Fix",     bg: "rgba(181,51,51,0.1)",   color: "#b53333" },
  seo:   { label: "SEO",     bg: "#EAF0FD",  color: "#1A2CF0" },
  chore: { label: "Chore",   bg: "#ECEEF1", color: "#5A606B" },
}

export default function ChangelogPage() {
  return (
    <PageShell>

      <PageHero eyebrow="Product" title={<>Changelog</>} intro={<>Every update, feature, and fix to AI Crawl Test - newest first.</>} />

      {/* Entries */}
      <section className="container pb-24 [&>*]:max-w-4xl">
        <div className="flex flex-col" style={{ borderTop: "1px solid #ECEEF1" }}>
          {CHANGES.map((release) => (
            <div key={release.version} className="py-8" style={{ borderBottom: "1px solid #ECEEF1" }}>
              <div className="flex items-baseline gap-3 mb-4">
                <span
                  className="font-medium"
                  style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "1.05rem", color: "#0A0A0A" }}
                >
                  v{release.version}
                </span>
                <span className="text-xs" style={{ color: "#6B7079" }}>{release.date}</span>
              </div>
              <ul className="flex flex-col gap-2.5">
                {release.entries.map((entry, i) => {
                  const style = TYPE_STYLES[entry.type] ?? TYPE_STYLES.chore
                  return (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="text-[11px] font-medium px-1.5 py-0.5 rounded-[3px] shrink-0 mt-0.5"
                        style={{ backgroundColor: style.bg, color: style.color }}
                      >
                        {style.label}
                      </span>
                      <span className="text-sm" style={{ color: "#5A606B", lineHeight: 1.6 }}>
                        {entry.text}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

    </PageShell>
  )
}
