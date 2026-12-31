import { LandingPage, landingMetadata, type LandingContent } from "@/components/LandingPage"

const page: LandingContent = {
  path: "/ai-website-audit",
  seoTitle: "AI Website Audit Tool - Free AI SEO Audit",
  description:
    "Free AI website audit. Check AI crawler access, metadata, structured data, headings, internal links, performance and authority - and learn to read the results.",
  eyebrow: "AI website audit",
  name: "AI Website Audit Tool",
  h1: <>AI website audit: what it covers and how to read it</>,
  intro: (
    <>
      An AI website audit examines how well your site supports discovery by AI crawlers and AI search systems.
      Here is what the AI Crawl Test audit checks, and how to turn the results into a plan.
    </>
  ),
  updatedAt: "2026-12-14",
  sections: [
    { type: "h2", content: "What an AI website audit involves" },
    {
      type: "p",
      content:
        "A traditional SEO audit asks whether search engines can crawl, index and rank your pages. An AI website audit - sometimes called an AI SEO audit - asks a related set of questions: can the crawlers used by AI platforms reach your content, is that content present and parsable in the raw HTML, and does your site describe itself clearly enough for an AI system to identify and attribute it?",
    },
    {
      type: "p",
      content:
        "Much of the checklist is shared with technical SEO. The differences lie in the details: separate AI user agents in robots.txt, bot-protection settings that treat AI crawlers differently from Googlebot, JavaScript-dependent content, and AI-specific files such as llms.txt. <a href='/blog/ai-search-vs-traditional-seo'>AI search vs traditional SEO</a> covers where the disciplines diverge.",
    },
    { type: "h2", content: "Assessment categories" },
    {
      type: "p",
      content:
        "The AI Crawl Test audit runs 20+ live checks in seven categories. Technical categories decide whether content can be fetched and parsed; content-related categories decide how clearly it can be interpreted.",
    },
    { type: "h3", content: "AI crawler accessibility" },
    {
      type: "p",
      content:
        "The audit reads robots.txt and reports whether AI crawlers such as GPTBot, ClaudeBot and PerplexityBot are explicitly addressed or broadly disallowed. It also detects when your site refuses automated requests outright - typically a 403, 429 or 503 from a firewall or CDN - and names the provider where it can, such as Cloudflare. It checks for login walls on key pages. Details: <a href='/ai-crawler-checker'>AI crawler checker</a>.",
    },
    { type: "h3", content: "Discovery files" },
    {
      type: "p",
      content:
        "XML sitemap (including any declared in robots.txt), llms.txt, Markdown versions of pages and HTTP Link headers that point agents to key resources. A sitemap matters for every crawler; llms.txt and Markdown versions are optional, emerging conventions - Google has said Google Search does not use them. See <a href='/blog/what-is-llms-txt'>llms.txt explained</a>.",
    },
    { type: "h3", content: "Metadata and structured data" },
    {
      type: "p",
      content:
        "The audit samples pages across your site and checks each for a meta title, a meta description and JSON-LD structured data. On the homepage it also checks Open Graph tags and the canonical URL. Template-level gaps show up as the same failure across many pages, and are usually fixed once in code.",
    },
    { type: "h3", content: "Internal linking and heading structure" },
    {
      type: "p",
      content:
        "Clean HTML structure - a single H1 and a logical H2/H3 hierarchy - helps systems segment a page into topics. Internal links let crawlers discover deeper content and indicate how pages relate. The audit checks both on your homepage.",
    },
    { type: "h3", content: "Performance" },
    {
      type: "p",
      content:
        "Server response time and compression for your HTML. Slow or unreliable responses limit how much of a site crawlers fetch and how often.",
    },
    { type: "h3", content: "Authority and expertise signals" },
    {
      type: "p",
      content:
        "Organization schema with logo and social profiles; an about page; author information and Person markup; HTTPS, a privacy policy and contact details. These help AI systems establish who is behind the content. Off-site reputation - press, reviews, analyst coverage - is not part of a website audit.",
    },
    { type: "h3", content: "Content and freshness" },
    {
      type: "p",
      content:
        "Whether your site has a resource or knowledge section, documentation, and signals that content is maintained, such as publication and modification dates.",
    },
    { type: "h2", content: "How to interpret audit results" },
    {
      type: "p",
      content:
        "Each check returns pass, warning or fail, with a short explanation. Some checks are informational (for example API or OAuth discovery, which only matters if you offer agent-facing services). If your site blocks the audit’s crawler, checks that could not run are marked as skipped and excluded from the score - the access problem itself becomes the headline finding.",
    },
    {
      type: "ul",
      items: [
        "<strong>Read access findings first.</strong> A blocked crawler makes every other result less meaningful.",
        "<strong>Look for template patterns.</strong> “Missing on: /products/a, /products/b” usually means one template is the cause.",
        "<strong>Separate required from optional.</strong> Crawler access, metadata and structure are foundational; llms.txt, Markdown versions and Link headers are low-cost additions with uncertain benefit.",
        "<strong>Treat the score as a baseline.</strong> Track it over time and after releases, not as a one-off grade.",
      ],
    },
    {
      type: "callout",
      content:
        "<strong>Scope:</strong> the audit evaluates your website’s readiness. It does not monitor AI assistants, track prompts or citations, or measure share of voice. A high score improves the conditions for AI discovery; it does not guarantee inclusion in AI-generated answers.",
    },
    { type: "h2", content: "Run the audit" },
    {
      type: "p",
      content:
        "The <a href='#assess'>AI website audit is free</a>: enter your domain, see your score instantly and unlock the full list of checks and recommendations with your email. For the wider technical context, read <a href='/blog/technical-seo-ai-search-accessibility'>technical SEO factors that affect AI search accessibility</a>.",
    },
  ],
  related: ["technical-seo-ai-search-accessibility", "ai-crawlability-guide-2025", "json-ld-structured-data"],
  toolPrompt: "Run a free AI website audit",
  cta: {
    title: "Run a free AI website audit",
    text: "20+ live checks with a recommendation for every issue found.",
  },
}

export const metadata = landingMetadata(page)

export default function Page() {
  return <LandingPage page={page} />
}
