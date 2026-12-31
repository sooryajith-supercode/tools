import { LandingPage, landingMetadata, type LandingContent } from "@/components/LandingPage"

const page: LandingContent = {
  path: "/aeo-checker",
  seoTitle: "AEO Checker - Free Answer Engine Readiness Test",
  description:
    "Free AEO checker. Test the technical foundations of answer engine optimization - crawler access, page structure, metadata and structured data - and see what to fix.",
  eyebrow: "AEO checker",
  name: "AEO Checker",
  h1: <>AEO checker: test your answer engine readiness</>,
  intro: (
    <>
      Answer engines can only quote what they can retrieve and parse. This AEO checker tests the technical
      foundations that make your content usable in direct answers.
    </>
  ),
  updatedAt: "2026-12-14",
  sections: [
    { type: "h2", content: "What answer engine optimisation means" },
    {
      type: "p",
      content:
        "Answer engine optimisation (AEO) is the practice of making content easy for systems that return direct answers - AI assistants, AI search modes, voice assistants and search features such as featured snippets - to find, extract and attribute. Where classic SEO is measured in rankings and clicks, AEO is concerned with whether your information is the information used in the answer.",
    },
    {
      type: "p",
      content:
        "AEO overlaps heavily with generative engine optimisation (GEO) and with SEO itself. <a href='/blog/geo-vs-aeo-vs-ai-seo'>GEO vs AEO vs AI SEO</a> sets out where the terms differ and where they don’t.",
    },
    { type: "h2", content: "How answer engines retrieve and present information" },
    {
      type: "p",
      content:
        "Most AI answer systems use some form of retrieval: they run one or more searches against an index - their own or a partner’s - fetch candidate pages, select the passages most relevant to the question and generate an answer from them, often with links to sources. Google’s AI Overviews and AI Mode draw on Google’s search index; ChatGPT search uses OpenAI’s own crawler (OAI-SearchBot) alongside search partners; Perplexity runs its own crawler (PerplexityBot).",
    },
    {
      type: "p",
      content:
        "Two practical consequences follow. First, a page has to be in the relevant index and fetchable to be a candidate at all. Second, the unit of use is the passage, not the page: a well-structured section that answers one question clearly is easier to select than the same information spread across a long, loosely organised page.",
    },
    { type: "h2", content: "How website structure affects answer extraction" },
    {
      type: "ul",
      items: [
        "<strong>Descriptive headings</strong> tell a system what each section is about. A heading such as “Pricing for enterprise plans” is more useful than “Flexible options”.",
        "<strong>Self-contained passages</strong> state the subject explicitly. “Our platform supports SSO” is ambiguous out of context; “Acme Analytics supports SAML-based SSO” is not.",
        "<strong>Lists and tables</strong> make specifications, steps and comparisons easy to extract accurately.",
        "<strong>One canonical page per topic</strong> avoids several near-duplicate pages competing to answer the same question.",
        "<strong>Server-rendered text</strong> ensures the content exists in the HTML that crawlers fetch, rather than appearing only after scripts run.",
      ],
    },
    { type: "h2", content: "Why accessible, clearly structured content matters" },
    {
      type: "p",
      content:
        "Answer engines also have to decide which source to trust and how to describe it. Clear authorship, a consistent organisation name, accurate titles and descriptions, and structured data that matches the visible content all make attribution easier. They do not override relevance or authority, but they remove reasons for a system to misread or skip your page.",
    },
    { type: "h2", content: "Technical foundations of AEO" },
    {
      type: "ol",
      items: [
        "<strong>Crawler access</strong> - robots.txt allows the search agents of the platforms you care about, and firewalls don’t challenge them.",
        "<strong>Indexability</strong> - pages return 200, aren’t marked <code>noindex</code>, and have correct canonical tags.",
        "<strong>Snippet eligibility</strong> - for Google, a page must be indexed and eligible to show a snippet to appear in AI features; <code>nosnippet</code> and restrictive <code>max-snippet</code> values limit this.",
        "<strong>Parsable HTML</strong> - a logical heading hierarchy and content present without JavaScript.",
        "<strong>Metadata and structured data</strong> - unique titles and descriptions; JSON-LD that accurately describes the page and organisation.",
        "<strong>Performance</strong> - fast, reliable server responses.",
      ],
    },
    { type: "h2", content: "How AI Crawl Test evaluates AEO readiness" },
    {
      type: "p",
      content:
        "The <a href='#assess'>free assessment</a> runs 20+ live checks covering these foundations: robots.txt rules for AI crawlers, firewall blocking, sitemap and discovery files, heading structure, internal linking, meta titles and descriptions, Open Graph and canonical tags, JSON-LD across sampled pages, server response time and authority signals. Each failing check comes with a recommendation.",
    },
    {
      type: "p",
      content:
        "It does not assess the quality or relevance of your writing, measure your share of AI answers or check how specific assistants currently describe you. Use it to fix the foundations, then apply the content practices in <a href='/blog/get-cited-in-ai-answers'>how to get your brand cited in AI-generated answers</a>.",
    },
    {
      type: "callout",
      content:
        "<strong>No guarantees:</strong> passing every AEO readiness check does not ensure that any answer engine will quote your content. It ensures your site is not what stands in the way.",
    },
  ],
  related: ["geo-vs-aeo-vs-ai-seo", "optimize-for-ai-search", "get-cited-in-ai-answers"],
  toolPrompt: "Test your website’s AEO readiness",
  cta: {
    title: "Run the free AEO readiness check",
    text: "See which technical foundations are in place and which need work - with a fix for each.",
  },
}

export const metadata = landingMetadata(page)

export default function Page() {
  return <LandingPage page={page} />
}
