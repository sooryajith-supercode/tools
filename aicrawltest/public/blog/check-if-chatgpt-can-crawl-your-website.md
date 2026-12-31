# How to Check Whether ChatGPT Can Crawl Your Website

> A step-by-step diagnostic: check robots.txt for OpenAI’s agents, test firewall behaviour, confirm requests in server logs, verify IPs and make sure your content is readable without JavaScript.

**Published:** December 14, 2026 | **Reading time:** 8 minutes | **Category:** Technical

“Can ChatGPT see our website?” usually means one of three things: can it find us in ChatGPT search, can it read a page when a user shares a link, or is our content used for training. Each is handled by a different OpenAI agent, so the first step is knowing which one you are checking.

## Know the three OpenAI agents

- **OAI-SearchBot** - crawls for ChatGPT search. If it is blocked, OpenAI says your site will not be shown in ChatGPT search answers (though it may still appear as a navigational link).
- **ChatGPT-User** - fetches pages when a user’s request in ChatGPT or a custom GPT requires it. OpenAI says it is not used for automatic crawling and that robots.txt rules “may not apply”.
- **GPTBot** - collects content that may be used to train OpenAI’s models. Blocking it does not affect ChatGPT search.

## Step 1: Read your robots.txt

Open `https://yourdomain.com/robots.txt` and look for groups that name the agents above. Also check the `User-agent: *` group: if there is no specific group for an agent, the wildcard rules apply to it.

```text
# Blocks ChatGPT search - probably unintended
User-agent: OAI-SearchBot
Disallow: /

# Opt out of training, stay in ChatGPT search
User-agent: GPTBot
Disallow: /

User-agent: OAI-SearchBot
Allow: /
```

Check every hostname separately - `www`, regional subdomains and documentation sites each have their own robots.txt. Syntax details are in [robots.txt for AI crawlers](https://aicrawltest.com/blog/robots-txt-ai-crawlers).

## Step 2: Check firewall and CDN settings

A permissive robots.txt is irrelevant if the firewall returns a 403 or a challenge page. Review:

- AI bot blocking toggles in your CDN or security product (several providers now offer one-click blocking, and some apply it by default to new domains).
- Bot-fight or “super bot fight” modes and managed challenge rules.
- Rate limits that might catch crawlers on large sites.
- IP allowlists - if you use them, add OpenAI’s published ranges for each agent.

## Step 3: Run an external check

The [AI crawler checker](https://aicrawltest.com/ai-crawler-checker) reads your robots.txt rules for AI agents and detects when your site refuses automated requests, naming the firewall or CDN where possible. It also checks sitemap availability and whether your pages expose content and metadata in raw HTML. It uses its own crawler, so it shows how your site treats automated traffic in general; per-agent rules should be confirmed in logs.

## Step 4: Confirm in server or CDN logs

Logs are the ground truth. Filter requests by user agent for `OAI-SearchBot`, `ChatGPT-User` and `GPTBot` and look at:

- **Whether they appear at all.** No requests over several weeks may indicate a block upstream of your origin - check CDN logs too.
- **Status codes.** 200 is good; 403, 429 and 503 indicate blocking or throttling; repeated 301 chains waste crawl budget.
- **Which URLs** they request, and whether important sections are reached.

## Step 5: Verify the requests are genuine

Anyone can send a request claiming to be GPTBot. OpenAI publishes the IP ranges for each agent as JSON files linked from its crawler documentation. Match log entries against those ranges before drawing conclusions - and before writing firewall rules based on user-agent strings alone.

## Step 6: Check what the crawler can read

Access is only half the question. Many AI crawlers do not execute JavaScript, so fetch a key page without a browser - for example with `curl` - and check that the main text, headings and links are in the response. If they only appear after scripts run, the crawler may receive an almost empty page. [Technical SEO factors that affect AI search accessibility](https://aicrawltest.com/blog/technical-seo-ai-search-accessibility) covers rendering in more depth.

```bash
curl -s -A "Mozilla/5.0 (compatible; OAI-SearchBot/1.0)" https://yourdomain.com/key-page | grep -i "<h1"
```

Sending a crawler-like user agent from your own machine shows how user-agent rules treat that string, but not how IP-based rules treat OpenAI’s real infrastructure - that is why the log check matters.

## What a successful result means

> If OAI-SearchBot can fetch your pages and read their content, your site is eligible to be used in ChatGPT search. Whether ChatGPT actually cites you depends on relevance, authority and its own source selection. Start with the [free assessment](https://aicrawltest.com/#assess), then measure visibility separately.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [RFC 9309 - Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)

---

*Canonical: https://aicrawltest.com/blog/check-if-chatgpt-can-crawl-your-website*
