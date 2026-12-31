# How to Optimise Your Website for ChatGPT, Gemini and Perplexity

> Each AI platform retrieves web content differently. A platform-by-platform guide to what ChatGPT, Gemini and Google AI Overviews, and Perplexity need from your website - and what they have in common.

**Published:** December 14, 2026 | **Reading time:** 8 minutes | **Category:** GEO & AEO

General advice on AI search optimisation - clear structure, direct answers, structured data - is covered in [how to optimise your website for AI search engines](https://aicrawltest.com/blog/optimize-for-ai-search). This article answers a narrower question: what does each major platform need from your website in order to retrieve your content, and where do they differ?

## ChatGPT

### How it retrieves content

When ChatGPT searches the web, it draws on OpenAI’s own crawler, `OAI-SearchBot`, together with third-party search providers. When a user asks ChatGPT to open a specific page, it fetches it with `ChatGPT-User`. `GPTBot` collects content that may be used for model training and is separate from search.

### What it needs from your site

- Allow `OAI-SearchBot` in robots.txt. OpenAI says sites that opt out will not be shown in ChatGPT search answers, though they can still appear as navigational links.
- Allow OpenAI’s published IP ranges through your firewall if you use allowlists.
- Make sure content is present in the raw HTML.
- Expect about 24 hours for robots.txt changes to take effect.

You can allow OAI-SearchBot while disallowing GPTBot; OpenAI documents that the two are controlled independently.

## Gemini and Google AI Overviews / AI Mode

### How it retrieves content

Google’s AI features in Search - AI Overviews and AI Mode - use Google’s search index, which is built by Googlebot. There is no separate AI crawler to allow. `Google-Extended` is a robots.txt control token, not a crawler: it governs whether content Google crawls is used to train Gemini models and for grounding outside Search. Google states that it does not affect inclusion or ranking in Google Search.

### What it needs from your site

- Standard SEO eligibility: the page must be indexed and eligible to be shown with a snippet. `nosnippet` and restrictive `max-snippet` settings limit this.
- No special files or markup: Google says you don’t need llms.txt, special schema or Markdown versions to appear in its AI features.
- Google Search Console provides a control for whether content is used in Search’s generative AI features.
- Googlebot renders JavaScript, but server-rendered content remains more robust.

## Perplexity

### How it retrieves content

Perplexity builds its search index with `PerplexityBot`, which it says is used to surface and link websites in results and not to train foundation models. `Perplexity-User` fetches pages when a user asks for them and, according to Perplexity, generally ignores robots.txt because the request is user-initiated.

### What it needs from your site

- Allow `PerplexityBot` in robots.txt and its published IP ranges through your firewall.
- Allow up to 24 hours for changes to take effect.
- Perplexity shows sources prominently, so clear titles and descriptive headings directly affect how your page is presented.

## Microsoft Copilot and Claude

Copilot’s web answers are grounded in Bing, so Bing indexing and the [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a) apply. For Claude, Anthropic documents `Claude-SearchBot` for search quality and `Claude-User` for user-directed fetches, and says disabling them may reduce visibility in Claude’s search results.

## What all platforms have in common

1. **Access.** Each needs its crawler (or Googlebot/Bingbot) to reach your pages without blocks or challenges.
2. **Content in HTML.** Server-rendered text works for every platform; client-side-only content does not.
3. **Clear structure.** Descriptive headings and self-contained passages help every system extract the right information.
4. **Accurate metadata.** Titles and descriptions often shape how sources are presented.
5. **Authority.** All platforms favour sources that are credible and corroborated.

> **A common mistake:** blocking “AI bots” wholesale at the CDN to stop training, which also blocks OAI-SearchBot, Claude-SearchBot and PerplexityBot. Check what your rules actually do with the [AI crawler checker](https://aicrawltest.com/ai-crawler-checker).

Optimising for these platforms improves eligibility; it doesn’t guarantee that any of them will cite you. Run a [free readiness check](https://aicrawltest.com/#assess) to confirm the foundations are in place.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Google Search Central - AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google - Google-Extended](https://developers.google.com/crawling/docs/google-extended)
- [Perplexity - Perplexity crawlers](https://docs.perplexity.ai/guides/bots)
- [Anthropic - Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)

---

*Canonical: https://aicrawltest.com/blog/optimize-for-chatgpt-gemini-perplexity*
