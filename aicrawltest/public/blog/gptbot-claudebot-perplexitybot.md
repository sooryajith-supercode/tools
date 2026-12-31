# Understanding GPTBot, ClaudeBot and PerplexityBot

> Who operates each major AI crawler, what each is used for - training, search or user-triggered fetching - how they treat robots.txt, and how to decide which to allow.

**Published:** December 14, 2026 | **Reading time:** 8 minutes | **Category:** Technical

GPTBot, ClaudeBot and PerplexityBot are the AI crawler names most people know. But each belongs to a family of agents with different purposes, and the purpose - not the company - is what should drive your robots.txt and firewall decisions. This guide summarises what each operator documents. Crawler policies change, so check the linked official pages before acting.

## Three purposes, separate agents

- **Training** - collecting content that may be used to train foundation models.
- **Search** - building the index that the platform’s AI search retrieves from.
- **User-triggered** - fetching a specific page because a user asked the assistant to.

Blocking training does not have to mean blocking search. Most visibility problems come from rules that block both by accident.

## OpenAI

- **GPTBot** - training. Disallowing it indicates your content should not be used to train OpenAI’s foundation models.
- **OAI-SearchBot** - ChatGPT search. Sites that opt out are not shown in ChatGPT search answers, though they can still appear as navigational links.
- **ChatGPT-User** - user-initiated actions in ChatGPT and custom GPTs. Not used for automatic crawling or to decide search inclusion; OpenAI says robots.txt rules may not apply.
- **OAI-AdsBot** - visits only pages submitted as ChatGPT ads, to validate them.

OpenAI publishes IP ranges for each agent and says robots.txt changes take about 24 hours to take effect.

## Anthropic

- **ClaudeBot** - collects web content that could contribute to model training. Blocking it signals that your content should be excluded from training data.
- **Claude-SearchBot** - improves search result quality for Claude users. Anthropic says blocking it may reduce your visibility and accuracy in user search results.
- **Claude-User** - fetches pages when Claude users ask questions. Anthropic says disabling it may reduce visibility for user-directed web search.

Anthropic says its bots honour robots.txt and supports the non-standard `Crawl-delay` directive. It notes that blocking by IP address may not work reliably. The older `anthropic-ai` and `Claude-Web` tokens are no longer listed in its documentation; rules naming only those tokens may not have the effect you intend.

## Perplexity

- **PerplexityBot** - surfaces and links websites in Perplexity’s search results. Perplexity says it is not used to crawl content for training foundation models.
- **Perplexity-User** - supports user actions; when a user requests a page, this fetcher generally ignores robots.txt rules.

Perplexity publishes IP ranges and says changes may take up to 24 hours to apply.

## Google and Microsoft

Google does not run a separate AI crawler. Its AI features in Search use the index built by Googlebot. `Google-Extended` is a robots.txt token that controls use of crawled content for Gemini model training and for grounding outside Search; Google states it does not affect inclusion or ranking in Google Search. Microsoft Copilot’s web answers are grounded in Bing’s index, built by Bingbot.

## How to decide what to allow

1. **Do you want to appear in AI search answers?** Allow the search agents: OAI-SearchBot, Claude-SearchBot, PerplexityBot (and keep Googlebot and Bingbot allowed).
2. **Do you accept use for model training?** This is a legal and commercial decision. Allow or disallow GPTBot, ClaudeBot and Google-Extended accordingly.
3. **How will you handle user-triggered agents?** They act on behalf of a person who asked about your page. Blocking them at the firewall prevents assistants from reading pages users share.
4. **Align the firewall with robots.txt.** Allowed agents should not be challenged. Verify by IP, not user-agent string alone.

> Allowing an agent makes your content available; it doesn’t guarantee you will be cited. Check what your current configuration actually does with the [AI crawler checker](https://aicrawltest.com/ai-crawler-checker), and see [how to check whether ChatGPT can crawl your website](https://aicrawltest.com/blog/check-if-chatgpt-can-crawl-your-website) for log-based verification.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Anthropic - Does Anthropic crawl data from the web, and how can site owners block the crawler?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity - Perplexity crawlers](https://docs.perplexity.ai/guides/bots)
- [Google - Google-Extended](https://developers.google.com/crawling/docs/google-extended)
- [Google - Common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)

---

*Canonical: https://aicrawltest.com/blog/gptbot-claudebot-perplexitybot*
