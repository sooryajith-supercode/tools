import type { BlogPost } from "@/lib/blog"
import { p, h2, ul, ol, callout, code, post, page, ext, SRC, sources } from "@/lib/blog-posts/helpers"

/* Cluster D - short answers: AI crawlers, robots.txt and access control (Dec 2026) */

const DATE = "2026-12-15"
const AUTHOR = "Supercode"
const CAT = "AI Crawlers"

export const CLUSTER_D: BlogPost[] = [
  {
    slug: "how-to-block-gptbot",
    title: "How to Block GPTBot (and When You Shouldn't)",
    seoTitle: "How to Block GPTBot in robots.txt",
    description:
      "The exact robots.txt rule to block OpenAI's GPTBot, what it does and doesn't affect, and why blocking it is not the same as leaving ChatGPT search.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["GPTBot", "block GPTBot", "robots.txt", "OpenAI crawler"],
    readingTimeMinutes: 3,
    related: ["does-blocking-gptbot-affect-chatgpt-search", "what-is-oai-searchbot", "allow-ai-crawlers-robots-txt"],
    sections: [
      p(
        "GPTBot is the crawler OpenAI uses to collect publicly available web content that may be used to train its generative AI models. If you don't want your content used for that purpose, you can block it with two lines in robots.txt."
      ),
      h2("The rule"),
      code("text", "User-agent: GPTBot\nDisallow: /"),
      p(
        "To block only part of the site, replace <code>/</code> with a path such as <code>/research/</code>. Changes take effect the next time GPTBot fetches your robots.txt - OpenAI says it can take around a day for its systems to pick up updates."
      ),
      h2("What blocking GPTBot does not do"),
      ul(
        "It does <strong>not</strong> block <code>OAI-SearchBot</code>, which OpenAI uses to surface sites in ChatGPT search results. See " +
          post("what-is-oai-searchbot", "what OAI-SearchBot is") +
          ".",
        "It does <strong>not</strong> block <code>ChatGPT-User</code>, which fetches pages when a user asks ChatGPT to visit them. See " +
          post("what-is-chatgpt-user", "ChatGPT-User explained") +
          ".",
        "It does not remove content already collected before the rule was added.",
        "Meta tags such as <code>noai</code> are not a substitute - see " + post("noai-meta-tag", "do noai meta tags work?") + "."
      ),
      h2("When you shouldn't block it"),
      p(
        "Blocking training crawlers is a legitimate policy decision, and many publishers make it. The common mistake is blocking <em>all</em> OpenAI agents - often with a blanket firewall rule - when the goal was only to opt out of training. That can make your site invisible in ChatGPT search too. Decide per agent: training, search and user-triggered fetches are separate choices. The " +
          post("ai-crawler-user-agent-list", "AI crawler user-agent list") +
          " groups them for you."
      ),
      callout(
        "Check what your current robots.txt and firewall actually allow with the " +
          page("/ai-crawler-checker", "AI crawler checker") +
          " before and after you change anything."
      ),
      ...sources(SRC.openai, SRC.rfc9309),
    ],
  },

  {
    slug: "allow-ai-crawlers-robots-txt",
    title: "How to Allow AI Crawlers in robots.txt",
    description:
      "A copy-paste robots.txt template that allows AI search crawlers like OAI-SearchBot, Claude-SearchBot and PerplexityBot, with optional rules for training crawlers.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["robots.txt", "allow AI crawlers", "OAI-SearchBot", "PerplexityBot"],
    readingTimeMinutes: 3,
    related: ["user-agent-wildcard-ai-crawlers", "ai-crawler-user-agent-list", "robots-txt-ai-crawlers"],
    sections: [
      p(
        "If your robots.txt has no rules that mention AI crawlers and your <code>User-agent: *</code> group allows crawling, AI crawlers that respect robots.txt are already allowed. Explicit rules are still useful: they document your intent and protect you from a future wildcard change."
      ),
      h2("A template that allows AI search, opts out of training"),
      code(
        "text",
        "# AI search and answer engines - allowed\nUser-agent: OAI-SearchBot\nUser-agent: Claude-SearchBot\nUser-agent: PerplexityBot\nAllow: /\n\n# AI model training - opted out\nUser-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: Google-Extended\nUser-agent: Applebot-Extended\nUser-agent: CCBot\nDisallow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: https://www.example.com/sitemap.xml"
      ),
      p(
        "Grouping several <code>User-agent</code> lines above one set of rules is valid under " +
          ext("https://www.rfc-editor.org/rfc/rfc9309", "RFC 9309") +
          ". If you want to allow training too, simply move those agents into the allowed group or remove them."
      ),
      h2("Three things that catch people out"),
      ol(
        "<strong>A named group replaces the wildcard.</strong> If you add a <code>User-agent: GPTBot</code> group, GPTBot ignores everything in <code>User-agent: *</code>. See " +
          post("user-agent-wildcard-ai-crawlers", "does User-agent: * apply to AI crawlers?") +
          ".",
        "<strong>robots.txt is not your firewall.</strong> A CDN or WAF can still return 403 to a crawler you allowed. See " +
          post("cloudflare-blocking-ai-crawlers", "is Cloudflare blocking AI crawlers?") +
          ".",
        "<strong>Google-Extended and Applebot-Extended are tokens, not crawlers.</strong> Disallowing them doesn't stop Googlebot or Applebot crawling - it controls how the content is used."
      ),
      callout(
        "Run the " + page("/ai-crawler-checker", "AI crawler checker") + " to confirm each agent gets the answer you intended."
      ),
      ...sources(SRC.rfc9309, SRC.openai, SRC.anthropic, SRC.perplexity),
    ],
  },

  {
    slug: "does-blocking-gptbot-affect-chatgpt-search",
    title: "Does Blocking GPTBot Remove You From ChatGPT Search?",
    description:
      "No - OpenAI uses separate crawlers for training and search. What actually controls whether your site can appear in ChatGPT search results.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["GPTBot", "ChatGPT search", "OAI-SearchBot", "AI visibility"],
    readingTimeMinutes: 3,
    related: ["how-to-block-gptbot", "what-is-oai-searchbot", "how-to-show-up-in-chatgpt-search"],
    sections: [
      p(
        "<strong>Short answer: no, not on its own.</strong> OpenAI documents separate user agents for separate purposes, and each can be controlled independently in robots.txt."
      ),
      ul(
        "<code>GPTBot</code> - collects content that may be used to train generative models.",
        "<code>OAI-SearchBot</code> - used to surface and link to websites in ChatGPT's search features.",
        "<code>ChatGPT-User</code> - fetches pages when a user, or a custom GPT, asks ChatGPT to visit them."
      ),
      p(
        "OpenAI states that a site which has opted out of GPTBot can still appear in search results if it allows OAI-SearchBot. So <code>Disallow: /</code> for GPTBot alone opts out of training while keeping search visibility."
      ),
      h2("What does remove you"),
      ul(
        "Disallowing <code>OAI-SearchBot</code> in robots.txt.",
        "A firewall or bot-protection rule that challenges or blocks OpenAI's IP ranges or user agents - including well-meant “block AI bots” toggles.",
        "Pages that are not indexable or return errors to the crawler."
      ),
      p(
        "If your site isn't showing up even though GPTBot is the only thing you blocked, work through " +
          post("why-website-not-showing-in-chatgpt", "why your website isn't showing in ChatGPT") +
          "."
      ),
      callout(
        "Test both agents at once with the " +
          page("/ai-crawler-checker", "AI crawler checker") +
          ", or follow the manual steps in " +
          post("check-if-chatgpt-can-crawl-your-website", "how to check whether ChatGPT can crawl your website") +
          "."
      ),
      ...sources(SRC.openai),
    ],
  },

  {
    slug: "what-is-oai-searchbot",
    title: "What Is OAI-SearchBot?",
    description:
      "OAI-SearchBot is OpenAI's search crawler for ChatGPT search. What it does, how it differs from GPTBot, and how to allow or verify it.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["OAI-SearchBot", "ChatGPT search", "OpenAI crawler"],
    readingTimeMinutes: 3,
    related: ["does-blocking-gptbot-affect-chatgpt-search", "what-is-chatgpt-user", "how-to-show-up-in-chatgpt-search"],
    sections: [
      p(
        "<strong>OAI-SearchBot</strong> is the OpenAI crawler used to surface websites in ChatGPT's search features. OpenAI says it is not used to crawl content for training its generative AI foundation models - that is GPTBot's job."
      ),
      h2("Why it matters"),
      p(
        "OpenAI's documentation advises allowing OAI-SearchBot if you want your site to appear in ChatGPT search answers and link citations. Blocking it - in robots.txt or at the firewall - is one of the most common reasons a site never appears in ChatGPT search, even when it ranks well elsewhere."
      ),
      h2("How to allow it"),
      code("text", "User-agent: OAI-SearchBot\nAllow: /"),
      p(
        "If your <code>User-agent: *</code> group already allows crawling and there is no OAI-SearchBot group, you don't need to add anything to robots.txt. Check your CDN or WAF separately."
      ),
      h2("How to verify it"),
      p(
        "OpenAI publishes the IP ranges for each of its crawlers as JSON files linked from its crawler documentation. Match requests claiming to be OAI-SearchBot against that list - see " +
          post("verify-ai-crawler-requests", "how to verify AI crawler requests") +
          "."
      ),
      callout(
        "Related: " +
          post("what-is-chatgpt-user", "ChatGPT-User") +
          " and " +
          post("how-to-block-gptbot", "GPTBot") +
          " are separate agents with separate controls."
      ),
      ...sources(SRC.openai),
    ],
  },

  {
    slug: "what-is-chatgpt-user",
    title: "What Is ChatGPT-User?",
    description:
      "ChatGPT-User is the agent OpenAI uses when a person asks ChatGPT to visit a page. How it differs from GPTBot and OAI-SearchBot, and why blocking it has side effects.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["ChatGPT-User", "user-triggered agents", "OpenAI"],
    readingTimeMinutes: 3,
    related: ["what-is-oai-searchbot", "how-to-block-gptbot", "ai-crawler-user-agent-list"],
    sections: [
      p(
        "<strong>ChatGPT-User</strong> is the user agent OpenAI uses for actions taken on behalf of a user - for example when someone pastes your URL into ChatGPT, or when a custom GPT calls out to a page. It is not an automatic crawler that discovers the web, and OpenAI says it is not used to decide whether content appears in search."
      ),
      h2("robots.txt and user-triggered agents"),
      p(
        "Because these requests are initiated by a person, OpenAI's documentation notes that robots.txt rules may not apply to them. Perplexity says the same about its own user-triggered agent, Perplexity-User. Treat these agents more like a browser acting for a human than like a crawler."
      ),
      h2("Why blocking it is usually a mistake"),
      ul(
        "Late-stage buyers paste vendor documentation, pricing pages and security pages into assistants to summarise or compare them.",
        "If those fetches fail, the assistant answers from whatever else it can find - often third-party descriptions of you.",
        "Firewall rules that block it also tend to block legitimate browser traffic from the same networks."
      ),
      p(
        "For the bigger picture, see " +
          post("ai-search-b2b-buyer-research", "how AI search is changing B2B buyer research") +
          "."
      ),
      callout(
        "Other operators have equivalents: " +
          post("what-is-claudebot", "Claude-User") +
          " for Anthropic and " +
          post("what-is-perplexitybot", "Perplexity-User") +
          " for Perplexity."
      ),
      ...sources(SRC.openai, SRC.perplexity),
    ],
  },

  {
    slug: "what-is-claudebot",
    title: "What Is ClaudeBot? Anthropic's Crawlers Explained",
    seoTitle: "What Is ClaudeBot? Anthropic's Crawlers Explained",
    description:
      "Anthropic runs three agents: ClaudeBot, Claude-SearchBot and Claude-User. What each does and how to control them in robots.txt.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["ClaudeBot", "Claude-SearchBot", "Claude-User", "Anthropic"],
    readingTimeMinutes: 3,
    related: ["gptbot-claudebot-perplexitybot", "ai-crawler-user-agent-list", "allow-ai-crawlers-robots-txt"],
    sections: [
      p(
        "Like OpenAI, Anthropic separates its web agents by purpose. Its support documentation describes three:"
      ),
      ul(
        "<strong>ClaudeBot</strong> - collects public web content that may be used to train Anthropic's models.",
        "<strong>Claude-SearchBot</strong> - navigates the web to improve the quality and relevance of search results for Claude users.",
        "<strong>Claude-User</strong> - fetches pages when a Claude user asks a question that needs live web content."
      ),
      p("Anthropic says its bots honour robots.txt, so each can be controlled with its own group:"),
      code("text", "# Opt out of training, stay available to Claude search and users\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: Claude-SearchBot\nUser-agent: Claude-User\nAllow: /"),
      h2("Older user agents"),
      p(
        "You may still see <code>anthropic-ai</code> or <code>Claude-Web</code> in old robots.txt templates. Rules for those names don't control the current agents, so check that your file names ClaudeBot, Claude-SearchBot and Claude-User explicitly if you want precise control."
      ),
      callout(
        "Compare with OpenAI and Perplexity in " +
          post("gptbot-claudebot-perplexitybot", "understanding GPTBot, ClaudeBot and PerplexityBot") +
          "."
      ),
      ...sources(SRC.anthropic),
    ],
  },

  {
    slug: "what-is-perplexitybot",
    title: "What Is PerplexityBot?",
    description:
      "PerplexityBot indexes pages for Perplexity's answer engine; Perplexity-User fetches pages for individual users. How they differ and how to allow them.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["PerplexityBot", "Perplexity-User", "Perplexity"],
    readingTimeMinutes: 3,
    related: ["how-to-get-cited-by-perplexity", "what-is-chatgpt-user", "verify-ai-crawler-requests"],
    sections: [
      p(
        "Perplexity documents two agents. <strong>PerplexityBot</strong> is designed to surface and link websites in Perplexity search results; Perplexity says it is not used to crawl content for AI foundation model training. <strong>Perplexity-User</strong> supports user actions - when a user asks a question, it may visit a page to help answer it."
      ),
      h2("robots.txt behaviour"),
      ul(
        "PerplexityBot respects robots.txt. If you block it, your pages are much less likely to be cited.",
        "Perplexity states that Perplexity-User generally ignores robots.txt, because the fetch was requested by a user."
      ),
      code("text", "User-agent: PerplexityBot\nAllow: /"),
      h2("Verifying it"),
      p(
        "Perplexity publishes IP range files for both agents. Because user-agent strings are easy to spoof, check suspicious traffic against those ranges rather than trusting the header - see " +
          post("verify-ai-crawler-requests", "how to verify AI crawler requests") +
          "."
      ),
      callout(
        "Want to be cited, not just crawled? Read " +
          post("how-to-get-cited-by-perplexity", "how to get cited by Perplexity") +
          "."
      ),
      ...sources(SRC.perplexity),
    ],
  },

  {
    slug: "what-is-google-extended",
    title: "What Is Google-Extended? Does It Affect AI Overviews?",
    seoTitle: "What Is Google-Extended? (And Does It Affect AI Overviews?)",
    description:
      "Google-Extended is a robots.txt token that controls use of your content for Gemini training and grounding. It does not control Google Search or AI Overviews.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["Google-Extended", "Gemini", "AI Overviews", "robots.txt"],
    readingTimeMinutes: 3,
    related: ["nosnippet-ai-overviews", "how-to-appear-in-google-ai-overviews", "what-is-applebot-extended"],
    sections: [
      p(
        "<strong>Google-Extended</strong> is a standalone product token you can use in robots.txt to manage whether content Google crawls may be used to train future Gemini models and for grounding in Gemini apps and the Vertex AI API. It is not a separate crawler - crawling is still done by Google's existing user agents."
      ),
      code("text", "User-agent: Google-Extended\nDisallow: /"),
      h2("What it doesn't affect"),
      p(
        "Google states that Google-Extended does not affect a site's inclusion or ranking in Google Search. AI Overviews and AI Mode are Search features, so they are governed by Googlebot access and Search's own controls - not by Google-Extended."
      ),
      p(
        "If you want to limit how your content appears in AI Overviews, the controls are Search ones: <code>nosnippet</code>, <code>data-nosnippet</code>, <code>max-snippet</code> or <code>noindex</code>. See " +
          post("nosnippet-ai-overviews", "does nosnippet keep content out of AI Overviews?") +
          "."
      ),
      callout(
        "Apple uses the same pattern with " +
          post("what-is-applebot-extended", "Applebot-Extended") +
          ". For a full map of agents, see the " +
          post("ai-crawler-user-agent-list", "AI crawler user-agent list") +
          "."
      ),
      ...sources(SRC.googleExtended, SRC.googleCrawlers, SRC.googleAi),
    ],
  },

  {
    slug: "what-is-applebot-extended",
    title: "What Is Applebot-Extended?",
    description:
      "Applebot-Extended lets publishers opt out of Apple using their content to train its foundation models, without leaving Siri or Spotlight search.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["Applebot-Extended", "Applebot", "Apple Intelligence"],
    readingTimeMinutes: 2,
    related: ["what-is-google-extended", "ai-crawler-user-agent-list", "allow-ai-crawlers-robots-txt"],
    sections: [
      p(
        "<strong>Applebot</strong> is Apple's web crawler; data it collects powers search features across Apple's ecosystem such as Spotlight, Siri and Safari. <strong>Applebot-Extended</strong> is a secondary user-agent token that does not crawl. It lets you control whether content Applebot has crawled may be used to train Apple's generative foundation models."
      ),
      code("text", "User-agent: Applebot-Extended\nDisallow: /"),
      h2("The key distinction"),
      ul(
        "Disallowing <code>Applebot-Extended</code> opts out of model training. Your pages can still appear in Apple's search features.",
        "Disallowing <code>Applebot</code> removes you from crawling altogether, including Spotlight and Siri suggestions."
      ),
      p(
        "This mirrors " +
          post("what-is-google-extended", "Google-Extended") +
          ": a usage control layered on top of an existing search crawler."
      ),
      ...sources(ext("https://support.apple.com/en-us/119829", "Apple - About Applebot")),
    ],
  },

  {
    slug: "what-is-ccbot",
    title: "What Is CCBot (Common Crawl) and Should You Block It?",
    description:
      "CCBot builds Common Crawl's open web archive, which is widely used as AI training data. What blocking it does and doesn't achieve.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["CCBot", "Common Crawl", "AI training data"],
    readingTimeMinutes: 3,
    related: ["how-to-block-gptbot", "what-is-bytespider", "ai-crawler-user-agent-list"],
    sections: [
      p(
        "<strong>CCBot</strong> is the crawler run by Common Crawl, a non-profit that publishes a free, open archive of web crawl data. Researchers and companies use the archive for many purposes, and it has been a major source of training data for large language models."
      ),
      h2("Blocking it"),
      code("text", "User-agent: CCBot\nDisallow: /"),
      p("Common Crawl says CCBot respects robots.txt, including <code>Crawl-delay</code>."),
      h2("What to expect"),
      ul(
        "Blocking CCBot stops <em>future</em> crawls. Pages captured in past archives remain in those archives.",
        "Common Crawl is not a search engine, so blocking it has no direct effect on your visibility in ChatGPT, Perplexity or Google's AI features.",
        "Because the archive is reused by many parties, CCBot is often the most consequential single training crawler to decide about."
      ),
      callout(
        "Deciding about training crawlers as a set? Use the template in " +
          post("allow-ai-crawlers-robots-txt", "how to allow AI crawlers in robots.txt") +
          "."
      ),
      ...sources(SRC.commonCrawl),
    ],
  },

  {
    slug: "what-is-bytespider",
    title: "What Is Bytespider?",
    description:
      "Bytespider is ByteDance's web crawler. Why it shows up heavily in logs, why robots.txt alone may not stop it, and how site owners handle it.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["Bytespider", "ByteDance", "AI crawlers", "bot management"],
    readingTimeMinutes: 2,
    related: ["rate-limit-ai-crawlers", "ai-crawlers-in-server-logs", "cloudflare-blocking-ai-crawlers"],
    sections: [
      p(
        "<strong>Bytespider</strong> is a crawler operated by ByteDance, the company behind TikTok. It is widely associated with collecting data for AI models and has at times been one of the highest-volume crawlers seen by CDNs."
      ),
      h2("Does it respect robots.txt?"),
      p(
        "Site operators and bot-management vendors have repeatedly reported Bytespider traffic continuing after a robots.txt disallow. Add the rule anyway - it states your policy - but don't rely on it alone:"
      ),
      code("text", "User-agent: Bytespider\nDisallow: /"),
      h2("Enforcing a block"),
      ul(
        "Use a CDN or WAF rule matching the user agent, or your provider's managed AI-crawler category.",
        "Rate-limit rather than block if you are unsure - see " + post("rate-limit-ai-crawlers", "how to rate-limit AI crawlers") + ".",
        "Watch your logs to confirm the rule works - see " + post("ai-crawlers-in-server-logs", "finding AI crawlers in server logs") + "."
      ),
      callout(
        "Be careful that a broad “block AI bots” rule aimed at Bytespider doesn't also catch the search agents you want. See " +
          post("cloudflare-blocking-ai-crawlers", "is Cloudflare blocking AI crawlers on your site?") +
          "."
      ),
    ],
  },

  {
    slug: "cloudflare-blocking-ai-crawlers",
    title: "Is Cloudflare Blocking AI Crawlers on Your Site?",
    description:
      "Cloudflare and other CDNs can block AI crawlers regardless of robots.txt. How to tell, which settings to check, and how to allow AI search agents.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["Cloudflare", "AI crawlers", "WAF", "bot protection"],
    readingTimeMinutes: 4,
    related: ["why-website-not-showing-in-chatgpt", "verify-ai-crawler-requests", "check-if-chatgpt-can-crawl-your-website"],
    sections: [
      p(
        "robots.txt is a request; your CDN is enforcement. If the firewall returns a 403 or a JavaScript challenge, a crawler you allowed in robots.txt still can't read the page. This is one of the most common reasons sites are missing from AI answers."
      ),
      h2("Why it happens more often now"),
      p(
        "In July 2025 Cloudflare began blocking known AI crawlers by default for newly onboarded domains, and offers one-click settings to block AI bots on existing zones. Other CDNs and WAFs have similar bot categories. These are reasonable defaults for some sites - but they are often switched on without anyone deciding which AI agents should be let through."
      ),
      h2("Settings to check in Cloudflare"),
      ul(
        "<strong>Block AI bots</strong> / AI Crawl Control - which AI crawlers are blocked or allowed.",
        "<strong>Bot Fight Mode</strong> and Super Bot Fight Mode - can challenge automated traffic, including verified bots, depending on configuration.",
        "<strong>Managed robots.txt</strong> - Cloudflare can prepend AI-crawler rules to your robots.txt. Check the file that is actually served.",
        "<strong>Custom WAF rules</strong> matching user agents such as GPTBot or ClaudeBot.",
        "<strong>Rate limiting rules</strong> that may cut crawlers off part-way through."
      ),
      h2("How to tell from the outside"),
      ol(
        "Request a page with the crawler's user agent and compare the response with a normal browser request. A different status code or a challenge page is a red flag.",
        "Look for 403 or 429 responses to AI user agents in your logs - see " + post("ai-crawlers-in-server-logs", "finding AI crawlers in server logs") + ".",
        "Remember that a user-agent test from your own IP isn't identical to a request from the operator's IP ranges - some rules key on both."
      ),
      callout(
        "The " +
          page("/ai-crawler-checker", "AI crawler checker") +
          " tests robots.txt and firewall responses for each major AI agent in one run."
      ),
    ],
  },

  {
    slug: "verify-ai-crawler-requests",
    title: "How to Verify AI Crawler Requests (IP Ranges and Reverse DNS)",
    seoTitle: "How to Verify GPTBot, ClaudeBot and Other AI Crawlers",
    description:
      "User agents are easy to fake. How to confirm a request really came from GPTBot, OAI-SearchBot, PerplexityBot or Googlebot using published IP ranges and DNS.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["verify crawler", "IP ranges", "reverse DNS", "bot management"],
    readingTimeMinutes: 3,
    related: ["ai-crawlers-in-server-logs", "rate-limit-ai-crawlers", "cloudflare-blocking-ai-crawlers"],
    sections: [
      p(
        "Anyone can send <code>User-Agent: GPTBot</code>. Scrapers routinely impersonate well-known crawlers to get past filters. Before you allow-list, block or analyse AI traffic, check that it's genuine."
      ),
      h2("Method 1: published IP ranges"),
      ul(
        "<strong>OpenAI</strong> publishes JSON files of IP ranges for GPTBot, OAI-SearchBot and ChatGPT-User, linked from its crawler documentation.",
        "<strong>Perplexity</strong> publishes IP range files for PerplexityBot and Perplexity-User.",
        "<strong>Google</strong> publishes IP range files for its common crawlers, special-case crawlers and user-triggered fetchers."
      ),
      p("Fetch these lists on a schedule and match the request's source IP against them. Lists change, so don't hard-code them."),
      h2("Method 2: reverse and forward DNS"),
      p("For Googlebot and Applebot, the documented method is a two-step DNS check:"),
      code(
        "bash",
        "host 66.249.66.1\n# 1.66.249.66.in-addr.arpa domain name pointer crawl-66-249-66-1.googlebot.com.\nhost crawl-66-249-66-1.googlebot.com\n# crawl-66-249-66-1.googlebot.com has address 66.249.66.1"
      ),
      p("The reverse lookup must resolve to the operator's domain, and the forward lookup must return the original IP."),
      h2("Method 3: let your CDN do it"),
      p(
        "Most CDNs maintain a verified-bot list. Rules written against “verified bot” categories are safer than rules written against user-agent strings."
      ),
      callout(
        "Once you can tell real from fake, " +
          post("ai-crawlers-in-server-logs", "analyse AI crawler traffic in your logs") +
          " with confidence."
      ),
      ...sources(SRC.openai, SRC.perplexity, SRC.googleCrawlers),
    ],
  },

  {
    slug: "ai-crawlers-in-server-logs",
    title: "How to Find AI Crawler Visits in Your Server Logs",
    description:
      "A quick way to see which AI crawlers visit your site, which pages they fetch and whether they get errors - using grep or your log platform.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["server logs", "log analysis", "AI crawlers", "GPTBot"],
    readingTimeMinutes: 3,
    related: ["verify-ai-crawler-requests", "cloudflare-blocking-ai-crawlers", "ai-crawler-user-agent-list"],
    sections: [
      p(
        "Analytics tools that rely on JavaScript don't see crawlers, because crawlers rarely run your tracking script. Server or CDN logs are where AI crawler activity shows up."
      ),
      h2("A quick command-line check"),
      code(
        "bash",
        "grep -Ei 'GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User|CCBot|Bytespider|Applebot' access.log \\\n  | awk '{print $9}' | sort | uniq -c | sort -rn"
      ),
      p(
        "This counts responses by status code (field 9 in the common log format). Lots of 403s or 429s for search agents is a sign your firewall or rate limits are getting in the way."
      ),
      h2("Questions worth answering"),
      ul(
        "<strong>Which agents visit?</strong> If OAI-SearchBot or PerplexityBot never appear, something upstream may be blocking them.",
        "<strong>Which pages do they fetch?</strong> Are your key product, pricing and documentation pages among them?",
        "<strong>What status codes do they get?</strong> 200 is good; 3xx chains, 403, 429 and 5xx are worth investigating.",
        "<strong>Is the traffic real?</strong> Verify a sample against published IP ranges - see " + post("verify-ai-crawler-requests", "how to verify AI crawler requests") + "."
      ),
      h2("If you use a CDN"),
      p(
        "Your origin logs may never see blocked requests, because the CDN rejected them first. Check the CDN's own logs or bot analytics as well."
      ),
      callout(
        "For the full list of user agents to search for, see the " + post("ai-crawler-user-agent-list", "AI crawler user-agent list") + "."
      ),
    ],
  },

  {
    slug: "do-ai-crawlers-render-javascript",
    title: "Do AI Crawlers Render JavaScript?",
    description:
      "Most AI crawlers fetch HTML but don't execute JavaScript. What that means for single-page apps and client-rendered content, and how to fix it.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["JavaScript rendering", "AI crawlers", "server-side rendering", "technical SEO"],
    readingTimeMinutes: 3,
    related: ["technical-seo-ai-search-accessibility", "why-website-not-showing-in-chatgpt", "write-content-ai-can-quote"],
    sections: [
      p(
        "<strong>Generally, no.</strong> Googlebot renders pages with a headless browser, but most dedicated AI crawlers - including those from OpenAI, Anthropic and Perplexity - have been observed fetching the raw HTML without executing client-side JavaScript. An analysis published by Vercel in December 2024 found AI crawlers downloading JavaScript files but not running them."
      ),
      h2("What that means"),
      p(
        "If your main content, product details or navigation only appear after JavaScript runs, an AI crawler may see an empty shell. Gemini and Google's AI features benefit from Google's rendering, but ChatGPT, Claude and Perplexity may not."
      ),
      h2("How to check"),
      ol(
        "View the page source (not the inspector) and search for a sentence from your main content.",
        "Or fetch it from the command line: <code>curl -s https://www.example.com/page | grep \"your sentence\"</code>.",
        "If the text isn't there, AI crawlers probably can't read it."
      ),
      h2("How to fix it"),
      ul(
        "Use server-side rendering or static generation for content pages.",
        "Render critical text, headings and links in the initial HTML; hydrate interactivity afterwards.",
        "Avoid putting key content inside tabs or accordions that are only populated on click.",
        "Consider " + post("per-page-markdown-files", "per-page Markdown files") + " for your most important pages."
      ),
      callout(
        "The " +
          page("/ai-website-audit", "AI website audit") +
          " checks how much meaningful content is present in your server-rendered HTML."
      ),
      ...sources(SRC.jsSeo, ext("https://vercel.com/blog/the-rise-of-the-ai-crawler", "Vercel - The rise of the AI crawler")),
    ],
  },

  {
    slug: "noai-meta-tag",
    title: "Do noai and noimageai Meta Tags Work?",
    description:
      "The noai and noimageai meta tags aren't a standard and aren't supported by the major AI companies. What actually works to control AI use of your content.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["noai", "noimageai", "meta tags", "AI opt-out"],
    readingTimeMinutes: 2,
    related: ["nosnippet-ai-overviews", "how-to-block-gptbot", "what-is-google-extended"],
    sections: [
      p(
        "You may have seen tags like these recommended as a way to opt out of AI:"
      ),
      code("html", '<meta name="robots" content="noai, noimageai">'),
      p(
        "<strong>They have no standard meaning.</strong> The values were popularised by some creative and art platforms, but OpenAI, Anthropic, Google and Perplexity do not document support for them. Adding them does no harm, but you shouldn't rely on them."
      ),
      h2("What does work"),
      ul(
        "<strong>robots.txt per agent</strong> - the documented control for every major AI crawler. See " + post("how-to-block-gptbot", "how to block GPTBot") + ".",
        "<strong>Google-Extended and Applebot-Extended</strong> - tokens for opting out of model training without leaving search. See " + post("what-is-google-extended", "Google-Extended") + ".",
        "<strong>Snippet controls</strong> - <code>nosnippet</code>, <code>data-nosnippet</code> and <code>max-snippet</code> govern how Google shows content, including in AI features. See " + post("nosnippet-ai-overviews", "nosnippet and AI Overviews") + ".",
        "<strong>Firewall rules</strong> - for crawlers that don't respect robots.txt."
      ),
      ...sources(SRC.robotsMeta),
    ],
  },

  {
    slug: "nosnippet-ai-overviews",
    title: "Does nosnippet Keep Content Out of Google AI Overviews?",
    description:
      "Yes - Google says snippet controls apply to AI Overviews and AI Mode. How nosnippet, data-nosnippet and max-snippet work, and the trade-off.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["nosnippet", "AI Overviews", "data-nosnippet", "max-snippet"],
    readingTimeMinutes: 3,
    related: ["what-is-google-extended", "noai-meta-tag", "how-to-appear-in-google-ai-overviews"],
    sections: [
      p(
        "Google's guidance on AI features says you can use the same preview controls that apply to Search snippets to limit what appears in AI Overviews and AI Mode: <code>nosnippet</code>, <code>data-nosnippet</code>, <code>max-snippet</code> and <code>noindex</code>."
      ),
      h2("The options"),
      ul(
        "<code>&lt;meta name=\"robots\" content=\"nosnippet\"&gt;</code> - no text snippet for the page, in Search or AI features.",
        "<code>&lt;span data-nosnippet&gt;…&lt;/span&gt;</code> - exclude specific passages while leaving the rest usable.",
        "<code>max-snippet:[n]</code> - cap the number of characters used.",
        "<code>noindex</code> - remove the page from Search entirely."
      ),
      h2("The trade-off"),
      p(
        "These controls limit how your content is shown in classic results too. <code>nosnippet</code> on a whole page usually makes its search listing much less useful. <code>data-nosnippet</code> on specific sections - for example premium content or legal text - is the more surgical option."
      ),
      p(
        "Note that " +
          post("what-is-google-extended", "Google-Extended") +
          " does not control AI Overviews; it covers Gemini training and grounding."
      ),
      callout(
        "Most businesses want the opposite - to appear more. For that, see " +
          post("how-to-appear-in-google-ai-overviews", "how to appear in Google AI Overviews") +
          "."
      ),
      ...sources(SRC.googleAi, SRC.robotsMeta),
    ],
  },

  {
    slug: "rate-limit-ai-crawlers",
    title: "How to Rate-Limit AI Crawlers Without Blocking Them",
    description:
      "If AI crawlers are straining your servers, rate limiting is often better than blocking. Options from Crawl-delay to CDN rules, and what each crawler honours.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["rate limiting", "Crawl-delay", "AI crawlers", "server load"],
    readingTimeMinutes: 3,
    related: ["what-is-bytespider", "ai-crawlers-in-server-logs", "cloudflare-blocking-ai-crawlers"],
    sections: [
      p(
        "Heavy crawling can be a real cost, especially for sites with large catalogues or expensive pages. Blocking solves the load problem but also removes you from AI search. Rate limiting is usually the better first move."
      ),
      h2("Option 1: Crawl-delay"),
      code("text", "User-agent: CCBot\nCrawl-delay: 10"),
      p(
        "<code>Crawl-delay</code> is not part of RFC 9309 and support varies: Google ignores it, Bing and Common Crawl honour it, and other crawlers may or may not. Treat it as a hint."
      ),
      h2("Option 2: CDN or WAF rate limits"),
      p(
        "Set a per-agent rate limit (for example, requests per minute from verified GPTBot IPs) and return <code>429 Too Many Requests</code> with a <code>Retry-After</code> header when it's exceeded. Well-behaved crawlers back off."
      ),
      h2("Option 3: reduce the cost of each request"),
      ul(
        "Cache HTML at the edge so crawler traffic doesn't hit your origin.",
        "Make sure faceted navigation and infinite parameter combinations are disallowed or canonicalised - they multiply crawl volume.",
        "Return <code>304 Not Modified</code> for conditional requests."
      ),
      callout(
        "Rate-limit training crawlers more aggressively than search agents if you need to prioritise. Identify who's actually costing you with " +
          post("ai-crawlers-in-server-logs", "a log analysis") +
          "."
      ),
      ...sources(SRC.rfc9309, SRC.commonCrawl),
    ],
  },

  {
    slug: "user-agent-wildcard-ai-crawlers",
    title: "Does User-agent: * Apply to AI Crawlers?",
    description:
      "Only if there is no group naming that crawler. How robots.txt group matching works, and the common mistake that accidentally unblocks or blocks AI bots.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["robots.txt", "User-agent", "group matching", "RFC 9309"],
    readingTimeMinutes: 3,
    related: ["allow-ai-crawlers-robots-txt", "robots-txt-ai-crawlers", "how-to-block-gptbot"],
    sections: [
      p(
        "Yes - but only when the crawler has no group of its own. Under " +
          ext("https://www.rfc-editor.org/rfc/rfc9309", "RFC 9309") +
          ", a crawler finds the group that most specifically matches its user agent and obeys <em>only</em> that group. Rules in <code>User-agent: *</code> are ignored once a specific match exists."
      ),
      h2("The mistake"),
      code("text", "User-agent: *\nDisallow: /admin/\nDisallow: /checkout/\n\nUser-agent: GPTBot\nDisallow: /research/"),
      p(
        "The author intended GPTBot to be kept out of <code>/admin/</code>, <code>/checkout/</code> <em>and</em> <code>/research/</code>. In fact GPTBot only reads its own group, so <code>/admin/</code> and <code>/checkout/</code> are open to it."
      ),
      h2("The fix"),
      p("Repeat any shared rules inside each named group:"),
      code("text", "User-agent: GPTBot\nDisallow: /admin/\nDisallow: /checkout/\nDisallow: /research/"),
      h2("The reverse problem"),
      p(
        "A blanket <code>User-agent: *</code> / <code>Disallow: /</code> - common on staging sites that get promoted to production - blocks every AI crawler that has no group of its own. If you're missing from AI answers, check this first."
      ),
      callout(
        "For the full rules, including <code>Allow</code> precedence and wildcards, see " +
          post("robots-txt-ai-crawlers", "robots.txt for AI crawlers: a complete guide") +
          "."
      ),
      ...sources(SRC.rfc9309),
    ],
  },

  {
    slug: "ai-crawler-user-agent-list",
    title: "AI Crawler User-Agent List (2026)",
    seoTitle: "AI Crawler User-Agent List 2026: GPTBot, ClaudeBot and More",
    description:
      "A reference list of AI crawler and agent user agents - OpenAI, Anthropic, Perplexity, Google, Apple, Common Crawl, ByteDance and others - grouped by purpose.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CAT,
    tags: ["AI crawler list", "user agents", "GPTBot", "ClaudeBot", "PerplexityBot"],
    readingTimeMinutes: 3,
    related: ["allow-ai-crawlers-robots-txt", "gptbot-claudebot-perplexitybot", "ai-crawlers-in-server-logs"],
    sections: [
      p(
        "AI companies increasingly separate their agents by purpose. Deciding per purpose - training, search, user-triggered - is the simplest way to write a robots.txt policy you can defend."
      ),
      h2("Search and answer engines"),
      ul(
        "<code>OAI-SearchBot</code> - OpenAI, ChatGPT search. See " + post("what-is-oai-searchbot", "OAI-SearchBot") + ".",
        "<code>Claude-SearchBot</code> - Anthropic, Claude search. See " + post("what-is-claudebot", "Anthropic's crawlers") + ".",
        "<code>PerplexityBot</code> - Perplexity search index. See " + post("what-is-perplexitybot", "PerplexityBot") + ".",
        "<code>Googlebot</code> - Google Search, including AI Overviews and AI Mode.",
        "<code>Bingbot</code> - Bing, which also underpins Microsoft Copilot. See " + post("microsoft-copilot-visibility", "Copilot visibility") + ".",
        "<code>Applebot</code> - Apple search features (Spotlight, Siri, Safari)."
      ),
      h2("User-triggered fetchers"),
      ul(
        "<code>ChatGPT-User</code> - OpenAI. See " + post("what-is-chatgpt-user", "ChatGPT-User") + ".",
        "<code>Claude-User</code> - Anthropic.",
        "<code>Perplexity-User</code> - Perplexity."
      ),
      h2("Model training"),
      ul(
        "<code>GPTBot</code> - OpenAI. See " + post("how-to-block-gptbot", "how to block GPTBot") + ".",
        "<code>ClaudeBot</code> - Anthropic.",
        "<code>Google-Extended</code> - Google usage token (not a crawler). See " + post("what-is-google-extended", "Google-Extended") + ".",
        "<code>Applebot-Extended</code> - Apple usage token (not a crawler). See " + post("what-is-applebot-extended", "Applebot-Extended") + ".",
        "<code>CCBot</code> - Common Crawl. See " + post("what-is-ccbot", "CCBot") + ".",
        "<code>Bytespider</code> - ByteDance. See " + post("what-is-bytespider", "Bytespider") + ".",
        "<code>Meta-ExternalAgent</code> - Meta."
      ),
      callout(
        "User agents change. Always confirm against each operator's current documentation, and test your configuration with the " +
          page("/ai-crawler-checker", "AI crawler checker") +
          "."
      ),
      ...sources(SRC.openai, SRC.anthropic, SRC.perplexity, SRC.googleCrawlers),
    ],
  },

  {
    slug: "how-to-create-llms-txt",
    title: "How to Create an llms.txt File (Step by Step)",
    seoTitle: "How to Create an llms.txt File: Step-by-Step",
    description:
      "A practical walkthrough for writing an llms.txt file: what to include, a template, where to put it and how to validate it.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "llms.txt",
    tags: ["llms.txt", "create llms.txt", "llms.txt template"],
    readingTimeMinutes: 4,
    related: ["what-is-llms-txt", "llms-txt-vs-robots-txt", "what-is-llms-full-txt"],
    sections: [
      p(
        "llms.txt is a Markdown file at <code>/llms.txt</code> that gives language models a short, curated guide to your site. Before building one, read " +
          post("what-is-llms-txt", "llms.txt explained") +
          " to decide whether it is worth it for your site - it helps most for documentation, developer products and content-heavy sites."
      ),
      h2("Step 1: Pick 10-40 pages that matter"),
      p(
        "Not your whole sitemap. Choose the pages that best explain what you do: product overviews, key docs, pricing, comparison pages, policies, and a handful of cornerstone articles."
      ),
      h2("Step 2: Write the file"),
      code(
        "markdown",
        "# Example Co\n\n> Example Co makes inventory software for mid-size manufacturers in Europe.\n\nKey facts: founded 2014, ISO 27001 certified, offices in Berlin and Pune.\n\n## Product\n\n- [Platform overview](https://www.example.com/platform.md): What the platform does and who it is for.\n- [Pricing](https://www.example.com/pricing.md): Plans and how billing works.\n\n## Docs\n\n- [Quickstart](https://www.example.com/docs/quickstart.md): Set up in 30 minutes.\n\n## Optional\n\n- [Blog](https://www.example.com/blog): Articles and announcements."
      ),
      ul(
        "The H1 (site name) is the only required element.",
        "The blockquote should be a one-sentence factual summary.",
        "Each link gets a short, specific description.",
        "An <code>## Optional</code> section marks links that can be skipped when context is limited."
      ),
      h2("Step 3: Publish at the root"),
      p(
        "Serve it at <code>https://www.example.com/llms.txt</code> with a <code>text/plain</code> or <code>text/markdown</code> content type and a 200 status. Platform guides: " +
          post("llms-txt-wordpress", "WordPress") +
          ", " +
          post("llms-txt-nextjs", "Next.js") +
          "."
      ),
      h2("Step 4: Validate and maintain"),
      p(
        "Check that every link resolves, then add the file to your release checklist so it doesn't drift out of date."
      ),
      callout(
        "Validate structure and links with the " + page("/", "AI Crawl Test scanner") + ", which includes an llms.txt check."
      ),
      ...sources(SRC.llmstxt),
    ],
  },

  {
    slug: "llms-txt-vs-robots-txt",
    title: "llms.txt vs robots.txt: What's the Difference?",
    description:
      "robots.txt controls crawler access; llms.txt is an optional guide for language models. How they differ, and why one can't replace the other.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "llms.txt",
    tags: ["llms.txt", "robots.txt", "AI crawlers"],
    readingTimeMinutes: 2,
    related: ["what-is-llms-txt", "how-to-create-llms-txt", "robots-txt-ai-crawlers"],
    sections: [
      p("They are often mentioned together, but they do completely different jobs."),
      h2("Side by side"),
      ul(
        "<strong>Purpose.</strong> robots.txt tells crawlers what they may fetch. llms.txt tells language models what is worth reading.",
        "<strong>Status.</strong> robots.txt is an IETF standard (RFC 9309) honoured by every major crawler. llms.txt is a community proposal with limited, mostly unconfirmed adoption.",
        "<strong>Format.</strong> robots.txt is a line-based directive syntax. llms.txt is Markdown with links and descriptions.",
        "<strong>Effect if missing.</strong> Without robots.txt, crawlers assume everything is allowed. Without llms.txt, nothing changes for most AI systems today."
      ),
      h2("Why llms.txt can't block anything"),
      p(
        "A page that isn't listed in llms.txt is not hidden from crawlers. If you want to keep agents out, you need robots.txt rules and, for agents that ignore them, firewall rules. See " +
          post("allow-ai-crawlers-robots-txt", "how to allow (or block) AI crawlers in robots.txt") +
          "."
      ),
      callout(
        "Priority order for most sites: get robots.txt and firewall access right first, then structured data and clean HTML, then llms.txt. " +
          post("does-chatgpt-use-llms-txt", "Does ChatGPT even use llms.txt?") +
          " explains why."
      ),
      ...sources(SRC.rfc9309, SRC.llmstxt),
    ],
  },

  {
    slug: "what-is-llms-full-txt",
    title: "What Is llms-full.txt?",
    description:
      "llms-full.txt is a convention for publishing your docs' full content in one Markdown file. How it relates to llms.txt and when it makes sense.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "llms.txt",
    tags: ["llms-full.txt", "llms.txt", "documentation"],
    readingTimeMinutes: 2,
    related: ["how-to-create-llms-txt", "what-is-llms-txt", "per-page-markdown-files"],
    sections: [
      p(
        "<strong>llms.txt</strong> is an index: a short list of links. <strong>llms-full.txt</strong> is a widely used companion convention that puts the <em>full text</em> of those pages into one Markdown file, so a model or developer tool can load everything in a single request."
      ),
      h2("Where it comes from"),
      p(
        "The original llms.txt proposal describes expanded context files generated from llms.txt. Documentation platforms then popularised the name <code>llms-full.txt</code> for a single file containing all docs content, and many developer-tool companies now publish one."
      ),
      h2("When it makes sense"),
      ul(
        "Developer documentation that people paste into coding assistants or IDE agents.",
        "Reference material small enough to fit in a model's context window - usually up to a few hundred thousand words at most.",
        "Not usually for marketing sites, where the content is better consumed page by page."
      ),
      h2("Practical tips"),
      ul(
        "Generate it at build time from the same source as your docs, so it never drifts.",
        "Strip navigation, footers and repeated boilerplate.",
        "Link to it from llms.txt."
      ),
      callout(
        "For page-by-page Markdown, see " + post("per-page-markdown-files", "per-page Markdown files") + "."
      ),
      ...sources(SRC.llmstxt),
    ],
  },

  {
    slug: "does-chatgpt-use-llms-txt",
    title: "Does ChatGPT (or Google) Use llms.txt?",
    description:
      "No major AI search provider has confirmed using llms.txt to choose sources, and Google has said it doesn't. When the file is still worth publishing.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "llms.txt",
    tags: ["llms.txt", "ChatGPT", "Google", "AI search"],
    readingTimeMinutes: 2,
    related: ["what-is-llms-txt", "llms-txt-vs-robots-txt", "how-to-show-up-in-chatgpt-search"],
    sections: [
      p(
        "As of December 2026, <strong>no major AI search platform has publicly confirmed that it uses llms.txt</strong> to discover pages, rank sources or decide what to cite. Google representatives have said publicly that Google Search doesn't use it, and OpenAI's crawler documentation doesn't mention it."
      ),
      h2("So why does anyone publish one?"),
      ul(
        "Developer tools, IDE agents and some AI assistants do read llms.txt or llms-full.txt when a user points them at a site or docs.",
        "It's a cheap way to give agents a clean, curated starting point.",
        "It forces a useful internal exercise: deciding which pages actually explain your business."
      ),
      h2("What actually affects ChatGPT search"),
      p(
        "Crawler access for OAI-SearchBot, indexable server-rendered pages, clear content and corroboration from other sources. See " +
          post("how-to-show-up-in-chatgpt-search", "how to show up in ChatGPT search") +
          "."
      ),
      callout(
        "If you decide to publish one, " + post("how-to-create-llms-txt", "here's how to create an llms.txt file") + "."
      ),
      ...sources(SRC.llmstxt, SRC.openai),
    ],
  },

  {
    slug: "llms-txt-wordpress",
    title: "How to Add llms.txt to WordPress",
    description:
      "Three ways to publish llms.txt on a WordPress site - SEO plugin, a dedicated plugin, or a static file - and how to check it's being served.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "llms.txt",
    tags: ["llms.txt", "WordPress", "Yoast", "Rank Math"],
    readingTimeMinutes: 2,
    related: ["how-to-create-llms-txt", "llms-txt-nextjs", "what-is-llms-txt"],
    sections: [
      h2("Option 1: your SEO plugin"),
      p(
        "Major WordPress SEO plugins, including Yoast SEO and Rank Math, have added llms.txt generation. Look for an llms.txt setting in the plugin, enable it, and choose which post types and pages to include. This is the easiest option to keep current."
      ),
      h2("Option 2: a dedicated plugin"),
      p(
        "Several standalone plugins generate llms.txt (and sometimes llms-full.txt) from your content. Check that the plugin is actively maintained and lets you curate the list rather than dumping every URL."
      ),
      h2("Option 3: upload a static file"),
      p(
        "Write the file by hand using the " +
          post("how-to-create-llms-txt", "step-by-step template") +
          " and upload it to the web root - the same directory as <code>wp-config.php</code>. A static file takes precedence over WordPress routing on most hosts."
      ),
      h2("Check it"),
      ul(
        "Visit <code>https://yoursite.com/llms.txt</code> - you should see plain Markdown, not your theme's 404 page.",
        "Make sure caching or security plugins don't serve a challenge page to bots requesting it.",
        "Confirm links point to the live, canonical URLs."
      ),
      callout("Run your site through the " + page("/", "AI Crawl Test scanner") + " to validate the file."),
    ],
  },

  {
    slug: "llms-txt-nextjs",
    title: "How to Add llms.txt to a Next.js Site",
    description:
      "Serve llms.txt from a Next.js App Router site, either as a static file in public/ or as a generated route handler built from your content.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "llms.txt",
    tags: ["llms.txt", "Next.js", "App Router", "route handler"],
    readingTimeMinutes: 3,
    related: ["how-to-create-llms-txt", "llms-txt-wordpress", "per-page-markdown-files"],
    sections: [
      h2("Option 1: a static file"),
      p(
        "Put <code>llms.txt</code> in the <code>public/</code> directory. Next.js serves it at <code>/llms.txt</code> with no configuration. This is what we do on this site."
      ),
      h2("Option 2: generate it from your content"),
      p("If your pages come from a CMS or a data file, a route handler keeps llms.txt in sync automatically:"),
      code(
        "ts",
        `// app/llms.txt/route.ts
import { getAllPages } from "@/lib/content"

export async function GET() {
  const pages = await getAllPages()
  const body = [
    "# Example Co",
    "",
    "> Example Co makes inventory software for mid-size manufacturers.",
    "",
    "## Pages",
    "",
    ...pages.map((p) => \`- [\${p.title}](https://www.example.com\${p.path}): \${p.summary}\`),
  ].join("\\n")

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}`
      ),
      p(
        "Route handlers that don't read request data are rendered at build time, so this is as fast as a static file. Don't put a file with the same path in <code>public/</code>, or the two will conflict."
      ),
      h2("Pair it with Markdown pages"),
      p(
        "The llms.txt proposal suggests linking to <code>.md</code> versions of pages. See " +
          post("per-page-markdown-files", "per-page Markdown files") +
          " for how to serve those."
      ),
      callout("Check the result with the " + page("/", "AI Crawl Test scanner") + "."),
    ],
  },
]
