# How to Verify AI Crawler Requests (IP Ranges and Reverse DNS)

> User agents are easy to fake. How to confirm a request really came from GPTBot, OAI-SearchBot, PerplexityBot or Googlebot using published IP ranges and DNS.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

Anyone can send `User-Agent: GPTBot`. Scrapers routinely impersonate well-known crawlers to get past filters. Before you allow-list, block or analyse AI traffic, check that it's genuine.

## Method 1: published IP ranges

- **OpenAI** publishes JSON files of IP ranges for GPTBot, OAI-SearchBot and ChatGPT-User, linked from its crawler documentation.
- **Perplexity** publishes IP range files for PerplexityBot and Perplexity-User.
- **Google** publishes IP range files for its common crawlers, special-case crawlers and user-triggered fetchers.

Fetch these lists on a schedule and match the request's source IP against them. Lists change, so don't hard-code them.

## Method 2: reverse and forward DNS

For Googlebot and Applebot, the documented method is a two-step DNS check:

```bash
host 66.249.66.1
# 1.66.249.66.in-addr.arpa domain name pointer crawl-66-249-66-1.googlebot.com.
host crawl-66-249-66-1.googlebot.com
# crawl-66-249-66-1.googlebot.com has address 66.249.66.1
```

The reverse lookup must resolve to the operator's domain, and the forward lookup must return the original IP.

## Method 3: let your CDN do it

Most CDNs maintain a verified-bot list. Rules written against “verified bot” categories are safer than rules written against user-agent strings.

> Once you can tell real from fake, [analyse AI crawler traffic in your logs](https://aicrawltest.com/blog/ai-crawlers-in-server-logs) with confidence.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Perplexity - Perplexity crawlers](https://docs.perplexity.ai/guides/bots)
- [Google - Google's common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)

## Related

- [How to Find AI Crawler Visits in Your Server Logs](https://aicrawltest.com/blog/ai-crawlers-in-server-logs.md)
- [How to Rate-Limit AI Crawlers Without Blocking Them](https://aicrawltest.com/blog/rate-limit-ai-crawlers.md)
- [Is Cloudflare Blocking AI Crawlers on Your Site?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers.md)
