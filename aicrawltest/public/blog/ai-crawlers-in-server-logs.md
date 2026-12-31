# How to Find AI Crawler Visits in Your Server Logs

> A quick way to see which AI crawlers visit your site, which pages they fetch and whether they get errors - using grep or your log platform.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

Analytics tools that rely on JavaScript don't see crawlers, because crawlers rarely run your tracking script. Server or CDN logs are where AI crawler activity shows up.

## A quick command-line check

```bash
grep -Ei 'GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User|CCBot|Bytespider|Applebot' access.log \
  | awk '{print $9}' | sort | uniq -c | sort -rn
```

This counts responses by status code (field 9 in the common log format). Lots of 403s or 429s for search agents is a sign your firewall or rate limits are getting in the way.

## Questions worth answering

- **Which agents visit?** If OAI-SearchBot or PerplexityBot never appear, something upstream may be blocking them.
- **Which pages do they fetch?** Are your key product, pricing and documentation pages among them?
- **What status codes do they get?** 200 is good; 3xx chains, 403, 429 and 5xx are worth investigating.
- **Is the traffic real?** Verify a sample against published IP ranges - see [how to verify AI crawler requests](https://aicrawltest.com/blog/verify-ai-crawler-requests).

## If you use a CDN

Your origin logs may never see blocked requests, because the CDN rejected them first. Check the CDN's own logs or bot analytics as well.

> For the full list of user agents to search for, see the [AI crawler user-agent list](https://aicrawltest.com/blog/ai-crawler-user-agent-list).

## Related

- [How to Verify AI Crawler Requests (IP Ranges and Reverse DNS)](https://aicrawltest.com/blog/verify-ai-crawler-requests.md)
- [Is Cloudflare Blocking AI Crawlers on Your Site?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers.md)
- [AI Crawler User-Agent List (2026)](https://aicrawltest.com/blog/ai-crawler-user-agent-list.md)
