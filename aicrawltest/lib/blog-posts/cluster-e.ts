import type { BlogPost } from "@/lib/blog"
import { p, h2, ul, ol, callout, code, post, page, ext, SRC, sources } from "@/lib/blog-posts/helpers"

/* Cluster E - short answers: AI search visibility, platforms, content and schema (Dec 2026) */

const DATE = "2026-12-15"
const AUTHOR = "Supercode"
const VIS = "AI Search Visibility"
const CONTENT = "Content & Schema"

export const CLUSTER_E: BlogPost[] = [
  {
    slug: "xml-sitemaps-ai-search",
    title: "Do AI Search Engines Use XML Sitemaps?",
    description:
      "Sitemaps help the search indexes that AI answers are built on discover and refresh your pages. What to put in them and what not to expect.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "Technical",
    tags: ["XML sitemap", "AI search", "Bing", "indexing"],
    readingTimeMinutes: 2,
    related: ["what-is-indexnow", "microsoft-copilot-visibility", "technical-seo-ai-search-accessibility"],
    sections: [
      p(
        "Indirectly, yes. Many AI answers are grounded in search indexes - Google's for AI Overviews and AI Mode, Bing's for Copilot, and the indexes built by crawlers such as OAI-SearchBot and PerplexityBot. Sitemaps help those indexes discover new pages and notice changes."
      ),
      h2("What a good sitemap does for AI search"),
      ul(
        "Lists only canonical, indexable URLs that return 200.",
        "Includes accurate <code>lastmod</code> dates, so crawlers can prioritise updated pages. Google says it uses <code>lastmod</code> when it's consistently accurate.",
        "Is referenced from robots.txt with a <code>Sitemap:</code> line, so any crawler that reads robots.txt can find it."
      ),
      h2("What it won't do"),
      p(
        "A sitemap doesn't override robots.txt, doesn't get a blocked crawler through your firewall and doesn't make a page more likely to be cited. It improves discovery and freshness - nothing more."
      ),
      callout(
        "For faster updates on Bing and Copilot, pair your sitemap with " + post("what-is-indexnow", "IndexNow") + "."
      ),
    ],
  },

  {
    slug: "how-to-show-up-in-chatgpt-search",
    title: "How to Show Up in ChatGPT Search",
    description:
      "The practical requirements for appearing in ChatGPT search answers: crawler access, indexable pages, clear content and corroboration.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["ChatGPT search", "AI visibility", "OAI-SearchBot", "AEO"],
    readingTimeMinutes: 4,
    related: ["why-website-not-showing-in-chatgpt", "what-is-oai-searchbot", "optimize-for-chatgpt-gemini-perplexity"],
    sections: [
      p(
        "OpenAI doesn't publish a ranking algorithm for ChatGPT search, and nobody can guarantee inclusion. But the prerequisites are clear, and most sites that are missing fail one of them."
      ),
      h2("1. Let OAI-SearchBot in"),
      p(
        "OpenAI's documentation says to allow OAI-SearchBot if you want to appear in ChatGPT search. Check robots.txt <em>and</em> your CDN or WAF. See " +
          post("what-is-oai-searchbot", "what OAI-SearchBot is") +
          " and " +
          post("cloudflare-blocking-ai-crawlers", "is Cloudflare blocking AI crawlers?") +
          "."
      ),
      h2("2. Serve content in the HTML"),
      p(
        "Key text should be in the server-rendered HTML, not injected by JavaScript. See " +
          post("do-ai-crawlers-render-javascript", "do AI crawlers render JavaScript?") +
          "."
      ),
      h2("3. Be indexable in traditional search, too"),
      p(
        "ChatGPT search draws on third-party search providers as well as OpenAI's own crawling. Pages that are well indexed in Bing and Google have more routes into answers. See " +
          post("microsoft-copilot-visibility", "how to appear in Copilot") +
          " for the Bing side."
      ),
      h2("4. Answer the question directly"),
      p(
        "Pages that state a clear, specific answer near the top of a section are easier to quote. See " +
          post("write-content-ai-can-quote", "how to write content AI assistants can quote") +
          "."
      ),
      h2("5. Be corroborated elsewhere"),
      p(
        "Assistants weigh what multiple sources say. Consistent facts across your site, review platforms, directories, media and communities make you more likely to be named. See " +
          post("reddit-ai-search", "why Reddit and forums show up in AI answers") +
          "."
      ),
      callout(
        "Start with access: the " +
          page("/ai-visibility-checker", "AI visibility checker") +
          " runs 20+ readiness checks, including OAI-SearchBot access."
      ),
      ...sources(SRC.openai),
    ],
  },

  {
    slug: "how-to-appear-in-google-ai-overviews",
    title: "How to Appear in Google AI Overviews",
    description:
      "Google says there are no special requirements for AI Overviews beyond Search eligibility. What that means in practice and what you can improve.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["AI Overviews", "Google", "AI search visibility", "SEO"],
    readingTimeMinutes: 3,
    related: ["google-ai-mode-optimization", "nosnippet-ai-overviews", "ai-search-vs-traditional-seo"],
    sections: [
      p(
        "Google's guidance is direct: to be eligible as a supporting link in AI Overviews or AI Mode, a page must be indexed and eligible to be shown in Search with a snippet. There is no extra markup, file or opt-in."
      ),
      h2("The eligibility checklist"),
      ul(
        "Googlebot can crawl the page (robots.txt and firewall).",
        "The page is indexed - check in Search Console's URL Inspection tool.",
        "No <code>nosnippet</code> or restrictive <code>max-snippet</code> on the content you want used. See " + post("nosnippet-ai-overviews", "nosnippet and AI Overviews") + ".",
        "Important content is in text, not only in images or video."
      ),
      h2("Improving your odds"),
      ul(
        "Follow Google's normal Search guidance on helpful, people-first content.",
        "Cover the follow-up questions people ask, not only the head term - AI Overviews often synthesise several sub-answers.",
        "Make sure structured data matches visible content. See " + post("does-structured-data-help-chatgpt", "does structured data help in AI search?") + ".",
        "Keep pages fast and reliable; errors and timeouts cost crawl budget."
      ),
      h2("Measuring it"),
      p(
        "Search Console includes AI Overviews and AI Mode traffic within overall Web search performance; it doesn't break them out separately. Track AI visibility with sampling instead - see " +
          post("measure-brand-visibility-ai-search", "how to measure brand visibility across AI search") +
          "."
      ),
      ...sources(SRC.googleAi),
    ],
  },

  {
    slug: "how-to-get-cited-by-perplexity",
    title: "How to Get Cited by Perplexity",
    description:
      "Perplexity cites sources in almost every answer. What it needs from your site to be one of them: PerplexityBot access, clear pages and fresh facts.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["Perplexity", "AI citations", "PerplexityBot"],
    readingTimeMinutes: 3,
    related: ["what-is-perplexitybot", "get-cited-in-ai-answers", "write-content-ai-can-quote"],
    sections: [
      p(
        "Perplexity shows numbered sources for almost every answer, which makes it one of the easiest AI platforms on which to see whether you're cited - and to test changes."
      ),
      h2("1. Allow PerplexityBot"),
      p(
        "Perplexity's documentation says PerplexityBot is used to surface and link websites in its results. Block it and you're unlikely to be cited. See " +
          post("what-is-perplexitybot", "what PerplexityBot is") +
          "."
      ),
      h2("2. Make each page about one thing"),
      p(
        "Pages with a clear topic, a descriptive title and a direct answer near the top are easier to match to a question. Avoid burying the key fact in a long introduction."
      ),
      h2("3. Keep facts current and dated"),
      p(
        "For time-sensitive questions, Perplexity often favours recent sources. Show a visible “last updated” date and update the content - not just the date."
      ),
      h2("4. Publish specifics"),
      p(
        "Numbers, named standards, supported integrations, regions served, prices where possible. Specific claims are what get quoted. See " +
          post("write-content-ai-can-quote", "writing content AI can quote") +
          "."
      ),
      callout(
        "Test a dozen of your buyers' real questions in Perplexity, note which sources it cites, and compare their pages with yours. The " +
          post("get-cited-in-ai-answers", "citation guide") +
          " explains what to look for."
      ),
      ...sources(SRC.perplexity),
    ],
  },

  {
    slug: "google-ai-mode-optimization",
    title: "How to Optimize for Google AI Mode",
    description:
      "AI Mode runs many related searches for one question. What 'query fan-out' means for your content, and why the basics are the same as for AI Overviews.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["Google AI Mode", "query fan-out", "AI search"],
    readingTimeMinutes: 3,
    related: ["how-to-appear-in-google-ai-overviews", "write-content-ai-can-quote", "generative-engine-optimization-guide"],
    sections: [
      p(
        "AI Mode is Google's conversational search experience. Google has described it as using a “query fan-out” technique: breaking a question into subtopics and running many related searches at once, then assembling an answer with links."
      ),
      h2("Eligibility is the same as AI Overviews"),
      p(
        "Google's guidance covers AI Mode and AI Overviews together: be indexed, be snippet-eligible, and follow normal Search best practices. There's no AI Mode-specific markup. See " +
          post("how-to-appear-in-google-ai-overviews", "how to appear in AI Overviews") +
          "."
      ),
      h2("What fan-out changes for content"),
      ul(
        "<strong>Sub-questions matter.</strong> A buyer's question about “ERP for food manufacturers” may fan out to compliance, integrations, pricing and deployment. Pages answering each of those clearly give Google more to draw on.",
        "<strong>Topic coverage beats single keywords.</strong> A cluster of focused pages linked together often serves fan-out better than one long page.",
        "<strong>Clear sections help.</strong> Descriptive headings let a system find the relevant passage."
      ),
      callout(
        "Map the sub-questions for your top buyer queries, then check you have a strong, crawlable answer for each. The " +
          page("/aeo-checker", "AEO checker") +
          " verifies the technical side."
      ),
      ...sources(SRC.googleAi),
    ],
  },

  {
    slug: "microsoft-copilot-visibility",
    title: "How to Appear in Microsoft Copilot Answers",
    description:
      "Microsoft Copilot grounds web answers in Bing. Why Bing Webmaster Tools, IndexNow and Bingbot access matter for Copilot visibility.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["Microsoft Copilot", "Bing", "IndexNow", "AI search"],
    readingTimeMinutes: 3,
    related: ["what-is-indexnow", "xml-sitemaps-ai-search", "how-to-show-up-in-chatgpt-search"],
    sections: [
      p(
        "Microsoft Copilot uses Bing search to ground its web answers. So the most direct route into Copilot is being well indexed in Bing - a search engine many SEO teams pay little attention to."
      ),
      h2("Checklist"),
      ol(
        "<strong>Verify your site in Bing Webmaster Tools.</strong> You can import from Google Search Console in a few clicks.",
        "<strong>Submit your sitemap</strong> and fix any crawl errors Bing reports.",
        "<strong>Allow Bingbot</strong> in robots.txt and at the firewall.",
        "<strong>Adopt IndexNow</strong> so Bing learns about new and changed URLs quickly. See " + post("what-is-indexnow", "what IndexNow is") + ".",
        "<strong>Follow Bing's webmaster guidelines</strong> on clear titles, descriptions and content."
      ),
      h2("A bonus"),
      p(
        "Bing results have also been one of the search sources behind ChatGPT search, so Bing hygiene can help there too. See " +
          post("how-to-show-up-in-chatgpt-search", "how to show up in ChatGPT search") +
          "."
      ),
      ...sources(
        ext("https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a", "Bing Webmaster Guidelines"),
        SRC.indexnow
      ),
    ],
  },

  {
    slug: "why-website-not-showing-in-chatgpt",
    title: "Why Isn't My Website Showing Up in ChatGPT?",
    description:
      "A troubleshooting checklist for sites missing from ChatGPT answers: blocked crawlers, firewalls, JavaScript rendering, indexing and authority.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["ChatGPT", "troubleshooting", "AI visibility", "OAI-SearchBot"],
    readingTimeMinutes: 3,
    related: ["how-to-show-up-in-chatgpt-search", "cloudflare-blocking-ai-crawlers", "check-if-chatgpt-can-crawl-your-website"],
    sections: [
      p("Work through these in order - the early ones are the most common and the quickest to fix."),
      h2("1. OAI-SearchBot is blocked in robots.txt"),
      p(
        "Look for a <code>User-agent: OAI-SearchBot</code> group with <code>Disallow</code>, or a <code>User-agent: *</code> / <code>Disallow: /</code> with no OAI-SearchBot group. See " +
          post("user-agent-wildcard-ai-crawlers", "does User-agent: * apply to AI crawlers?") +
          "."
      ),
      h2("2. Your firewall blocks it"),
      p("Very common since CDNs added AI-bot blocking. See " + post("cloudflare-blocking-ai-crawlers", "is Cloudflare blocking AI crawlers?") + "."),
      h2("3. Content needs JavaScript"),
      p("See " + post("do-ai-crawlers-render-javascript", "do AI crawlers render JavaScript?") + "."),
      h2("4. Pages aren't indexed anywhere"),
      p("Check Google Search Console and Bing Webmaster Tools. If search engines can't see a page, AI search often can't either."),
      h2("5. You're not the best answer - yet"),
      p(
        "If access is fine, the issue is relevance and authority: other sources answer the question more directly, or are corroborated by more third parties. See " +
          post("get-cited-in-ai-answers", "how to get cited in AI answers") +
          " and " +
          post("domain-authority-ai-search", "does domain authority matter?") +
          "."
      ),
      h2("6. You asked the wrong way"),
      p(
        "Answers vary by phrasing, session and location. Test a set of realistic questions several times, rather than one query once. See " +
          post("measure-brand-visibility-ai-search", "how to measure AI visibility") +
          "."
      ),
      callout("Steps 1-3 are checked automatically by the " + page("/", "free AI Crawl Test scan") + "."),
    ],
  },

  {
    slug: "chatgpt-wrong-information-about-company",
    title: "What to Do When ChatGPT Gets Facts About Your Company Wrong",
    description:
      "Outdated or incorrect facts in AI answers usually trace back to sources. How to find where the error comes from and correct it at the source.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["brand accuracy", "ChatGPT", "AI hallucinations", "reputation"],
    readingTimeMinutes: 3,
    related: ["organization-schema-ai-search", "wikipedia-ai-search", "what-is-ai-search-visibility"],
    sections: [
      p(
        "An assistant says you were acquired when you weren't, lists a product you discontinued, or gets your headquarters wrong. There's no form to submit a correction to the model itself, but there is a reliable process."
      ),
      h2("1. Find the likely source"),
      ul(
        "Turn on search in the assistant and ask the same question - cited sources often reveal where the claim comes from.",
        "Check business directories, old press releases, review sites, Wikipedia and Wikidata.",
        "Check your own site: old blog posts and orphaned pages are a frequent culprit."
      ),
      h2("2. Fix it at the source"),
      ul(
        "Update or redirect outdated pages on your own site.",
        "Correct third-party profiles you control (directories, marketplaces, social profiles).",
        "Ask publishers to correct factual errors; for Wikipedia, use the talk page rather than editing your own article. See " + post("wikipedia-ai-search", "Wikipedia and AI search") + "."
      ),
      h2("3. State the facts clearly on your site"),
      p(
        "A plain-language company facts or “about” page, plus " +
          post("organization-schema-ai-search", "Organization schema") +
          " that matches it, gives systems an authoritative, crawlable reference."
      ),
      h2("4. Give it time and re-check"),
      p(
        "Search-grounded answers can change within days or weeks of sources changing. Knowledge baked into a model's training data changes only with new model versions. Track the questions over time."
      ),
      callout("Make sure AI crawlers can actually read your corrected pages - check with the " + page("/ai-crawler-checker", "AI crawler checker") + "."),
    ],
  },

  {
    slug: "track-chatgpt-traffic-ga4",
    title: "How to Track ChatGPT and AI Referral Traffic in GA4",
    seoTitle: "How to Track ChatGPT Traffic in GA4",
    description:
      "Set up a custom channel group in Google Analytics 4 to separate visits from ChatGPT, Perplexity, Gemini, Copilot and Claude.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["GA4", "ChatGPT traffic", "AI referrals", "analytics"],
    readingTimeMinutes: 3,
    related: ["zero-click-search-ai", "measure-brand-visibility-ai-search", "ai-search-b2b-buyer-research"],
    sections: [
      p(
        "By default GA4 lumps AI assistant visits into “Referral” (or sometimes “Direct”). A custom channel group makes them visible as their own channel."
      ),
      h2("Step 1: Create the channel"),
      ol(
        "In GA4, go to <strong>Admin → Data display → Channel groups</strong>.",
        "Copy the default channel group, then <strong>Add new channel</strong> called “AI assistants”.",
        "Set the condition: <em>Source</em> matches regex (below).",
        "Drag the new channel <strong>above Referral</strong> - channel rules are evaluated in order."
      ),
      code("text", "^(chatgpt\\.com|chat\\.openai\\.com|perplexity\\.ai|www\\.perplexity\\.ai|gemini\\.google\\.com|copilot\\.microsoft\\.com|claude\\.ai)$|utm_source=chatgpt"),
      p(
        "ChatGPT adds <code>utm_source=chatgpt.com</code> to many outbound links, so sessions often show the source <code>chatgpt.com</code> even when the referrer is stripped."
      ),
      h2("Step 2: Read it with care"),
      ul(
        "This captures clicks, not mentions. Many AI-influenced journeys end without a click - see " + post("zero-click-search-ai", "zero-click search") + ".",
        "Some app traffic arrives without a referrer and shows as Direct.",
        "Look at landing pages and conversions, not just sessions - AI referrals often arrive later in the buying journey."
      ),
      callout(
        "Pair referral data with direct sampling of AI answers - see " +
          post("measure-brand-visibility-ai-search", "how to measure brand visibility across AI search") +
          "."
      ),
    ],
  },

  {
    slug: "zero-click-search-ai",
    title: "What Is Zero-Click Search and How Does AI Make It Worse?",
    seoTitle: "Zero-Click Search and AI: What Marketers Need to Know",
    description:
      "Zero-click searches end without a visit to any website. How AI summaries increase them, and what that means for measuring and earning visibility.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["zero-click search", "AI Overviews", "organic traffic"],
    readingTimeMinutes: 3,
    related: ["track-chatgpt-traffic-ga4", "what-is-ai-search-visibility", "ai-search-vs-traditional-seo"],
    sections: [
      p(
        "A <strong>zero-click search</strong> is one where the user gets what they need on the results page - or in an AI answer - and doesn't visit any website."
      ),
      h2("AI summaries increase it"),
      p(
        "A 2025 " +
          ext(
            "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
            "Pew Research Center analysis"
          ) +
          " of real browsing data found that Google users clicked a traditional result in 8% of visits when an AI summary appeared, compared with 15% when it didn't. Clicks on links inside the summary itself were rare."
      ),
      h2("What it means for marketers"),
      ul(
        "<strong>Traffic is a lagging, partial signal.</strong> You can be influential in an answer and get no visit.",
        "<strong>Being named matters more.</strong> If the answer is the destination, your goal is to be in it, described accurately. See " + post("what-is-ai-search-visibility", "what AI search visibility is") + ".",
        "<strong>Measure differently.</strong> Add AI answer sampling and self-reported attribution alongside sessions. See " + post("track-chatgpt-traffic-ga4", "tracking AI traffic in GA4") + "."
      ),
      callout(
        "The clicks that do happen tend to be more considered. Make sure the pages they land on are fast, specific and crawlable - start with a " +
          page("/ai-website-audit", "free AI website audit") +
          "."
      ),
    ],
  },

  {
    slug: "what-is-answer-engine-optimization",
    title: "What Is Answer Engine Optimization (AEO)? A Short Definition",
    seoTitle: "What Is AEO? Answer Engine Optimization in 2 Minutes",
    description:
      "Answer engine optimization (AEO) is the practice of making content easy for AI assistants and answer engines to find, understand and quote. A short definition with examples.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["AEO", "answer engine optimization", "definition"],
    readingTimeMinutes: 2,
    related: ["geo-vs-aeo-vs-ai-seo", "geo-checklist", "optimize-for-ai-search"],
    sections: [
      p(
        "<strong>Answer engine optimization (AEO)</strong> is the practice of making your content easy for answer engines - AI assistants, AI search features and voice assistants - to retrieve, understand and use as the answer to a question, ideally with attribution to you."
      ),
      h2("What AEO work looks like"),
      ul(
        "Allowing the search agents of AI platforms to crawl your site.",
        "Writing pages that answer specific questions directly and clearly.",
        "Using headings, lists and tables that make answers easy to extract.",
        "Adding accurate structured data that describes your organisation and content.",
        "Keeping facts consistent across your site and third-party sources."
      ),
      h2("AEO vs SEO vs GEO"),
      p(
        "AEO overlaps heavily with SEO and with generative engine optimization (GEO). The terms differ more in emphasis than in substance. See " +
          post("geo-vs-aeo-vs-ai-seo", "GEO vs AEO vs AI SEO") +
          " for where each came from."
      ),
      callout(
        "Check your site's AEO foundations with the " +
          page("/aeo-checker", "AEO checker") +
          ", then work through the " +
          post("geo-checklist", "GEO checklist") +
          "."
      ),
    ],
  },

  {
    slug: "geo-checklist",
    title: "GEO Checklist: 15 Checks for Generative Engine Optimization",
    seoTitle: "GEO Checklist: 15 Generative Engine Optimization Checks",
    description:
      "A one-page checklist for generative engine optimization covering access, rendering, content, structure, schema and corroboration.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["GEO checklist", "generative engine optimization", "AEO", "checklist"],
    readingTimeMinutes: 3,
    related: ["generative-engine-optimization-guide", "what-is-answer-engine-optimization", "ai-crawlability-guide-2025"],
    sections: [
      p(
        "A condensed version of our " +
          post("generative-engine-optimization-guide", "practical GEO guide") +
          ". Work through it top to bottom - access problems make everything below them irrelevant."
      ),
      h2("Access"),
      ol(
        "AI search agents (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot) are allowed in robots.txt. " + post("allow-ai-crawlers-robots-txt", "Template") + ".",
        "The CDN/WAF doesn't block or challenge them. " + post("cloudflare-blocking-ai-crawlers", "How to check") + ".",
        "Key pages return 200 quickly, without redirect chains.",
        "Training-crawler decisions are deliberate and documented."
      ),
      h2("Rendering and indexing"),
      ol(
        "Main content is in server-rendered HTML. " + post("do-ai-crawlers-render-javascript", "Why") + ".",
        "Pages are indexed in Google and Bing.",
        "A clean XML sitemap with accurate lastmod is referenced in robots.txt."
      ),
      h2("Content"),
      ol(
        "Each important page answers one clear question or covers one topic. " + post("write-content-ai-can-quote", "How") + ".",
        "Facts are specific: who you serve, where, certifications, integrations, prices where possible.",
        "Key content isn't locked in PDFs, images or gated forms. " + post("gated-content-ai-search", "Gated content") + ".",
        "Pages show a visible updated date and are kept current."
      ),
      h2("Structure and corroboration"),
      ol(
        "Organization schema matches visible facts. " + post("organization-schema-ai-search", "Guide") + ".",
        "Descriptive headings and internal links connect related topics.",
        "Facts are consistent across directories, reviews and profiles.",
        "You track a set of buyer questions across AI platforms over time. " + post("measure-brand-visibility-ai-search", "Method") + "."
      ),
      callout("Checks 1-3, 5, 7 and 12 are tested automatically by the " + page("/geo-checker", "GEO checker") + "."),
    ],
  },

  {
    slug: "faq-schema-ai-search",
    title: "Does FAQ Schema Help in AI Search?",
    description:
      "FAQ rich results are now limited in Google, but FAQ content still helps answer engines. When FAQPage markup is worth adding and when it isn't.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CONTENT,
    tags: ["FAQ schema", "FAQPage", "structured data", "AEO"],
    readingTimeMinutes: 2,
    related: ["does-structured-data-help-chatgpt", "write-content-ai-can-quote", "json-ld-structured-data"],
    sections: [
      p(
        "Since August 2023, Google shows FAQ rich results only for well-known, authoritative government and health websites. For most sites, FAQPage markup no longer produces a visual result in Google Search."
      ),
      h2("Is it still worth adding?"),
      ul(
        "<strong>The FAQ content itself is valuable.</strong> Clear question-and-answer pairs on the page are easy for answer engines to match and quote - that's true with or without markup.",
        "<strong>The markup is cheap and harmless</strong> if it exactly matches visible content. It gives machines an unambiguous structure.",
        "<strong>No AI platform has confirmed</strong> that FAQPage markup increases citation."
      ),
      h2("Do it properly"),
      ul(
        "Only mark up questions and answers that are visible on the page.",
        "Write real questions your buyers ask, not keyword variations.",
        "Keep answers self-contained - a sentence or two that makes sense out of context."
      ),
      callout(
        "Bigger picture: " +
          post("does-structured-data-help-chatgpt", "does structured data help you appear in ChatGPT?") +
          "."
      ),
      ...sources(SRC.sdPolicies),
    ],
  },

  {
    slug: "organization-schema-ai-search",
    title: "Organization Schema: Help AI Describe Your Company Correctly",
    seoTitle: "Organization Schema for AI Search: A Short Guide",
    description:
      "How to add Organization structured data that gives AI systems an unambiguous, consistent description of your company, with a JSON-LD example.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CONTENT,
    tags: ["Organization schema", "JSON-LD", "brand facts", "structured data"],
    readingTimeMinutes: 3,
    related: ["chatgpt-wrong-information-about-company", "ai-search-local-business", "json-ld-structured-data"],
    sections: [
      p(
        "Organization markup describes who you are in machine-readable form: name, logo, URL, contact details and links to your official profiles. It's one of the simplest ways to reduce ambiguity about your brand."
      ),
      h2("Example"),
      code(
        "json",
        `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Co",
  "legalName": "Example Co GmbH",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/logo.png",
  "description": "Inventory software for mid-size manufacturers in Europe.",
  "foundingDate": "2014",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Berlin",
    "addressCountry": "DE"
  },
  "sameAs": [
    "https://www.linkedin.com/company/example-co",
    "https://www.wikidata.org/wiki/Q000000"
  ]
}`
      ),
      h2("Tips"),
      ul(
        "Put it on your home page or About page - one canonical definition.",
        "Use <code>sameAs</code> to link official profiles; this helps systems connect mentions of you across the web.",
        "Keep every value identical to what's visible on your site and in third-party profiles.",
        "Use a more specific type where one fits (for example <code>Corporation</code>, or a local business type - see " + post("ai-search-local-business", "AI search for local businesses") + ")."
      ),
      callout(
        "Inconsistent facts are a common cause of AI errors - see " +
          post("chatgpt-wrong-information-about-company", "what to do when ChatGPT gets your facts wrong") +
          "."
      ),
      ...sources(SRC.schemaOrg, SRC.sdPolicies),
    ],
  },

  {
    slug: "does-structured-data-help-chatgpt",
    title: "Does Structured Data Help You Appear in ChatGPT?",
    description:
      "There's no confirmation that schema markup directly boosts ChatGPT visibility. Why it's still worth doing, and where it demonstrably helps.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CONTENT,
    tags: ["structured data", "schema markup", "ChatGPT", "JSON-LD"],
    readingTimeMinutes: 2,
    related: ["organization-schema-ai-search", "faq-schema-ai-search", "json-ld-structured-data"],
    sections: [
      p(
        "<strong>Honest answer: it's not confirmed.</strong> OpenAI, Anthropic and Perplexity haven't documented structured data as a factor in choosing sources. Claims that schema “gets you into ChatGPT” go beyond the evidence."
      ),
      h2("Why it's still worth doing"),
      ul(
        "<strong>Google uses it.</strong> Structured data powers rich results and helps Google understand pages - and Google's index feeds AI Overviews and AI Mode.",
        "<strong>It removes ambiguity.</strong> Product, Organization and Article markup state facts in a form any parser can read.",
        "<strong>Shopping surfaces use product data.</strong> AI shopping features rely heavily on structured product information. See " + post("ai-search-ecommerce-product-pages", "AI search for ecommerce") + ".",
        "<strong>It's cheap.</strong> Most CMSs and frameworks can generate it from existing data."
      ),
      h2("Priorities"),
      ol(
        post("organization-schema-ai-search", "Organization") + " on the home or About page.",
        "Product / SoftwareApplication / Service on offer pages.",
        "Article / BlogPosting with dates and author on content.",
        "BreadcrumbList for site structure."
      ),
      callout("Implementation details: " + post("json-ld-structured-data", "JSON-LD and structured data guide") + "."),
      ...sources(SRC.sdPolicies),
    ],
  },

  {
    slug: "write-content-ai-can-quote",
    title: "How to Write Content AI Assistants Can Quote",
    description:
      "Practical writing patterns that make content easy for AI systems to extract and cite: answer-first sections, specifics, self-contained passages.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CONTENT,
    tags: ["content writing", "AEO", "AI citations", "content structure"],
    readingTimeMinutes: 3,
    related: ["get-cited-in-ai-answers", "how-to-get-cited-by-perplexity", "faq-schema-ai-search"],
    sections: [
      p(
        "AI systems retrieve passages, not whole pages. Content that's easy to quote tends to share a few traits."
      ),
      h2("1. Lead with the answer"),
      p(
        "Put a one- or two-sentence direct answer immediately under each heading, then explain. “Yes - OAI-SearchBot is separate from GPTBot” beats three paragraphs of background."
      ),
      h2("2. Make passages self-contained"),
      p(
        "Avoid “as mentioned above” or “this”. A passage lifted out of context should still name its subject and make sense."
      ),
      h2("3. Use headings that match questions"),
      p("“How long does implementation take?” is more matchable than “Our approach”."),
      h2("4. Be specific"),
      ul(
        "Numbers with units and dates.",
        "Named standards, certifications, integrations and regions.",
        "Clear comparisons: “X supports A and B; Y supports only A.”"
      ),
      h2("5. Use lists and tables for structured facts"),
      p("Specs, steps and comparisons are easier to extract from a list or table than from prose."),
      h2("6. Show freshness and authorship"),
      p("A visible updated date and a named author or team help both people and systems judge reliability."),
      callout(
        "Good writing can't help if crawlers can't reach it. Check access with the " +
          page("/ai-visibility-checker", "AI visibility checker") +
          ", then read " +
          post("get-cited-in-ai-answers", "how to get your brand cited in AI answers") +
          "."
      ),
    ],
  },

  {
    slug: "domain-authority-ai-search",
    title: "Does Domain Authority Matter in AI Search?",
    description:
      "Third-party 'domain authority' scores aren't used by AI platforms, but authority still matters. What reputation signals AI answers seem to reflect.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["domain authority", "backlinks", "AI search", "authority"],
    readingTimeMinutes: 2,
    related: ["reddit-ai-search", "wikipedia-ai-search", "ai-search-vs-traditional-seo"],
    sections: [
      p(
        "Metrics like Domain Authority or Domain Rating are third-party SEO tool scores. No AI platform uses them. But the thing they try to approximate - how much the rest of the web trusts and references you - still matters."
      ),
      h2("Why authority still counts"),
      ul(
        "<strong>Search-grounded answers inherit search ranking.</strong> AI Overviews, AI Mode and Copilot draw on search indexes where links and reputation matter.",
        "<strong>Corroboration.</strong> Systems are more likely to repeat facts that several independent sources agree on.",
        "<strong>Training data.</strong> Brands mentioned frequently in reputable sources are better represented in models' background knowledge."
      ),
      h2("What builds it"),
      ul(
        "Coverage in trade media, analyst reports and industry associations.",
        "Genuine reviews on the platforms your buyers use.",
        "Being discussed in communities - see " + post("reddit-ai-search", "why Reddit shows up in AI answers") + ".",
        "Original research or data others cite."
      ),
      callout(
        "Authority amplifies a site that is already accessible. Check the foundations with the " +
          page("/ai-search-readiness", "AI search readiness assessment") +
          "."
      ),
    ],
  },

  {
    slug: "reddit-ai-search",
    title: "Why Reddit and Forums Show Up in AI Answers",
    description:
      "AI answers frequently cite Reddit and community forums. Why that happens, and how brands can participate without damaging trust.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["Reddit", "forums", "AI citations", "community marketing"],
    readingTimeMinutes: 3,
    related: ["domain-authority-ai-search", "wikipedia-ai-search", "how-to-show-up-in-chatgpt-search"],
    sections: [
      p(
        "Ask an assistant for honest product recommendations and Reddit threads often appear among the sources. Several things contribute."
      ),
      h2("Why"),
      ul(
        "<strong>Data partnerships.</strong> In 2024 Reddit announced data agreements with both Google and OpenAI.",
        "<strong>Search visibility.</strong> Reddit and other forums rank prominently in Google for many comparison and “best X” queries, and search-grounded answers inherit that.",
        "<strong>Format.</strong> Threads are real questions with many first-hand answers - exactly the shape of a comparison query."
      ),
      h2("What brands can do"),
      ul(
        "<strong>Monitor</strong> threads about your category and brand. What's said there may be repeated in AI answers.",
        "<strong>Participate openly.</strong> Answer as an identified employee, follow each community's rules, and help rather than pitch.",
        "<strong>Fix the underlying issue.</strong> If threads repeat a real complaint, addressing it will do more than any reply.",
        "<strong>Don't astroturf.</strong> Fake accounts get found out, damage trust and break platform rules."
      ),
      callout(
        "Community presence is one input into " +
          post("what-is-ai-search-visibility", "AI search visibility") +
          ". Your own site still needs to be the clearest source of facts about you."
      ),
    ],
  },

  {
    slug: "wikipedia-ai-search",
    title: "Does Your Brand Need a Wikipedia Page for AI Search?",
    description:
      "Wikipedia is a heavily used source for AI systems, but not every company qualifies for a page. What to do instead, and what not to do.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["Wikipedia", "Wikidata", "brand entity", "AI search"],
    readingTimeMinutes: 3,
    related: ["organization-schema-ai-search", "chatgpt-wrong-information-about-company", "domain-authority-ai-search"],
    sections: [
      p(
        "Wikipedia is one of the most widely used sources in language model training data and frequently appears in AI answers. A neutral, accurate article helps. But you can't simply create one."
      ),
      h2("The rules"),
      ul(
        "<strong>Notability.</strong> A company needs significant coverage in reliable, independent sources. Press releases and your own site don't count.",
        "<strong>Conflict of interest.</strong> Wikipedia strongly discourages editing articles about your own company. Paid editing must be disclosed.",
        "<strong>Neutrality.</strong> Articles aren't marketing; promotional drafts are usually rejected or deleted."
      ),
      h2("If you have an article"),
      p(
        "Watch it for errors. Propose corrections on the article's talk page with reliable sources, rather than editing directly. See " +
          post("chatgpt-wrong-information-about-company", "fixing wrong facts in AI answers") +
          "."
      ),
      h2("If you don't qualify"),
      ul(
        "Consider a <strong>Wikidata</strong> item, which has a lower bar and is a structured source many systems use - but follow its notability rules too.",
        "Publish clear facts on your own site with " + post("organization-schema-ai-search", "Organization schema") + " and link official profiles with <code>sameAs</code>.",
        "Earn the independent coverage that would eventually make you notable."
      ),
    ],
  },

  {
    slug: "ai-search-ecommerce-product-pages",
    title: "AI Search for Ecommerce: Product Pages ChatGPT Can Read",
    description:
      "AI assistants now recommend products. How to make product pages and feeds readable by AI search: rendering, product data, reviews and crawler access.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["ecommerce", "product pages", "AI shopping", "Product schema"],
    readingTimeMinutes: 3,
    related: ["does-structured-data-help-chatgpt", "do-ai-crawlers-render-javascript", "rate-limit-ai-crawlers"],
    sections: [
      p(
        "ChatGPT, Perplexity, Google and Copilot all show product recommendations, often with prices, images and merchant links. Getting your products into those answers starts with the same foundations as any page - plus clean product data."
      ),
      h2("Checklist"),
      ul(
        "<strong>Server-render product details.</strong> Title, price, availability, key specs and description should be in the HTML. See " + post("do-ai-crawlers-render-javascript", "AI crawlers and JavaScript") + ".",
        "<strong>Product structured data</strong> with price, currency, availability, brand, GTIN and reviews where you have them.",
        "<strong>Merchant feeds.</strong> Keep Google Merchant Center current, and check whether AI platforms you care about accept product feeds from merchants - several have launched programmes.",
        "<strong>Allow search agents</strong> but manage load from faceted URLs - see " + post("rate-limit-ai-crawlers", "rate-limiting AI crawlers") + ".",
        "<strong>Specific copy.</strong> “Waterproof to IPX7, 280 g, fits 15-inch laptops” is quotable; “perfect for every adventure” isn't."
      ),
      h2("Reviews matter"),
      p(
        "Product comparisons in AI answers lean on reviews - on your site and on third-party platforms. Encourage genuine reviews and keep them crawlable."
      ),
      callout("Test a product page with the " + page("/", "AI Crawl Test scanner") + " to see what AI crawlers get."),
    ],
  },

  {
    slug: "ai-search-local-business",
    title: "AI Search for Local Businesses: How to Get Recommended",
    description:
      "When people ask AI assistants for a nearby service, what determines who gets named? Practical steps for local businesses and multi-location brands.",
    publishedAt: DATE,
    author: AUTHOR,
    category: VIS,
    tags: ["local SEO", "AI search", "Google Business Profile", "LocalBusiness schema"],
    readingTimeMinutes: 3,
    related: ["organization-schema-ai-search", "microsoft-copilot-visibility", "reddit-ai-search"],
    sections: [
      p(
        "“Best physiotherapist near Indiranagar” or “a reliable freight forwarder in Rotterdam” - local and regional questions are a growing share of AI queries. Answers draw on maps data, business profiles, reviews and websites."
      ),
      h2("Steps"),
      ol(
        "<strong>Complete your business profiles</strong> - Google Business Profile, Bing Places and Apple Business Connect - with accurate categories, hours and service areas.",
        "<strong>Keep name, address and phone identical</strong> across your site, profiles and directories.",
        "<strong>Create a page per location or service area</strong> with real, specific information - not templated text.",
        "<strong>Add LocalBusiness structured data</strong> (or a specific subtype) to each location page. See " + post("organization-schema-ai-search", "Organization schema") + ".",
        "<strong>Earn reviews</strong> and respond to them.",
        "<strong>Allow AI crawlers</strong> - small-business hosting and security plugins sometimes block them by default."
      ),
      callout(
        "Check your site's crawler access and structure with the " + page("/ai-crawler-checker", "AI crawler checker") + "."
      ),
    ],
  },

  {
    slug: "can-ai-search-read-pdfs",
    title: "Can AI Search Read PDFs?",
    description:
      "AI crawlers can fetch text-based PDFs, but PDFs are a weaker format for AI search than HTML. When to keep them, and how to make them readable.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CONTENT,
    tags: ["PDF", "AI crawlers", "content format", "whitepapers"],
    readingTimeMinutes: 2,
    related: ["gated-content-ai-search", "write-content-ai-can-quote", "per-page-markdown-files"],
    sections: [
      p(
        "Mostly, yes - if the PDF contains real text. Google indexes PDFs, and AI crawlers can fetch and extract text from them. Scanned PDFs without a text layer are effectively images and may not be read at all."
      ),
      h2("Why HTML is still better"),
      ul(
        "Multi-column layouts, headers and footnotes often extract in the wrong order.",
        "PDFs usually lack the internal links, metadata and structured data an HTML page has.",
        "Updates are harder, so PDFs go stale.",
        "Large PDFs are expensive to fetch and parse, and may be truncated."
      ),
      h2("If you keep PDFs"),
      ul(
        "Make sure they're text-based and tagged for accessibility.",
        "Set a meaningful document title in the file's properties.",
        "Publish an HTML summary page with the key findings, linking to the PDF.",
        "Don't block them in robots.txt if you want them used."
      ),
      callout(
        "Specs, datasheets and research hidden in PDFs are a common gap for B2B sites. See also " +
          post("gated-content-ai-search", "gated content and AI search") +
          "."
      ),
    ],
  },

  {
    slug: "gated-content-ai-search",
    title: "Gated Content and AI Search: What Gets Lost",
    description:
      "AI crawlers can't fill in forms. How gating whitepapers, specs and pricing affects AI visibility, and a practical middle ground.",
    publishedAt: DATE,
    author: AUTHOR,
    category: CONTENT,
    tags: ["gated content", "lead generation", "AI visibility", "B2B marketing"],
    readingTimeMinutes: 2,
    related: ["can-ai-search-read-pdfs", "ai-search-b2b-buyer-research", "write-content-ai-can-quote"],
    sections: [
      p(
        "AI crawlers don't fill in lead forms. Anything behind a form - whitepapers, research, pricing, datasheets - is invisible to AI search. If those assets contain your best explanations, assistants will answer buyers' questions from someone else's content."
      ),
      h2("A practical middle ground"),
      ul(
        "<strong>Ungate the summary.</strong> Publish the key findings, methodology and headline numbers as a crawlable HTML page; gate the full report or dataset.",
        "<strong>Ungate facts buyers need early.</strong> Capabilities, integrations, compliance, deployment options and how pricing works.",
        "<strong>Gate interaction instead of information.</strong> Calculators, assessments, demos and consultations convert well and don't hide facts.",
        "<strong>Watch for soft gates.</strong> Content loaded only after a cookie banner or login check may also be invisible to crawlers."
      ),
      p(
        "B2B buyers increasingly do early research in AI assistants - see " +
          post("ai-search-b2b-buyer-research", "how AI search is changing B2B buyer research") +
          ". Content that isn't visible at that stage may never be considered."
      ),
    ],
  },

  {
    slug: "what-is-indexnow",
    title: "What Is IndexNow and Does It Help AI Search?",
    description:
      "IndexNow lets you notify participating search engines, including Bing, the moment a URL changes. How it works and why it matters for Copilot.",
    publishedAt: DATE,
    author: AUTHOR,
    category: "Technical",
    tags: ["IndexNow", "Bing", "Copilot", "indexing"],
    readingTimeMinutes: 2,
    related: ["microsoft-copilot-visibility", "xml-sitemaps-ai-search", "technical-seo-ai-search-accessibility"],
    sections: [
      p(
        "<strong>IndexNow</strong> is an open protocol that lets a website tell participating search engines that a URL has been added, updated or deleted, instead of waiting for them to recrawl. Bing, Yandex, Seznam and Naver support it. Google does not."
      ),
      h2("How it works"),
      ol(
        "Generate a key and host it as a text file on your site, for example <code>/abc123.txt</code>.",
        "When a URL changes, send it to an IndexNow endpoint:"
      ),
      code("text", "https://api.indexnow.org/indexnow?url=https://www.example.com/page&key=abc123"),
      p("Participating engines share submissions, so one ping reaches all of them. Many CMSs and CDNs can do this automatically."),
      h2("Why it matters for AI search"),
      p(
        "Microsoft Copilot grounds answers in Bing, so faster Bing indexing means your updates reach Copilot sooner. See " +
          post("microsoft-copilot-visibility", "how to appear in Copilot") +
          "."
      ),
      callout("IndexNow complements, not replaces, your " + post("xml-sitemaps-ai-search", "XML sitemap") + "."),
      ...sources(SRC.indexnow),
    ],
  },
]
