import type { Metadata } from "next"
import Link from "next/link"
import { PageShell, PageHero } from "@/components/SiteChrome"
import { OG_IMAGE } from "@/lib/og"

const SITE_URL = "https://aicrawltest.com"

const TITLE = "FAQ: AI Crawlability, AI Crawlers and Readiness"
const DESCRIPTION =
  "Answers about AI crawlability, AI crawlers such as GPTBot and ClaudeBot, llms.txt, robots.txt, structured data, and how the AI Crawl Test assessment works."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI crawlability FAQ",
    "AI crawler checker",
    "crawlability checker",
    "crawl test",
    "llms.txt",
    "robots.txt AI crawlers",
    "AI search readiness",
  ],
  alternates: { canonical: "/faq" },
  openGraph: {
    images: [OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/faq`,
    type: "website",
  },
}

const FAQS = [
  {
    q: "What is AI crawlability?",
    a: "AI crawlability is how easily AI systems - the crawlers behind ChatGPT, Claude, Perplexity, Gemini and others - can discover, fetch and interpret your website's content. It depends on crawler access (robots.txt rules, firewalls), discoverability (sitemaps, internal links), content that is present in the HTML rather than only rendered by JavaScript, and clear structure and metadata.",
  },
  {
    q: "What is llms.txt?",
    a: "llms.txt is a proposed standard (llmstxt.org, Sept 2024): a Markdown file at /llms.txt that gives language models a curated overview of a site and links to its key content. It is optional. Some AI tools and developer platforms read it, but Google has stated that Google Search does not use it, and no major AI search platform has confirmed using it for ranking or citation.",
  },
  {
    q: "How is AI crawlability different from regular SEO?",
    a: "They share most of their foundations: crawlable pages, clean HTML, accurate metadata and fast responses. AI crawlability adds a few concerns traditional SEO often ignores - separate user agents for AI training, AI search and user-triggered fetches; bot-protection rules that block AI crawlers while letting Googlebot through; and content that only appears after JavaScript runs, which many AI crawlers do not execute.",
  },
  {
    q: "Which AI crawlers should I allow in robots.txt?",
    a: "It depends on your goals. Each AI company now uses separate agents for model training and for search. OpenAI uses GPTBot (training) and OAI-SearchBot (ChatGPT search); Anthropic uses ClaudeBot (training) and Claude-SearchBot (search); Perplexity uses PerplexityBot (search). If you want to appear in AI search answers, allow the search agents. Whether to allow training crawlers is a business and legal decision. Note that user-triggered fetchers such as ChatGPT-User and Perplexity-User may not follow robots.txt rules.",
  },
  {
    q: "What is structured data and why does it matter for AI?",
    a: "Structured data is JSON-LD markup that describes what a page is about in schema.org vocabulary - Organization, Article, Product and so on. It removes ambiguity about entities, authors and dates. Google states that no special schema is required to appear in its AI features, so treat structured data as a clarity and consistency measure, not a shortcut into AI answers.",
  },
  {
    q: "How does the assessment work?",
    a: "When you enter a URL, AI Crawl Test fetches your site in real time with its own crawler and runs 20+ checks. Nothing is cached. It checks robots.txt rules for AI crawlers, sitemap.xml, llms.txt, structured data, metadata across sampled pages, HTML structure, internal linking, server response time and authority signals, and it detects firewall or bot-protection blocking. It reads the raw HTML and does not execute JavaScript - which is also how many AI crawlers see your pages.",
  },
  {
    q: "What score should I aim for?",
    a: "A grade of A (90+) means your site passes almost every check. B (75–89) is good with room to improve. Below C (60) there are significant technical gaps. The score measures technical readiness only: it does not guarantee that AI assistants will cite or recommend your content.",
  },
  {
    q: "Is the tool free?",
    a: "Yes. You see the score summary and a preview of the checks immediately. Enter your email to unlock all checks and recommendations - still free, no payment or account required.",
  },
  {
    q: "How often should I re-check my site?",
    a: "Re-run the assessment after significant changes to site structure, templates, metadata, robots.txt, CDN or firewall settings, and quarterly as a routine. AI crawler user agents and bot-protection defaults change regularly.",
  },
  {
    q: "What is an MCP server card?",
    a: "An MCP (Model Context Protocol) server card is a JSON file at /.well-known/mcp.json that describes the tools or capabilities a site exposes to AI agents, so agents can discover them automatically - similar to how an OpenAPI document describes a REST API. It is relevant for sites that offer agent-usable functionality, not for most content sites.",
  },
  {
    q: "What is a crawl test?",
    a: "A crawl test is a live check that fetches your website the way an automated crawler does and reports what it can and cannot access. A useful crawl test covers robots.txt directives, sitemap availability, response codes, firewall behaviour, metadata and structured data. AI Crawl Test runs these checks in real time, with no signup.",
  },
  {
    q: "How do I check website crawlability?",
    a: "Enter your domain on the homepage and select 'Get a free assessment'. Within seconds you get a scored report across 20+ signals - AI crawler rules, discovery files, structured data, heading structure, internal linking and authority signals - with a recommendation for each failing check.",
  },
  {
    q: "What does a crawlability checker test?",
    a: "A crawlability checker verifies the layers that decide whether bots can fetch and understand your site: (1) robots.txt - which user agents are allowed or blocked; (2) sitemap.xml - is it present and referenced; (3) access - do firewalls or login walls refuse automated requests; (4) structured data and metadata - are pages described consistently; (5) HTML structure and internal links - can content be parsed and discovered; (6) performance - does the server respond quickly. AI Crawl Test covers all of these, plus AI-specific files such as llms.txt.",
  },
  {
    q: "Is there a free online crawlability checker?",
    a: "Yes. AI Crawl Test is a free website crawlability checker - no account and no payment. Enter any URL to run a live crawl test and get a scored report. Entering your email unlocks every check detail and recommendation, and is also free.",
  },
  {
    q: "What is a crawling test for AI search engines?",
    a: "A crawling test for AI search goes beyond standard SEO crawl tools. It checks whether robots.txt allows AI crawlers such as GPTBot, ClaudeBot and PerplexityBot, whether a firewall blocks automated requests, and whether your pages expose their content and metadata in the raw HTML that AI crawlers read.",
  },
  {
    q: "How is a website crawl checker different from Google Search Console?",
    a: "Google Search Console reports how Googlebot has crawled and indexed your site over time. A live crawl checker like AI Crawl Test tests your site right now and looks at AI-specific factors Search Console does not cover: robots.txt rules for AI crawlers, bot-protection blocking, llms.txt and Markdown versions of pages. Use both - Search Console remains the source of truth for Google indexing.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  name: "AI Crawlability FAQ",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  url: `${SITE_URL}/faq`,
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: {
      "@type": "Answer",
      text: a,
    },
  })),
}

export default function FaqPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />


      <PageHero eyebrow="Help" title={<>Frequently asked questions</>} intro={<>Answers about AI crawlability, AI crawlers and how the AI Crawl Test assessment works.</>} />

      <main className="container pb-24 [&>*]:max-w-3xl">
        <div className="flex flex-col">
          {FAQS.map(({ q, a }, i) => (
            <div
              key={i}
              className="py-6"
              style={{ borderTop: "1px solid #ECEEF1" }}
            >
              <h2
                className="mb-3"
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  color: "#0A0A0A",
                  lineHeight: 1.3,
                }}
              >
                {q}
              </h2>
              <p style={{ color: "#3A3F47", lineHeight: 1.75 }}>{a}</p>
            </div>
          ))}
        </div>

        <div
          className="mt-12 rounded-[10px] p-6 text-center"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #ECEEF1" }}
        >
          <p className="mb-3" style={{ color: "#5A606B", lineHeight: 1.6 }}>
            Still have questions? Read our in-depth{" "}
            <Link href="/blog" style={{ color: "#1A2CF0", textDecoration: "none" }}>blog guides</Link>, see how the{" "}
            <Link href="/ai-crawler-checker" style={{ color: "#1A2CF0", textDecoration: "none" }}>AI crawler checker</Link> works,{" "}
            or <Link href="/contact" style={{ color: "#1A2CF0", textDecoration: "none" }}>contact us</Link>.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[6px] px-5 py-2.5 text-sm font-medium"
            style={{ backgroundColor: "#0A0A0A", color: "#FFFFFF", textDecoration: "none" }}
          >
            Run a free crawl test →
          </Link>
        </div>
      </main>

    </PageShell>
  )
}
