import { LandingPage, landingMetadata, type LandingContent } from "@/components/LandingPage"

const page: LandingContent = {
  path: "/ai-visibility-checker",
  seoTitle: "Free AI Visibility Checker for Websites",
  description:
    "Free AI visibility checker for enterprise websites. Test whether AI crawlers can reach your site and whether your pages are clear to AI systems - 20+ live checks.",
  eyebrow: "AI visibility checker",
  name: "AI Visibility Checker",
  h1: <>AI visibility checker for enterprise websites</>,
  intro: (
    <>
      Find out whether AI crawlers can reach your website, and whether your pages give AI systems clear, structured,
      attributable content to work with. Free, live and without an account.
    </>
  ),
  updatedAt: "2026-12-14",
  sections: [
    { type: "h2", content: "What an AI visibility checker evaluates" },
    {
      type: "p",
      content:
        "When someone asks ChatGPT, Perplexity, Claude or Google’s AI Mode about a product category, the answer is assembled from sources the system could retrieve and interpret. An AI visibility checker looks at the part of that process you control: whether your website can be fetched by AI crawlers, and whether the content it returns is easy to parse, identify and attribute.",
    },
    {
      type: "p",
      content:
        "AI Crawl Test is a <strong>readiness</strong> checker. It examines your website’s technical foundations for AI discovery. It does not query AI assistants or report how often they currently mention your brand - that is a separate measurement problem, covered in <a href='/blog/measure-brand-visibility-ai-search'>how to measure brand visibility across AI search platforms</a>.",
    },
    { type: "h2", content: "Why website accessibility comes first" },
    {
      type: "p",
      content:
        "Every AI search system has to retrieve a page before it can use it. If a firewall answers AI crawlers with a challenge page, if robots.txt disallows the agents that power AI search, or if the important text only appears after JavaScript runs, the system works from whatever else it can find - often third-party descriptions of your company, outdated pages or a competitor’s content.",
    },
    {
      type: "p",
      content:
        "On enterprise websites these blocks are rarely deliberate. They usually come from a security team enabling a CDN’s bot-protection defaults, a robots.txt rule copied from another property, or a template change that moved product details into a client-side component. That is why a periodic external check is useful even when nobody has knowingly changed anything.",
    },
    { type: "h2", content: "How AI crawlers interact with your content" },
    {
      type: "p",
      content:
        "Most AI companies now run several distinct agents. OpenAI, for example, documents <code>GPTBot</code> for model training, <code>OAI-SearchBot</code> for ChatGPT search and <code>ChatGPT-User</code> for fetches a user triggers in a conversation. Anthropic and Perplexity follow a similar pattern. Each agent can be allowed or blocked separately in robots.txt, which means a site can unintentionally opt out of AI search while trying to opt out of training. The <a href='/blog/gptbot-claudebot-perplexitybot'>guide to GPTBot, ClaudeBot and PerplexityBot</a> explains each agent.",
    },
    {
      type: "p",
      content:
        "Once a page is fetched, the system extracts text, headings, metadata and structured data from the HTML. Clear headings, self-contained paragraphs, accurate titles and descriptions, and consistent organisation details all reduce ambiguity about what the page says and who published it.",
    },
    { type: "h2", content: "What the assessment measures" },
    { type: "p", content: "The checker runs more than 20 live checks against your domain, grouped into seven areas:" },
    {
      type: "ul",
      items: [
        "<strong>Discovery</strong> - robots.txt rules for AI crawlers such as GPTBot, ClaudeBot and PerplexityBot, XML sitemap, llms.txt, Markdown versions of pages and HTTP Link headers.",
        "<strong>Access</strong> - whether your site refuses automated requests (with detection of common firewall and CDN providers such as Cloudflare), login walls, and public API or auth discovery.",
        "<strong>Content</strong> - JSON-LD structured data on the homepage, resource and knowledge sections, and freshness signals.",
        "<strong>Structure</strong> - HTML heading hierarchy and internal linking.",
        "<strong>Metadata</strong> - meta titles, meta descriptions, Open Graph tags, canonical URLs and structured data across a sample of pages.",
        "<strong>Performance</strong> - server response time and compression.",
        "<strong>Authority</strong> - Organization schema, about and contact pages, author signals, HTTPS and privacy information.",
      ],
    },
    {
      type: "p",
      content:
        "The checker fetches your pages with its own crawler and reads the raw HTML without executing JavaScript - a useful approximation of how many AI crawlers see a page. It does not impersonate each AI bot, so where a firewall treats specific user agents differently, confirm the behaviour in your server or CDN logs.",
    },
    { type: "h2", content: "What the score represents" },
    {
      type: "p",
      content:
        "Each check is weighted by its impact on AI discovery. Passing checks earn their full weight, warnings earn half, and checks that could not run are left out rather than counted against you. The result is a score out of 100 and a grade: A (90+), B (75–89), C (60–74), D (40–59) or F (below 40).",
    },
    {
      type: "callout",
      content:
        "<strong>What the score is not:</strong> a prediction of whether ChatGPT or any other assistant will cite your brand. Platforms decide which sources to use based on relevance, authority and their own retrieval systems, most of which are not public. A strong score means you have removed the technical obstacles under your control.",
    },
    { type: "h2", content: "How to run a free assessment" },
    {
      type: "ol",
      items: [
        "Go to the <a href='#assess'>assessment form</a> and enter your domain, for example <code>yourcompany.com</code>.",
        "Wait a few seconds while the checks run live against your site. Nothing is cached.",
        "Review your score, grade and the preview of results.",
        "Enter your work email to unlock every check and its recommendation - still free.",
      ],
    },
    { type: "h2", content: "What to do after identifying issues" },
    {
      type: "p",
      content:
        "Prioritise by impact and ownership. Access problems - a blocked crawler or a firewall challenge - outweigh everything else, because nothing downstream matters if the page cannot be fetched. These usually sit with IT or security, so share the specific finding rather than the overall score.",
    },
    {
      type: "ul",
      items: [
        "<strong>Access and robots.txt</strong> - decide which AI agents you want to allow, then align robots.txt and firewall rules. See <a href='/blog/robots-txt-ai-crawlers'>robots.txt for AI crawlers</a>.",
        "<strong>Metadata and structured data</strong> - fix missing or duplicate titles and descriptions at template level, and make Organization details consistent. See <a href='/blog/json-ld-structured-data'>JSON-LD and structured data</a>.",
        "<strong>Structure and rendering</strong> - make sure key facts appear in the server-rendered HTML. See <a href='/blog/technical-seo-ai-search-accessibility'>technical SEO factors that affect AI search accessibility</a>.",
      ],
    },
    {
      type: "p",
      content:
        "Re-run the assessment after each change, and after any CDN, firewall or CMS update. For a broader view of readiness beyond technical checks, see <a href='/ai-search-readiness'>AI search readiness for enterprise websites</a>.",
    },
  ],
  related: ["what-is-ai-search-visibility", "check-if-chatgpt-can-crawl-your-website", "measure-brand-visibility-ai-search"],
  toolPrompt: "Check your website’s AI visibility readiness",
  cta: {
    title: "Check your website’s AI visibility readiness",
    text: "20+ live checks, a score out of 100 and a fix for every failing check - free.",
  },
}

export const metadata = landingMetadata(page)

export default function Page() {
  return <LandingPage page={page} />
}
