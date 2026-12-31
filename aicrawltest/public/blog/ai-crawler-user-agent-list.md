# AI Crawler User-Agent List (2026)

> A reference list of AI crawler and agent user agents - OpenAI, Anthropic, Perplexity, Google, Apple, Common Crawl, ByteDance and others - grouped by purpose.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

AI companies increasingly separate their agents by purpose. Deciding per purpose - training, search, user-triggered - is the simplest way to write a robots.txt policy you can defend.

## Search and answer engines

- `OAI-SearchBot` - OpenAI, ChatGPT search. See [OAI-SearchBot](https://aicrawltest.com/blog/what-is-oai-searchbot).
- `Claude-SearchBot` - Anthropic, Claude search. See [Anthropic's crawlers](https://aicrawltest.com/blog/what-is-claudebot).
- `PerplexityBot` - Perplexity search index. See [PerplexityBot](https://aicrawltest.com/blog/what-is-perplexitybot).
- `Googlebot` - Google Search, including AI Overviews and AI Mode.
- `Bingbot` - Bing, which also underpins Microsoft Copilot. See [Copilot visibility](https://aicrawltest.com/blog/microsoft-copilot-visibility).
- `Applebot` - Apple search features (Spotlight, Siri, Safari).

## User-triggered fetchers

- `ChatGPT-User` - OpenAI. See [ChatGPT-User](https://aicrawltest.com/blog/what-is-chatgpt-user).
- `Claude-User` - Anthropic.
- `Perplexity-User` - Perplexity.

## Model training

- `GPTBot` - OpenAI. See [how to block GPTBot](https://aicrawltest.com/blog/how-to-block-gptbot).
- `ClaudeBot` - Anthropic.
- `Google-Extended` - Google usage token (not a crawler). See [Google-Extended](https://aicrawltest.com/blog/what-is-google-extended).
- `Applebot-Extended` - Apple usage token (not a crawler). See [Applebot-Extended](https://aicrawltest.com/blog/what-is-applebot-extended).
- `CCBot` - Common Crawl. See [CCBot](https://aicrawltest.com/blog/what-is-ccbot).
- `Bytespider` - ByteDance. See [Bytespider](https://aicrawltest.com/blog/what-is-bytespider).
- `Meta-ExternalAgent` - Meta.

> User agents change. Always confirm against each operator's current documentation, and test your configuration with the [AI crawler checker](https://aicrawltest.com/ai-crawler-checker).

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Anthropic - Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity - Perplexity crawlers](https://docs.perplexity.ai/guides/bots)
- [Google - Google's common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)

## Related

- [How to Allow AI Crawlers in robots.txt](https://aicrawltest.com/blog/allow-ai-crawlers-robots-txt.md)
- [Understanding GPTBot, ClaudeBot and PerplexityBot](https://aicrawltest.com/blog/gptbot-claudebot-perplexitybot.md)
- [How to Find AI Crawler Visits in Your Server Logs](https://aicrawltest.com/blog/ai-crawlers-in-server-logs.md)
