# How to Show Up in ChatGPT Search

> The practical requirements for appearing in ChatGPT search answers: crawler access, indexable pages, clear content and corroboration.

**Published:** December 15, 2026 | **Reading time:** 4 minutes | **Category:** AI Search Visibility

OpenAI doesn't publish a ranking algorithm for ChatGPT search, and nobody can guarantee inclusion. But the prerequisites are clear, and most sites that are missing fail one of them.

## 1. Let OAI-SearchBot in

OpenAI's documentation says to allow OAI-SearchBot if you want to appear in ChatGPT search. Check robots.txt *and* your CDN or WAF. See [what OAI-SearchBot is](https://aicrawltest.com/blog/what-is-oai-searchbot) and [is Cloudflare blocking AI crawlers?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers).

## 2. Serve content in the HTML

Key text should be in the server-rendered HTML, not injected by JavaScript. See [do AI crawlers render JavaScript?](https://aicrawltest.com/blog/do-ai-crawlers-render-javascript).

## 3. Be indexable in traditional search, too

ChatGPT search draws on third-party search providers as well as OpenAI's own crawling. Pages that are well indexed in Bing and Google have more routes into answers. See [how to appear in Copilot](https://aicrawltest.com/blog/microsoft-copilot-visibility) for the Bing side.

## 4. Answer the question directly

Pages that state a clear, specific answer near the top of a section are easier to quote. See [how to write content AI assistants can quote](https://aicrawltest.com/blog/write-content-ai-can-quote).

## 5. Be corroborated elsewhere

Assistants weigh what multiple sources say. Consistent facts across your site, review platforms, directories, media and communities make you more likely to be named. See [why Reddit and forums show up in AI answers](https://aicrawltest.com/blog/reddit-ai-search).

> Start with access: the [AI visibility checker](https://aicrawltest.com/ai-visibility-checker) runs 20+ readiness checks, including OAI-SearchBot access.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)

## Related

- [Why Isn't My Website Showing Up in ChatGPT?](https://aicrawltest.com/blog/why-website-not-showing-in-chatgpt.md)
- [What Is OAI-SearchBot?](https://aicrawltest.com/blog/what-is-oai-searchbot.md)
- [How to Optimise Your Website for ChatGPT, Gemini and Perplexity](https://aicrawltest.com/blog/optimize-for-chatgpt-gemini-perplexity.md)
