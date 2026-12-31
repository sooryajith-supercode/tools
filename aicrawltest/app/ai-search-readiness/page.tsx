import { LandingPage, landingMetadata, type LandingContent } from "@/components/LandingPage"

const page: LandingContent = {
  path: "/ai-search-readiness",
  seoTitle: "AI Search Readiness Assessment for Enterprises",
  description:
    "What AI search readiness means for enterprise websites, the five areas that decide it - access, structure, schema, authority, performance - and how to assess it.",
  eyebrow: "AI search readiness",
  name: "AI Search Readiness for Enterprise Websites",
  h1: <>AI search readiness for enterprise websites</>,
  intro: (
    <>
      A practical framework for marketing leaders: what it takes for a large website to be accessible and
      understandable to AI-driven discovery, and how to assess where yours stands today.
    </>
  ),
  updatedAt: "2026-12-14",
  sections: [
    { type: "h2", content: "What AI search readiness means" },
    {
      type: "p",
      content:
        "AI search readiness is the degree to which your website’s technical and content foundations allow AI-driven search systems to retrieve, interpret and attribute your information. It covers the conditions you control. It is not the same as AI visibility - how often assistants actually mention or cite you - which also depends on your market position, third-party coverage and each platform’s own source selection.",
    },
    {
      type: "p",
      content:
        "A useful way to frame it for leadership: readiness is a prerequisite, visibility is an outcome. You cannot guarantee the outcome, but you can make sure your own website is not the reason it fails. The difference is explained further in <a href='/blog/what-is-ai-search-visibility'>what is AI search visibility</a>.",
    },
    { type: "h2", content: "Why it matters for enterprise websites" },
    {
      type: "p",
      content:
        "B2B buyers increasingly use AI assistants to frame problems, build vendor longlists and compare options before they visit a vendor’s site. If your site cannot be accessed or interpreted, those early answers are shaped by analyst pages, review sites, marketplaces and competitors instead of your own positioning. <a href='/blog/ai-search-b2b-buyer-research'>How AI search is changing B2B buyer research</a> looks at what this means for the funnel.",
    },
    {
      type: "p",
      content:
        "Enterprise sites are also more exposed to readiness problems than small ones. They tend to have multiple CMSs and regional properties, strict security tooling, heavy JavaScript frameworks and many teams publishing to shared templates. A single default in a bot-protection product or a template-level metadata bug can affect thousands of pages at once.",
    },
    { type: "h2", content: "The five areas of AI search readiness" },
    { type: "h3", content: "1. Technical accessibility" },
    {
      type: "p",
      content:
        "Can AI crawlers fetch your pages at all? This depends on robots.txt rules for each AI agent, on firewall and CDN bot-management settings, on login walls and on reliable server responses. It is the most common cause of serious problems and the easiest to overlook, because the site works perfectly for human visitors. The <a href='/ai-crawler-checker'>AI crawler checker</a> covers this layer in detail.",
    },
    { type: "h3", content: "2. Content clarity and structure" },
    {
      type: "p",
      content:
        "AI systems extract passages, not whole pages. Content is easier to use when each section answers one question, headings describe what follows, key facts (what you do, for whom, where, with what credentials) are stated plainly in text rather than implied by images, and important information is present in the server-rendered HTML.",
    },
    { type: "h3", content: "3. Structured data" },
    {
      type: "p",
      content:
        "JSON-LD markup using schema.org vocabulary states facts about entities explicitly: your organisation, its logo and profiles, articles and their authors, products and their attributes. Google has said no special schema is required for its AI features, so structured data is not a shortcut - but it removes ambiguity and keeps facts consistent across properties. See <a href='/blog/json-ld-structured-data'>JSON-LD and structured data</a>.",
    },
    { type: "h3", content: "4. Authority and trust signals" },
    {
      type: "p",
      content:
        "Systems that select sources favour content whose origin is clear. Practical signals on your own site include a substantive about page, named authors with relevant expertise, contact details, consistent organisation information and up-to-date content. Off-site signals - independent coverage, analyst mentions, customer reviews - matter too but are outside the scope of a website assessment.",
    },
    { type: "h3", content: "5. Website performance" },
    {
      type: "p",
      content:
        "Crawlers work with time budgets. Slow server responses, uncompressed responses and timeouts reduce how much of a site gets fetched and how fresh the copy is. Fast, reliable responses for HTML documents matter more here than visual performance metrics.",
    },
    { type: "h2", content: "How to assess readiness" },
    {
      type: "ol",
      items: [
        "<strong>Run an automated baseline.</strong> The <a href='#assess'>free AI Crawl Test assessment</a> checks access, discovery, metadata, structure, performance and authority signals in one pass and scores them.",
        "<strong>Confirm access in your logs.</strong> Check CDN or server logs for requests from the AI agents you care about and the status codes they receive. <a href='/blog/check-if-chatgpt-can-crawl-your-website'>How to check whether ChatGPT can crawl your website</a> gives the steps.",
        "<strong>Review your priority templates.</strong> Product, solution, industry and article templates usually account for most commercially important pages. Check that their headings, metadata and structured data are correct at template level.",
        "<strong>Audit content clarity.</strong> For each priority page, ask whether the core facts could be quoted accurately from the text alone.",
        "<strong>Assign owners.</strong> Access belongs to IT and security, templates to engineering, content to marketing. Readiness improves fastest when each finding goes to the team that can fix it.",
      ],
    },
    {
      type: "callout",
      content:
        "<strong>Set expectations internally:</strong> improving readiness removes barriers; it does not guarantee inclusion in AI-generated answers. Track readiness as an operational metric, and track AI visibility separately with the methods described in <a href='/blog/measure-brand-visibility-ai-search'>measuring brand visibility across AI search</a>.",
    },
  ],
  related: ["ai-search-b2b-buyer-research", "ai-search-vs-traditional-seo", "technical-seo-ai-search-accessibility"],
  toolPrompt: "Assess your website’s AI search readiness",
  cta: {
    title: "Assess your website’s AI search readiness",
    text: "Get a score across access, structure, metadata, performance and authority - free, in seconds.",
  },
}

export const metadata = landingMetadata(page)

export default function Page() {
  return <LandingPage page={page} />
}
