# How to Rate-Limit AI Crawlers Without Blocking Them

> If AI crawlers are straining your servers, rate limiting is often better than blocking. Options from Crawl-delay to CDN rules, and what each crawler honours.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

Heavy crawling can be a real cost, especially for sites with large catalogues or expensive pages. Blocking solves the load problem but also removes you from AI search. Rate limiting is usually the better first move.

## Option 1: Crawl-delay

```text
User-agent: CCBot
Crawl-delay: 10
```

`Crawl-delay` is not part of RFC 9309 and support varies: Google ignores it, Bing and Common Crawl honour it, and other crawlers may or may not. Treat it as a hint.

## Option 2: CDN or WAF rate limits

Set a per-agent rate limit (for example, requests per minute from verified GPTBot IPs) and return `429 Too Many Requests` with a `Retry-After` header when it's exceeded. Well-behaved crawlers back off.

## Option 3: reduce the cost of each request

- Cache HTML at the edge so crawler traffic doesn't hit your origin.
- Make sure faceted navigation and infinite parameter combinations are disallowed or canonicalised - they multiply crawl volume.
- Return `304 Not Modified` for conditional requests.

> Rate-limit training crawlers more aggressively than search agents if you need to prioritise. Identify who's actually costing you with [a log analysis](https://aicrawltest.com/blog/ai-crawlers-in-server-logs).

## Sources

- [RFC 9309 - Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)
- [Common Crawl - CCBot](https://commoncrawl.org/ccbot)

## Related

- [What Is Bytespider?](https://aicrawltest.com/blog/what-is-bytespider.md)
- [How to Find AI Crawler Visits in Your Server Logs](https://aicrawltest.com/blog/ai-crawlers-in-server-logs.md)
- [Is Cloudflare Blocking AI Crawlers on Your Site?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers.md)
