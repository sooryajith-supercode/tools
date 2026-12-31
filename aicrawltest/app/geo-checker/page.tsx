import { LandingPage, landingMetadata, type LandingContent } from "@/components/LandingPage"

const page: LandingContent = {
  path: "/geo-checker",
  seoTitle: "GEO Checker - Free GEO Readiness Audit",
  description:
    "Free GEO checker. Assess your website’s technical readiness for generative engine optimization, and see what a website audit can and cannot measure.",
  eyebrow: "GEO checker",
  name: "GEO Checker",
  h1: <>GEO checker: generative engine optimisation readiness</>,
  intro: (
    <>
      Generative engines write answers from sources they can retrieve. This GEO checker assesses whether your
      website gives them accessible, well-structured material - and is clear about what it cannot measure.
    </>
  ),
  updatedAt: "2026-12-14",
  sections: [
    { type: "h2", content: "What GEO means" },
    {
      type: "p",
      content:
        "Generative engine optimisation (GEO) is the practice of improving how content is represented in answers produced by generative AI systems - ChatGPT, Gemini, Perplexity, Claude, Microsoft Copilot and Google’s AI features. The term was popularised by a 2023 research paper from Princeton, Georgia Tech, the Allen Institute for AI and IIT Delhi, which tested how content changes affected visibility in generated answers.",
    },
    {
      type: "p",
      content:
        "In practice, GEO combines technical access, content that is easy to extract and attribute, and the broader authority that makes a source worth citing. <a href='/blog/generative-engine-optimization-guide'>A practical guide to GEO for enterprise websites</a> covers the full approach.",
    },
    { type: "h2", content: "How GEO relates to SEO and AEO" },
    {
      type: "ul",
      items: [
        "<strong>SEO</strong> optimises for visibility in search results. Its technical foundations - crawlability, indexability, clean HTML, metadata, performance - are also prerequisites for GEO.",
        "<strong>AEO</strong> (answer engine optimisation) focuses on being the source of a direct answer. It predates generative AI and overlaps almost completely with GEO in practice.",
        "<strong>GEO</strong> emphasises generative systems specifically: how they retrieve sources, select passages and attribute claims.",
      ],
    },
    {
      type: "p",
      content:
        "For a side-by-side comparison, see <a href='/blog/geo-vs-aeo-vs-ai-seo'>GEO vs AEO vs AI SEO</a>. If you are evaluating answer-engine readiness specifically, the <a href='/aeo-checker'>AEO checker</a> page uses the same assessment with a different lens.",
    },
    { type: "h2", content: "Why website accessibility is relevant to GEO" },
    {
      type: "p",
      content:
        "Generative systems that ground their answers in web content can only use what their crawlers or search partners have retrieved. If robots.txt disallows a platform’s search agent, or a firewall challenges it, your pages are unlikely to be used as sources by that platform - though it may still describe you using third-party pages. Accessibility is therefore the first GEO question, and the one most often answered wrongly without anyone noticing.",
    },
    { type: "h2", content: "Content structure and information extraction" },
    {
      type: "p",
      content:
        "Generative systems typically select passages rather than whole pages. Content structured as clear, self-contained sections under descriptive headings, with facts stated explicitly in text, is easier to extract accurately. Specific, verifiable statements - numbers with sources, named standards, concrete product capabilities - give a system something precise to use, in a way that generic marketing language does not.",
    },
    { type: "h2", content: "Technical readiness for GEO" },
    {
      type: "ul",
      items: [
        "Robots.txt rules that match your intent for each AI agent - search agents and training agents are separate. See <a href='/blog/gptbot-claudebot-perplexitybot'>GPTBot, ClaudeBot and PerplexityBot explained</a>.",
        "Firewall and CDN settings that don’t challenge the agents you have allowed.",
        "Key content present in server-rendered HTML.",
        "Unique titles and descriptions, correct canonicals and accurate structured data.",
        "A sitemap that lists your important pages, and internal links that reach them.",
        "Fast, reliable responses.",
      ],
    },
    { type: "h2", content: "What AI Crawl Test can and cannot measure" },
    {
      type: "p",
      content:
        "It is important to separate <strong>website readiness</strong> from <strong>AI brand visibility</strong>. They are related, but they are measured differently.",
    },
    { type: "h3", content: "What it measures" },
    {
      type: "ul",
      items: [
        "Whether robots.txt allows or blocks known AI crawlers.",
        "Whether your site refuses automated requests, and which firewall or CDN is likely responsible.",
        "Discovery files: sitemap, llms.txt, Markdown versions, Link headers.",
        "Metadata, canonical tags and structured data across sampled pages.",
        "Heading structure, internal linking, server response time.",
        "Authority signals on your site: organisation, authorship, about, contact and trust pages.",
      ],
    },
    { type: "h3", content: "What it does not measure" },
    {
      type: "ul",
      items: [
        "Whether ChatGPT, Gemini, Perplexity or other assistants currently mention or cite your brand.",
        "Prompt-level visibility, share of voice or sentiment in AI answers.",
        "Competitors’ visibility in AI answers.",
        "The quality, accuracy or persuasiveness of your content.",
        "Off-site authority such as press coverage, reviews or backlinks.",
      ],
    },
    {
      type: "callout",
      content:
        "A strong GEO readiness score means your website is not holding you back. Whether generative engines choose to cite you also depends on relevance, authority and platform behaviour that no website audit can control. For the measurement side, see <a href='/blog/measure-brand-visibility-ai-search'>how to measure brand visibility across AI search platforms</a>.",
    },
    { type: "h2", content: "Check your GEO readiness" },
    {
      type: "p",
      content:
        "Run the <a href='#assess'>free assessment</a> to see your score, grade and the checks that need attention. It takes a few seconds and needs no account.",
    },
  ],
  related: ["generative-engine-optimization-guide", "geo-vs-aeo-vs-ai-seo", "optimize-for-chatgpt-gemini-perplexity"],
  toolPrompt: "Check your website’s GEO readiness",
  cta: {
    title: "Check your website’s GEO readiness",
    text: "Free, live checks of the technical foundations generative engines rely on.",
  },
}

export const metadata = landingMetadata(page)

export default function Page() {
  return <LandingPage page={page} />
}
