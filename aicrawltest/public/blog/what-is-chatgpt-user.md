# What Is ChatGPT-User?

> ChatGPT-User is the agent OpenAI uses when a person asks ChatGPT to visit a page. How it differs from GPTBot and OAI-SearchBot, and why blocking it has side effects.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

**ChatGPT-User** is the user agent OpenAI uses for actions taken on behalf of a user - for example when someone pastes your URL into ChatGPT, or when a custom GPT calls out to a page. It is not an automatic crawler that discovers the web, and OpenAI says it is not used to decide whether content appears in search.

## robots.txt and user-triggered agents

Because these requests are initiated by a person, OpenAI's documentation notes that robots.txt rules may not apply to them. Perplexity says the same about its own user-triggered agent, Perplexity-User. Treat these agents more like a browser acting for a human than like a crawler.

## Why blocking it is usually a mistake

- Late-stage buyers paste vendor documentation, pricing pages and security pages into assistants to summarise or compare them.
- If those fetches fail, the assistant answers from whatever else it can find - often third-party descriptions of you.
- Firewall rules that block it also tend to block legitimate browser traffic from the same networks.

For the bigger picture, see [how AI search is changing B2B buyer research](https://aicrawltest.com/blog/ai-search-b2b-buyer-research).

> Other operators have equivalents: [Claude-User](https://aicrawltest.com/blog/what-is-claudebot) for Anthropic and [Perplexity-User](https://aicrawltest.com/blog/what-is-perplexitybot) for Perplexity.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Perplexity - Perplexity crawlers](https://docs.perplexity.ai/guides/bots)

## Related

- [What Is OAI-SearchBot?](https://aicrawltest.com/blog/what-is-oai-searchbot.md)
- [How to Block GPTBot (and When You Shouldn't)](https://aicrawltest.com/blog/how-to-block-gptbot.md)
- [AI Crawler User-Agent List (2026)](https://aicrawltest.com/blog/ai-crawler-user-agent-list.md)
