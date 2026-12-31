# Is Cloudflare Blocking AI Crawlers on Your Site?

> Cloudflare and other CDNs can block AI crawlers regardless of robots.txt. How to tell, which settings to check, and how to allow AI search agents.

**Published:** December 15, 2026 | **Reading time:** 4 minutes | **Category:** AI Crawlers

robots.txt is a request; your CDN is enforcement. If the firewall returns a 403 or a JavaScript challenge, a crawler you allowed in robots.txt still can't read the page. This is one of the most common reasons sites are missing from AI answers.

## Why it happens more often now

In July 2025 Cloudflare began blocking known AI crawlers by default for newly onboarded domains, and offers one-click settings to block AI bots on existing zones. Other CDNs and WAFs have similar bot categories. These are reasonable defaults for some sites - but they are often switched on without anyone deciding which AI agents should be let through.

## Settings to check in Cloudflare

- **Block AI bots** / AI Crawl Control - which AI crawlers are blocked or allowed.
- **Bot Fight Mode** and Super Bot Fight Mode - can challenge automated traffic, including verified bots, depending on configuration.
- **Managed robots.txt** - Cloudflare can prepend AI-crawler rules to your robots.txt. Check the file that is actually served.
- **Custom WAF rules** matching user agents such as GPTBot or ClaudeBot.
- **Rate limiting rules** that may cut crawlers off part-way through.

## How to tell from the outside

1. Request a page with the crawler's user agent and compare the response with a normal browser request. A different status code or a challenge page is a red flag.
2. Look for 403 or 429 responses to AI user agents in your logs - see [finding AI crawlers in server logs](https://aicrawltest.com/blog/ai-crawlers-in-server-logs).
3. Remember that a user-agent test from your own IP isn't identical to a request from the operator's IP ranges - some rules key on both.

> The [AI crawler checker](https://aicrawltest.com/ai-crawler-checker) tests robots.txt and firewall responses for each major AI agent in one run.

## Related

- [Why Isn't My Website Showing Up in ChatGPT?](https://aicrawltest.com/blog/why-website-not-showing-in-chatgpt.md)
- [How to Verify AI Crawler Requests (IP Ranges and Reverse DNS)](https://aicrawltest.com/blog/verify-ai-crawler-requests.md)
- [How to Check Whether ChatGPT Can Crawl Your Website](https://aicrawltest.com/blog/check-if-chatgpt-can-crawl-your-website.md)
