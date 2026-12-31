import { LandingPage, landingMetadata, type LandingContent } from "@/components/LandingPage"

const page: LandingContent = {
  path: "/ai-crawler-checker",
  seoTitle: "AI Crawler Checker for GPTBot, ClaudeBot & More",
  description:
    "Free AI crawler checker. See whether robots.txt and your firewall let GPTBot, ClaudeBot, PerplexityBot and other AI crawlers reach your website, and what to fix.",
  eyebrow: "AI crawler checker",
  name: "AI Crawler Checker",
  h1: <>AI crawler checker: can AI bots reach your website?</>,
  intro: (
    <>
      Check whether robots.txt rules, firewalls and bot protection let AI crawlers such as GPTBot, ClaudeBot and
      PerplexityBot access your content.
    </>
  ),
  updatedAt: "2026-12-14",
  sections: [
    { type: "h2", content: "What AI crawlers are" },
    {
      type: "p",
      content:
        "AI crawlers are automated agents operated by AI companies to fetch web content. They identify themselves with a user-agent string and, for the major operators, publish their IP ranges so site owners can verify them. They are used for three different purposes, and the major companies now use separate agents for each:",
    },
    {
      type: "ul",
      items: [
        "<strong>Model training</strong> - collecting content that may be used to train foundation models (for example GPTBot, ClaudeBot).",
        "<strong>AI search indexing</strong> - building the index that AI search features retrieve from (for example OAI-SearchBot, Claude-SearchBot, PerplexityBot).",
        "<strong>User-triggered fetching</strong> - retrieving a page because a user asked the assistant to (for example ChatGPT-User, Claude-User, Perplexity-User).",
      ],
    },
    { type: "h2", content: "Why crawler access matters" },
    {
      type: "p",
      content:
        "If an AI search agent cannot fetch your pages, the platform cannot use them as sources for its answers - although it may still describe your company using third-party pages. Because the agents are separate, blocking training crawlers does not have to mean blocking AI search. But broad rules such as “block all AI bots” often do both.",
    },
    {
      type: "callout",
      content:
        "<strong>Access is necessary, not sufficient.</strong> Allowing AI crawlers makes your content available to AI systems. It does not mean they will rank, cite or recommend it - that depends on relevance, authority and each platform’s source selection.",
    },
    { type: "h2", content: "Robots.txt and crawler directives" },
    {
      type: "p",
      content:
        "Robots.txt is the standard way to tell crawlers which paths they may fetch. Each AI agent can be addressed by its user-agent token. For example, to allow OpenAI’s search crawler while opting out of training:",
    },
    {
      type: "code",
      language: "text",
      content: `User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /`,
    },
    {
      type: "p",
      content:
        "OpenAI notes that robots.txt changes can take about 24 hours to take effect; Perplexity gives a similar figure. Two caveats matter. User-triggered fetchers may not follow robots.txt: OpenAI says robots.txt rules “may not apply” to ChatGPT-User, and Perplexity says Perplexity-User “generally ignores” them. And Google-Extended is a control token rather than a crawler: it governs use of content for Gemini model training and grounding outside Search, and does not affect Google Search or AI Overviews. The <a href='/blog/robots-txt-ai-crawlers'>robots.txt guide for AI crawlers</a> covers syntax in depth.",
    },
    { type: "h2", content: "GPTBot, ClaudeBot and PerplexityBot" },
    {
      type: "ul",
      items: [
        "<strong>OpenAI</strong> - GPTBot (training), OAI-SearchBot (ChatGPT search results), ChatGPT-User (user actions in ChatGPT and custom GPTs).",
        "<strong>Anthropic</strong> - ClaudeBot (training), Claude-SearchBot (search quality), Claude-User (fetches for Claude users). Anthropic supports the non-standard Crawl-delay directive. The older <code>anthropic-ai</code> token is no longer listed in Anthropic’s documentation.",
        "<strong>Perplexity</strong> - PerplexityBot (search indexing; Perplexity says it is not used to train foundation models) and Perplexity-User (user-requested fetches).",
      ],
    },
    {
      type: "p",
      content:
        "Read <a href='/blog/gptbot-claudebot-perplexitybot'>Understanding GPTBot, ClaudeBot and PerplexityBot</a> for each operator’s documentation and the trade-offs of allowing or blocking.",
    },
    { type: "h2", content: "Server and firewall restrictions" },
    {
      type: "p",
      content:
        "A permissive robots.txt does not help if the firewall answers AI crawlers with a block or a challenge. CDN and security products increasingly offer one-click AI bot blocking, and some enable it by default for new domains. Rate limits and challenges designed for scrapers can also catch legitimate crawlers. Because these rules live in a security console rather than in the website code, marketing teams often don’t know they exist.",
    },
    {
      type: "p",
      content:
        "When AI Crawl Test is refused by your site (for example with a 403, 429 or 503), it reports this as the top finding and, where it can tell from the response headers, names the provider - Cloudflare, Akamai, AWS CloudFront and others.",
    },
    { type: "h2", content: "Sitemap accessibility" },
    {
      type: "p",
      content:
        "An XML sitemap lists the URLs you want discovered and helps crawlers find deep pages quickly. Reference it in robots.txt with a <code>Sitemap:</code> line, keep it current, and make sure it is not itself blocked by the firewall. The checker looks for a sitemap at common locations and in your robots.txt.",
    },
    { type: "h2", content: "Content accessibility" },
    {
      type: "p",
      content:
        "Being allowed to fetch a page is not the same as being able to read it. Many AI crawlers do not execute JavaScript, so content injected client-side may be invisible to them. Content behind logins, cookie walls or interactive elements (tabs, accordions that load on click) may also be missed. Check that the key text of important pages is present in the initial HTML response.",
    },
    { type: "h2", content: "How to test crawler access" },
    {
      type: "ol",
      items: [
        "<strong>Run the <a href='#assess'>free AI crawler check</a></strong> to review robots.txt rules for AI agents, detect firewall blocking and check sitemap and content access in one pass.",
        "<strong>Read your robots.txt</strong> at <code>yourdomain.com/robots.txt</code> and look for groups that name AI agents, and for <code>User-agent: *</code> rules that apply to them.",
        "<strong>Check CDN and firewall settings</strong> for AI bot blocking, bot-fight modes and challenge rules.",
        "<strong>Inspect server logs</strong> for requests from AI user agents and the status codes they received. Verify IPs against the operators’ published lists before trusting a user-agent string.",
      ],
    },
    {
      type: "p",
      content:
        "A full walkthrough is in <a href='/blog/check-if-chatgpt-can-crawl-your-website'>how to check whether ChatGPT can crawl your website</a>. Note that AI Crawl Test uses its own crawler rather than impersonating each AI bot, so rules that target specific user agents should be confirmed in your logs.",
    },
    { type: "h2", content: "Official crawler documentation" },
    {
      type: "ul",
      items: [
        "<a href='https://developers.openai.com/api/docs/bots' rel='nofollow noopener' target='_blank'>OpenAI - Overview of OpenAI crawlers</a>",
        "<a href='https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler' rel='nofollow noopener' target='_blank'>Anthropic - Does Anthropic crawl data from the web?</a>",
        "<a href='https://docs.perplexity.ai/guides/bots' rel='nofollow noopener' target='_blank'>Perplexity - Perplexity crawlers</a>",
        "<a href='https://developers.google.com/crawling/docs/google-extended' rel='nofollow noopener' target='_blank'>Google - Google-Extended</a>",
      ],
    },
  ],
  related: ["gptbot-claudebot-perplexitybot", "check-if-chatgpt-can-crawl-your-website", "robots-txt-ai-crawlers"],
  toolPrompt: "Check whether AI crawlers can reach your website",
  cta: {
    title: "Check AI crawler access to your website",
    text: "robots.txt rules, firewall blocking, sitemap and content access - checked live, for free.",
  },
}

export const metadata = landingMetadata(page)

export default function Page() {
  return <LandingPage page={page} />
}
