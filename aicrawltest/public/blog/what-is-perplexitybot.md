# What Is PerplexityBot?

> PerplexityBot indexes pages for Perplexity's answer engine; Perplexity-User fetches pages for individual users. How they differ and how to allow them.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

Perplexity documents two agents. **PerplexityBot** is designed to surface and link websites in Perplexity search results; Perplexity says it is not used to crawl content for AI foundation model training. **Perplexity-User** supports user actions - when a user asks a question, it may visit a page to help answer it.

## robots.txt behaviour

- PerplexityBot respects robots.txt. If you block it, your pages are much less likely to be cited.
- Perplexity states that Perplexity-User generally ignores robots.txt, because the fetch was requested by a user.

```text
User-agent: PerplexityBot
Allow: /
```

## Verifying it

Perplexity publishes IP range files for both agents. Because user-agent strings are easy to spoof, check suspicious traffic against those ranges rather than trusting the header - see [how to verify AI crawler requests](https://aicrawltest.com/blog/verify-ai-crawler-requests).

> Want to be cited, not just crawled? Read [how to get cited by Perplexity](https://aicrawltest.com/blog/how-to-get-cited-by-perplexity).

## Sources

- [Perplexity - Perplexity crawlers](https://docs.perplexity.ai/guides/bots)

## Related

- [How to Get Cited by Perplexity](https://aicrawltest.com/blog/how-to-get-cited-by-perplexity.md)
- [What Is ChatGPT-User?](https://aicrawltest.com/blog/what-is-chatgpt-user.md)
- [How to Verify AI Crawler Requests (IP Ranges and Reverse DNS)](https://aicrawltest.com/blog/verify-ai-crawler-requests.md)
