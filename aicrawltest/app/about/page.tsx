import type { Metadata } from "next"
import Link from "next/link"
import { PageShell, PageHero } from "@/components/SiteChrome"
import { supercodeUrl } from "@/lib/utm"
import { OG_IMAGE } from "@/lib/og"

const SITE_URL = "https://aicrawltest.com"

export const metadata: Metadata = {
  title: "About AI Crawl Test by Supercode",
  description:
    "AI Crawl Test is a free AI search readiness assessment built by Supercode. Learn what it checks, what the score means, what it does not measure, and who built it.",
  keywords: [
    "about crawlability checker",
    "free crawlability checker",
    "crawl test tool",
    "website crawlability tester",
    "AI crawlability checker",
    "crawling test tool",
    "check crawlability free",
    "online crawl test",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    images: [OG_IMAGE],
    title: "About AI Crawl Test by Supercode",
    description: "What AI Crawl Test checks, what its score means, what it does not measure, and who built it.",
    url: `${SITE_URL}/about`,
    type: "website",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About AI Crawl Test",
  url: `${SITE_URL}/about`,
  description: "AI Crawl Test is a free AI search readiness assessment that checks whether a website's technical foundations support AI discovery.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#app` },
  author: {
    "@type": "Person",
    "@id": `${SITE_URL}/#author`,
    name: "Soorya",
    url: `${SITE_URL}/about`,
  },
}

export default function AboutPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />


      <PageHero eyebrow="About" title={<>About AI Crawl Test</>} intro={<>AI Crawl Test is a free AI search readiness assessment. It checks whether your website’s technical foundations let AI crawlers and AI-powered search systems such as ChatGPT, Claude and Perplexity reach and interpret your content.</>} />

      <main className="container pb-24 [&>*]:max-w-3xl">
        <div style={{ borderTop: "1px solid #ECEEF1", paddingTop: "2rem", marginTop: "2rem" }}>
          <h2
            className="mb-4"
            style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600, fontSize: "1.25rem", color: "#0A0A0A" }}
          >
            What it does
          </h2>
          <p className="mb-4" style={{ color: "#3A3F47", lineHeight: 1.75 }}>
            Enter any URL and get an instant audit across 20+ checks - from robots.txt rules for AI
            crawlers, firewall blocking and llms.txt to structured data, Open Graph tags, semantic HTML,
            internal linking and authority signals. Every check runs live against your site; nothing is
            cached. The <Link href="/ai-website-audit" style={{ color: "#1A2CF0", textDecoration: "none" }}>AI website audit</Link> page
            explains each category.
          </p>
          <p style={{ color: "#3A3F47", lineHeight: 1.75 }}>
            The audit is graded A–F and each failing check includes a specific recommendation so you
            know what to fix. It measures technical readiness: it does not query AI assistants or track
            whether they mention your brand, and a high score is not a guarantee of being cited.
          </p>
        </div>

        <div style={{ borderTop: "1px solid #ECEEF1", paddingTop: "2rem", marginTop: "2rem" }}>
          <h2
            className="mb-4"
            style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600, fontSize: "1.25rem", color: "#0A0A0A" }}
          >
            Why AI crawlability matters
          </h2>
          <p className="mb-4" style={{ color: "#3A3F47", lineHeight: 1.75 }}>
            Buyers increasingly research through ChatGPT, Claude, Perplexity and Google&apos;s AI features
            alongside traditional search. If AI crawlers are blocked by a firewall, or your key facts
            only appear after JavaScript runs, those systems may be working from incomplete or
            third-party information about you - even if you rank well on Google.
          </p>
          <p style={{ color: "#3A3F47", lineHeight: 1.75 }}>
            How each AI platform chooses its sources is not fully public, but every one of them depends
            on being able to fetch and parse your pages first. This tool helps you find and close the
            technical gaps. Read more about <Link href="/ai-search-readiness" style={{ color: "#1A2CF0", textDecoration: "none" }}>AI search readiness</Link>.
          </p>
        </div>

        <div style={{ borderTop: "1px solid #ECEEF1", paddingTop: "2rem", marginTop: "2rem" }}>
          <h2
            className="mb-4"
            style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600, fontSize: "1.25rem", color: "#0A0A0A" }}
          >
            Built by
          </h2>
          <p style={{ color: "#3A3F47", lineHeight: 1.75 }}>
            Built by <strong>Soorya</strong> at{" "}
            <a
              href={supercodeUrl("/", "about_page_built_by")}
              target="_blank"
              rel="nofollow noopener noreferrer"
              style={{ color: "#1A2CF0", textDecoration: "none" }}
            >
              Supercode
            </a>
            . Questions or feedback?{" "}
            <Link href="/contact" style={{ color: "#1A2CF0", textDecoration: "none" }}>
              Get in touch.
            </Link>
          </p>
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[6px] px-5 py-2.5 text-sm font-medium"
            style={{ backgroundColor: "#0A0A0A", color: "#FFFFFF", textDecoration: "none" }}
          >
            Get a free assessment →
          </Link>
        </div>
      </main>

    </PageShell>
  )
}
