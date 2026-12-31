# What Is Bytespider?

> Bytespider is ByteDance's web crawler. Why it shows up heavily in logs, why robots.txt alone may not stop it, and how site owners handle it.

**Published:** December 15, 2026 | **Reading time:** 2 minutes | **Category:** AI Crawlers

**Bytespider** is a crawler operated by ByteDance, the company behind TikTok. It is widely associated with collecting data for AI models and has at times been one of the highest-volume crawlers seen by CDNs.

## Does it respect robots.txt?

Site operators and bot-management vendors have repeatedly reported Bytespider traffic continuing after a robots.txt disallow. Add the rule anyway - it states your policy - but don't rely on it alone:

```text
User-agent: Bytespider
Disallow: /
```

## Enforcing a block

- Use a CDN or WAF rule matching the user agent, or your provider's managed AI-crawler category.
- Rate-limit rather than block if you are unsure - see [how to rate-limit AI crawlers](https://aicrawltest.com/blog/rate-limit-ai-crawlers).
- Watch your logs to confirm the rule works - see [finding AI crawlers in server logs](https://aicrawltest.com/blog/ai-crawlers-in-server-logs).

> Be careful that a broad “block AI bots” rule aimed at Bytespider doesn't also catch the search agents you want. See [is Cloudflare blocking AI crawlers on your site?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers).

## Related

- [How to Rate-Limit AI Crawlers Without Blocking Them](https://aicrawltest.com/blog/rate-limit-ai-crawlers.md)
- [How to Find AI Crawler Visits in Your Server Logs](https://aicrawltest.com/blog/ai-crawlers-in-server-logs.md)
- [Is Cloudflare Blocking AI Crawlers on Your Site?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers.md)
