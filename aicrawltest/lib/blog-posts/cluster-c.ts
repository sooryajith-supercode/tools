import type { BlogPost } from "@/lib/blog"

/* Cluster C - Technical AI readiness */

const EXT = "rel='noopener' target='_blank'"

export const CLUSTER_C: BlogPost[] = [
  {
    slug: "check-if-chatgpt-can-crawl-your-website",
    title: "How to Check Whether ChatGPT Can Crawl Your Website",
    seoTitle: "How to Check if ChatGPT Can Crawl Your Website",
    description:
      "A step-by-step diagnostic: check robots.txt for OpenAI’s agents, test firewall behaviour, confirm requests in server logs, verify IPs and make sure your content is readable without JavaScript.",
    publishedAt: "2026-12-14",
    author: "Supercode",
    category: "Technical",
    tags: ["how to check if ChatGPT can crawl a website", "GPTBot checker", "OAI-SearchBot", "AI crawler checker"],
    readingTimeMinutes: 8,
    related: ["gptbot-claudebot-perplexitybot", "robots-txt-ai-crawlers", "technical-seo-ai-search-accessibility"],
    sections: [
      {
        type: "p",
        content:
          "“Can ChatGPT see our website?” usually means one of three things: can it find us in ChatGPT search, can it read a page when a user shares a link, or is our content used for training. Each is handled by a different OpenAI agent, so the first step is knowing which one you are checking.",
      },
      { type: "h2", content: "Know the three OpenAI agents" },
      {
        type: "ul",
        items: [
          "<strong>OAI-SearchBot</strong> - crawls for ChatGPT search. If it is blocked, OpenAI says your site will not be shown in ChatGPT search answers (though it may still appear as a navigational link).",
          "<strong>ChatGPT-User</strong> - fetches pages when a user’s request in ChatGPT or a custom GPT requires it. OpenAI says it is not used for automatic crawling and that robots.txt rules “may not apply”.",
          "<strong>GPTBot</strong> - collects content that may be used to train OpenAI’s models. Blocking it does not affect ChatGPT search.",
        ],
      },
      { type: "h2", content: "Step 1: Read your robots.txt" },
      {
        type: "p",
        content:
          "Open <code>https://yourdomain.com/robots.txt</code> and look for groups that name the agents above. Also check the <code>User-agent: *</code> group: if there is no specific group for an agent, the wildcard rules apply to it.",
      },
      {
        type: "code",
        language: "text",
        content: `# Blocks ChatGPT search - probably unintended
User-agent: OAI-SearchBot
Disallow: /

# Opt out of training, stay in ChatGPT search
User-agent: GPTBot
Disallow: /

User-agent: OAI-SearchBot
Allow: /`,
      },
      {
        type: "p",
        content:
          "Check every hostname separately - <code>www</code>, regional subdomains and documentation sites each have their own robots.txt. Syntax details are in <a href='/blog/robots-txt-ai-crawlers'>robots.txt for AI crawlers</a>.",
      },
      { type: "h2", content: "Step 2: Check firewall and CDN settings" },
      {
        type: "p",
        content:
          "A permissive robots.txt is irrelevant if the firewall returns a 403 or a challenge page. Review:",
      },
      {
        type: "ul",
        items: [
          "AI bot blocking toggles in your CDN or security product (several providers now offer one-click blocking, and some apply it by default to new domains).",
          "Bot-fight or “super bot fight” modes and managed challenge rules.",
          "Rate limits that might catch crawlers on large sites.",
          "IP allowlists - if you use them, add OpenAI’s published ranges for each agent.",
        ],
      },
      { type: "h2", content: "Step 3: Run an external check" },
      {
        type: "p",
        content:
          "The <a href='/ai-crawler-checker'>AI crawler checker</a> reads your robots.txt rules for AI agents and detects when your site refuses automated requests, naming the firewall or CDN where possible. It also checks sitemap availability and whether your pages expose content and metadata in raw HTML. It uses its own crawler, so it shows how your site treats automated traffic in general; per-agent rules should be confirmed in logs.",
      },
      { type: "h2", content: "Step 4: Confirm in server or CDN logs" },
      {
        type: "p",
        content:
          "Logs are the ground truth. Filter requests by user agent for <code>OAI-SearchBot</code>, <code>ChatGPT-User</code> and <code>GPTBot</code> and look at:",
      },
      {
        type: "ul",
        items: [
          "<strong>Whether they appear at all.</strong> No requests over several weeks may indicate a block upstream of your origin - check CDN logs too.",
          "<strong>Status codes.</strong> 200 is good; 403, 429 and 503 indicate blocking or throttling; repeated 301 chains waste crawl budget.",
          "<strong>Which URLs</strong> they request, and whether important sections are reached.",
        ],
      },
      { type: "h2", content: "Step 5: Verify the requests are genuine" },
      {
        type: "p",
        content:
          "Anyone can send a request claiming to be GPTBot. OpenAI publishes the IP ranges for each agent as JSON files linked from its crawler documentation. Match log entries against those ranges before drawing conclusions - and before writing firewall rules based on user-agent strings alone.",
      },
      { type: "h2", content: "Step 6: Check what the crawler can read" },
      {
        type: "p",
        content:
          "Access is only half the question. Many AI crawlers do not execute JavaScript, so fetch a key page without a browser - for example with <code>curl</code> - and check that the main text, headings and links are in the response. If they only appear after scripts run, the crawler may receive an almost empty page. <a href='/blog/technical-seo-ai-search-accessibility'>Technical SEO factors that affect AI search accessibility</a> covers rendering in more depth.",
      },
      {
        type: "code",
        language: "bash",
        content: `curl -s -A "Mozilla/5.0 (compatible; OAI-SearchBot/1.0)" https://yourdomain.com/key-page | grep -i "<h1"`,
      },
      {
        type: "p",
        content:
          "Sending a crawler-like user agent from your own machine shows how user-agent rules treat that string, but not how IP-based rules treat OpenAI’s real infrastructure - that is why the log check matters.",
      },
      { type: "h2", content: "What a successful result means" },
      {
        type: "callout",
        content:
          "If OAI-SearchBot can fetch your pages and read their content, your site is eligible to be used in ChatGPT search. Whether ChatGPT actually cites you depends on relevance, authority and its own source selection. Start with the <a href='/#assess'>free assessment</a>, then measure visibility separately.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://developers.openai.com/api/docs/bots' ${EXT}>OpenAI - Overview of OpenAI crawlers</a>`,
          `<a href='https://www.rfc-editor.org/rfc/rfc9309' ${EXT}>RFC 9309 - Robots Exclusion Protocol</a>`,
        ],
      },
    ],
  },

  {
    slug: "gptbot-claudebot-perplexitybot",
    title: "Understanding GPTBot, ClaudeBot and PerplexityBot",
    seoTitle: "GPTBot, ClaudeBot and PerplexityBot Explained",
    description:
      "Who operates each major AI crawler, what each is used for - training, search or user-triggered fetching - how they treat robots.txt, and how to decide which to allow.",
    publishedAt: "2026-12-14",
    author: "Supercode",
    category: "Technical",
    tags: ["GPTBot", "ClaudeBot", "PerplexityBot", "AI crawlers", "OAI-SearchBot", "Claude-SearchBot"],
    readingTimeMinutes: 8,
    related: ["check-if-chatgpt-can-crawl-your-website", "robots-txt-ai-crawlers", "optimize-for-chatgpt-gemini-perplexity"],
    sections: [
      {
        type: "p",
        content:
          "GPTBot, ClaudeBot and PerplexityBot are the AI crawler names most people know. But each belongs to a family of agents with different purposes, and the purpose - not the company - is what should drive your robots.txt and firewall decisions. This guide summarises what each operator documents. Crawler policies change, so check the linked official pages before acting.",
      },
      { type: "h2", content: "Three purposes, separate agents" },
      {
        type: "ul",
        items: [
          "<strong>Training</strong> - collecting content that may be used to train foundation models.",
          "<strong>Search</strong> - building the index that the platform’s AI search retrieves from.",
          "<strong>User-triggered</strong> - fetching a specific page because a user asked the assistant to.",
        ],
      },
      {
        type: "p",
        content:
          "Blocking training does not have to mean blocking search. Most visibility problems come from rules that block both by accident.",
      },
      { type: "h2", content: "OpenAI" },
      {
        type: "ul",
        items: [
          "<strong>GPTBot</strong> - training. Disallowing it indicates your content should not be used to train OpenAI’s foundation models.",
          "<strong>OAI-SearchBot</strong> - ChatGPT search. Sites that opt out are not shown in ChatGPT search answers, though they can still appear as navigational links.",
          "<strong>ChatGPT-User</strong> - user-initiated actions in ChatGPT and custom GPTs. Not used for automatic crawling or to decide search inclusion; OpenAI says robots.txt rules may not apply.",
          "<strong>OAI-AdsBot</strong> - visits only pages submitted as ChatGPT ads, to validate them.",
        ],
      },
      {
        type: "p",
        content:
          "OpenAI publishes IP ranges for each agent and says robots.txt changes take about 24 hours to take effect.",
      },
      { type: "h2", content: "Anthropic" },
      {
        type: "ul",
        items: [
          "<strong>ClaudeBot</strong> - collects web content that could contribute to model training. Blocking it signals that your content should be excluded from training data.",
          "<strong>Claude-SearchBot</strong> - improves search result quality for Claude users. Anthropic says blocking it may reduce your visibility and accuracy in user search results.",
          "<strong>Claude-User</strong> - fetches pages when Claude users ask questions. Anthropic says disabling it may reduce visibility for user-directed web search.",
        ],
      },
      {
        type: "p",
        content:
          "Anthropic says its bots honour robots.txt and supports the non-standard <code>Crawl-delay</code> directive. It notes that blocking by IP address may not work reliably. The older <code>anthropic-ai</code> and <code>Claude-Web</code> tokens are no longer listed in its documentation; rules naming only those tokens may not have the effect you intend.",
      },
      { type: "h2", content: "Perplexity" },
      {
        type: "ul",
        items: [
          "<strong>PerplexityBot</strong> - surfaces and links websites in Perplexity’s search results. Perplexity says it is not used to crawl content for training foundation models.",
          "<strong>Perplexity-User</strong> - supports user actions; when a user requests a page, this fetcher generally ignores robots.txt rules.",
        ],
      },
      {
        type: "p",
        content: "Perplexity publishes IP ranges and says changes may take up to 24 hours to apply.",
      },
      { type: "h2", content: "Google and Microsoft" },
      {
        type: "p",
        content:
          "Google does not run a separate AI crawler. Its AI features in Search use the index built by Googlebot. <code>Google-Extended</code> is a robots.txt token that controls use of crawled content for Gemini model training and for grounding outside Search; Google states it does not affect inclusion or ranking in Google Search. Microsoft Copilot’s web answers are grounded in Bing’s index, built by Bingbot.",
      },
      { type: "h2", content: "How to decide what to allow" },
      {
        type: "ol",
        items: [
          "<strong>Do you want to appear in AI search answers?</strong> Allow the search agents: OAI-SearchBot, Claude-SearchBot, PerplexityBot (and keep Googlebot and Bingbot allowed).",
          "<strong>Do you accept use for model training?</strong> This is a legal and commercial decision. Allow or disallow GPTBot, ClaudeBot and Google-Extended accordingly.",
          "<strong>How will you handle user-triggered agents?</strong> They act on behalf of a person who asked about your page. Blocking them at the firewall prevents assistants from reading pages users share.",
          "<strong>Align the firewall with robots.txt.</strong> Allowed agents should not be challenged. Verify by IP, not user-agent string alone.",
        ],
      },
      {
        type: "callout",
        content:
          "Allowing an agent makes your content available; it doesn’t guarantee you will be cited. Check what your current configuration actually does with the <a href='/ai-crawler-checker'>AI crawler checker</a>, and see <a href='/blog/check-if-chatgpt-can-crawl-your-website'>how to check whether ChatGPT can crawl your website</a> for log-based verification.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://developers.openai.com/api/docs/bots' ${EXT}>OpenAI - Overview of OpenAI crawlers</a>`,
          `<a href='https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler' ${EXT}>Anthropic - Does Anthropic crawl data from the web, and how can site owners block the crawler?</a>`,
          `<a href='https://docs.perplexity.ai/guides/bots' ${EXT}>Perplexity - Perplexity crawlers</a>`,
          `<a href='https://developers.google.com/crawling/docs/google-extended' ${EXT}>Google - Google-Extended</a>`,
          `<a href='https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers' ${EXT}>Google - Common crawlers</a>`,
        ],
      },
    ],
  },

  {
    slug: "what-is-llms-txt",
    title: "llms.txt Explained: What It Does and Whether Your Website Needs It",
    seoTitle: "llms.txt Explained: Does Your Website Need One?",
    description:
      "What the llms.txt proposal is, how the file is structured, who reads it today, what Google says about it - and a practical way to decide whether your website should publish one.",
    publishedAt: "2025-04-01",
    updatedAt: "2026-12-14",
    author: "Soorya",
    category: "Technical",
    tags: ["llms.txt", "llms.txt checker", "AI crawlability", "LLM", "AI agents"],
    readingTimeMinutes: 7,
    related: ["per-page-markdown-files", "technical-seo-ai-search-accessibility", "gptbot-claudebot-perplexitybot"],
    sections: [
      {
        type: "p",
        content:
          "llms.txt is often described as “robots.txt for AI”. It isn’t. It doesn’t control access, it isn’t an adopted standard, and its benefit depends heavily on what kind of site you run. This article explains what the file is, who uses it and how to decide whether it is worth your team’s time.",
      },
      { type: "h2", content: "What llms.txt is" },
      {
        type: "p",
        content:
          "llms.txt is a proposal, published in September 2024 by Jeremy Howard of Answer.AI and documented at <a href='https://llmstxt.org/' " +
          EXT +
          ">llmstxt.org</a>, for a Markdown file at <code>/llms.txt</code> that gives language models a concise, curated overview of a website and links to its most useful content. The motivation is practical: models have limited context windows, and full web pages are full of navigation, scripts and layout that make them inefficient to read.",
      },
      { type: "h2", content: "The format" },
      {
        type: "p",
        content:
          "The proposal defines a small, fixed structure: an H1 with the site or project name (the only required element), a blockquote summary, optional free-text details, and H2 sections containing lists of links with short descriptions. A section titled <code>Optional</code> marks links that can be skipped when context is limited.",
      },
      {
        type: "code",
        language: "markdown",
        content: `# Acme Analytics

> Acme Analytics is a product analytics platform for B2B SaaS companies.

## Docs

- [Quickstart](https://acme.example/docs/quickstart.md): Install the SDK and send your first event.
- [API reference](https://acme.example/docs/api.md): REST endpoints, authentication and rate limits.

## Optional

- [Changelog](https://acme.example/changelog.md): Release history.`,
      },
      {
        type: "p",
        content:
          "The proposal also suggests offering Markdown versions of pages at the same URL with <code>.md</code> appended - see <a href='/blog/per-page-markdown-files'>per-page Markdown files</a>.",
      },
      { type: "h2", content: "What llms.txt is not" },
      {
        type: "ul",
        items: [
          "<strong>Not an access control.</strong> It does not allow or block crawlers. That remains the job of robots.txt and your firewall.",
          "<strong>Not a formal standard.</strong> It is a community proposal, not an IETF or W3C specification.",
          "<strong>Not a ranking or citation signal that any major search platform has confirmed.</strong>",
        ],
      },
      { type: "h2", content: "Who reads it today" },
      {
        type: "p",
        content:
          "Adoption is strongest in developer documentation. Several documentation platforms generate llms.txt automatically, and developers use the files to feed documentation into coding assistants and agents. Some AI tools fetch llms.txt when asked to work with a site.",
      },
      {
        type: "p",
        content:
          "For search, the picture is different. Google’s guidance on AI features states that you don’t need to create new machine-readable files, AI text files or Markdown to appear in Google Search, that Google Search doesn’t use them, and that creating them will neither harm nor help visibility. OpenAI, Anthropic and Perplexity document their crawlers and robots.txt handling, but none of their crawler documentation says llms.txt is used to select sources.",
      },
      { type: "h2", content: "Does your website need one?" },
      { type: "h3", content: "Likely worth it" },
      {
        type: "ul",
        items: [
          "Developer documentation, APIs and SDKs - where people actively load your docs into AI tools.",
          "Sites with substantial reference content that agents may be asked to work with.",
          "Teams that can generate it automatically from an existing content source, so maintenance cost is near zero.",
        ],
      },
      { type: "h3", content: "Low priority" },
      {
        type: "ul",
        items: [
          "Marketing and corporate sites where the goal is AI search visibility - access, rendering, structure and authority matter far more.",
          "Sites that would have to maintain it by hand and risk it drifting out of date.",
        ],
      },
      {
        type: "callout",
        content:
          "<strong>Prioritise accordingly.</strong> If AI search crawlers are blocked by your firewall, or your content only appears after JavaScript runs, fix that first - an llms.txt file cannot compensate. The <a href='/ai-crawler-checker'>AI crawler checker</a> tests those foundations.",
      },
      { type: "h2", content: "If you publish one: good practice" },
      {
        type: "ul",
        items: [
          "Follow the format exactly: H1 name, blockquote summary, H2 sections of described links.",
          "Link to your most important, stable pages - not every URL. That is what the sitemap is for.",
          "Use absolute URLs, and point to Markdown versions where you have them.",
          "Generate it from your CMS or build so it stays current.",
          "Keep the facts consistent with your website and structured data.",
        ],
      },
      { type: "h2", content: "How AI Crawl Test checks llms.txt" },
      {
        type: "p",
        content:
          "The <a href='/#assess'>assessment</a> looks for llms.txt at <code>/llms.txt</code> and <code>/.well-known/llms.txt</code> and reports whether one is present. Treat it as an optional, low-cost addition: a failing llms.txt check matters less than any access, rendering or metadata issue in the same report. For the wider picture, see <a href='/blog/technical-seo-ai-search-accessibility'>technical SEO factors that affect AI search accessibility</a>.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://llmstxt.org/' ${EXT}>llmstxt.org - The /llms.txt file proposal</a>`,
          `<a href='https://developers.google.com/search/docs/appearance/ai-features' ${EXT}>Google Search Central - AI features and your website</a>`,
          `<a href='https://developers.openai.com/api/docs/bots' ${EXT}>OpenAI - Overview of OpenAI crawlers</a>`,
        ],
      },
    ],
  },

  {
    slug: "technical-seo-ai-search-accessibility",
    title: "Technical SEO Factors That Affect AI Search Accessibility",
    seoTitle: "Technical SEO Factors for AI Search Accessibility",
    description:
      "The technical factors that decide whether AI systems can access and interpret your website: crawler access, rendering, status codes, indexing and snippet controls, canonicals, structure, structured data and performance.",
    publishedAt: "2026-12-14",
    author: "Supercode",
    category: "Technical",
    tags: ["technical SEO for AI search", "website optimisation for LLMs", "AI crawler accessibility", "schema markup for AI search"],
    readingTimeMinutes: 9,
    related: ["ai-crawlability-guide-2025", "json-ld-structured-data", "check-if-chatgpt-can-crawl-your-website"],
    sections: [
      {
        type: "p",
        content:
          "AI search accessibility is mostly technical SEO applied to a wider set of crawlers - some of which are less forgiving than Googlebot. This article covers the factors that most often decide whether AI systems can fetch and interpret an enterprise website, in rough order of impact. For AI-specific files (llms.txt, Markdown versions, agent discovery), see <a href='/blog/ai-crawlability-guide-2025'>the complete guide to AI crawlability</a>.",
      },
      { type: "h2", content: "1. Crawler access: robots.txt and the firewall" },
      {
        type: "p",
        content:
          "The highest-impact factor, and the most often misconfigured. Robots.txt must allow the agents you want - including AI search agents such as OAI-SearchBot, Claude-SearchBot and PerplexityBot - and the firewall or CDN must not block or challenge them. A site can have a perfect robots.txt and still return 403 to every AI crawler because of a bot-management setting. See <a href='/blog/gptbot-claudebot-perplexitybot'>GPTBot, ClaudeBot and PerplexityBot explained</a>.",
      },
      { type: "h2", content: "2. JavaScript rendering" },
      {
        type: "p",
        content:
          "Googlebot renders JavaScript; many AI crawlers fetch only the initial HTML. On sites built with client-side frameworks, the HTML response can contain little more than an empty container. Use server-side rendering or static generation for content pages, and test by fetching pages without a browser. Google’s <a href='https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' " +
          EXT +
          ">JavaScript SEO basics</a> remain the best reference for rendering strategy.",
      },
      { type: "h2", content: "3. HTTP status codes and redirects" },
      {
        type: "ul",
        items: [
          "Content pages should return <code>200</code>. Soft 404s (error pages returning 200) confuse every crawler.",
          "<code>403</code>, <code>429</code> and <code>503</code> responses to crawlers usually indicate blocking or throttling.",
          "Long redirect chains waste requests; redirect directly to the final URL.",
          "Geo- or language-based redirects can prevent crawlers from reaching some versions of a page.",
        ],
      },
      { type: "h2", content: "4. Indexing and snippet controls" },
      {
        type: "p",
        content:
          "For Google’s AI features, a page must be indexed and eligible to show a snippet. <code>noindex</code> removes a page; <code>nosnippet</code>, <code>data-nosnippet</code> and <code>max-snippet</code> limit how much text Google can use in its search features, including AI features. These are sometimes applied site-wide by mistake - check templates and HTTP headers (<code>X-Robots-Tag</code>) as well as meta tags.",
      },
      { type: "h2", content: "5. Canonicalisation and duplication" },
      {
        type: "p",
        content:
          "Enterprise sites generate duplicates through parameters, regional copies, print versions and staging leaks. Each important piece of content should have one canonical URL, consistently referenced in canonical tags, internal links and the sitemap. Conflicting signals make it harder for any system to know which version to use.",
      },
      { type: "h2", content: "6. HTML structure" },
      {
        type: "ul",
        items: [
          "One descriptive H1 per page, and H2/H3 headings that reflect the content’s structure.",
          "Semantic elements - <code>main</code>, <code>article</code>, <code>nav</code> - that separate content from navigation.",
          "Real text rather than text in images; meaningful alt attributes for images that carry information.",
          "Content available without interaction - not only inside tabs or accordions that load on click.",
        ],
      },
      { type: "h2", content: "7. Metadata" },
      {
        type: "p",
        content:
          "Unique, accurate titles and meta descriptions help systems label and summarise pages, and are often used when sources are displayed. Template-level defaults - the same title on hundreds of pages - are a common enterprise problem. Open Graph tags matter for link previews in assistants and chat tools.",
      },
      { type: "h2", content: "8. Structured data" },
      {
        type: "p",
        content:
          "JSON-LD markup (schema.org) states facts about the page and organisation explicitly. Google says no special schema is required for its AI features, so implement structured data for accuracy and consistency, not as a shortcut: Organization on the homepage, Article or BlogPosting on articles, Product on product pages, and always matching visible content. See <a href='/blog/json-ld-structured-data'>JSON-LD and structured data</a>.",
      },
      { type: "h2", content: "9. Discoverability: sitemaps and internal links" },
      {
        type: "p",
        content:
          "XML sitemaps listing canonical, indexable URLs - referenced in robots.txt - help crawlers find deep content. Internal links from relevant pages help crawlers reach it and understand how pages relate. Orphan pages are rarely crawled well by anyone.",
      },
      { type: "h2", content: "10. Performance and reliability" },
      {
        type: "p",
        content:
          "Fast server response times and compression let crawlers fetch more with less load. Timeouts and intermittent errors reduce coverage. For crawlers, the time to deliver the HTML document matters more than front-end metrics like animation smoothness.",
      },
      { type: "h2", content: "Checking these factors" },
      {
        type: "p",
        content:
          "The <a href='/ai-website-audit'>AI website audit</a> checks many of these in one pass: robots.txt rules for AI crawlers, firewall blocking, sitemap, heading structure, internal linking, meta titles and descriptions, canonical and Open Graph tags, structured data across sampled pages and server response time. Rendering, redirects and snippet controls are best confirmed with a crawler that renders JavaScript and with Google Search Console.",
      },
      {
        type: "callout",
        content:
          "Getting these factors right makes your site accessible and interpretable to AI systems. It doesn’t guarantee that they will use or cite it - but it removes the most common reasons they can’t. <a href='/#assess'>Run a free assessment</a> to see where you stand.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://developers.google.com/search/docs/appearance/ai-features' ${EXT}>Google Search Central - AI features and your website</a>`,
          `<a href='https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag' ${EXT}>Google Search Central - Robots meta tag, data-nosnippet and X-Robots-Tag</a>`,
          `<a href='https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' ${EXT}>Google Search Central - JavaScript SEO basics</a>`,
          `<a href='https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls' ${EXT}>Google Search Central - Consolidate duplicate URLs</a>`,
          `<a href='https://schema.org/' ${EXT}>Schema.org</a>`,
        ],
      },
    ],
  },
]
