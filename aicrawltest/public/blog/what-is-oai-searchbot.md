# What Is OAI-SearchBot?

> OAI-SearchBot is OpenAI's search crawler for ChatGPT search. What it does, how it differs from GPTBot, and how to allow or verify it.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

**OAI-SearchBot** is the OpenAI crawler used to surface websites in ChatGPT's search features. OpenAI says it is not used to crawl content for training its generative AI foundation models - that is GPTBot's job.

## Why it matters

OpenAI's documentation advises allowing OAI-SearchBot if you want your site to appear in ChatGPT search answers and link citations. Blocking it - in robots.txt or at the firewall - is one of the most common reasons a site never appears in ChatGPT search, even when it ranks well elsewhere.

## How to allow it

```text
User-agent: OAI-SearchBot
Allow: /
```

If your `User-agent: *` group already allows crawling and there is no OAI-SearchBot group, you don't need to add anything to robots.txt. Check your CDN or WAF separately.

## How to verify it

OpenAI publishes the IP ranges for each of its crawlers as JSON files linked from its crawler documentation. Match requests claiming to be OAI-SearchBot against that list - see [how to verify AI crawler requests](https://aicrawltest.com/blog/verify-ai-crawler-requests).

> Related: [ChatGPT-User](https://aicrawltest.com/blog/what-is-chatgpt-user) and [GPTBot](https://aicrawltest.com/blog/how-to-block-gptbot) are separate agents with separate controls.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)

## Related

- [Does Blocking GPTBot Remove You From ChatGPT Search?](https://aicrawltest.com/blog/does-blocking-gptbot-affect-chatgpt-search.md)
- [What Is ChatGPT-User?](https://aicrawltest.com/blog/what-is-chatgpt-user.md)
- [How to Show Up in ChatGPT Search](https://aicrawltest.com/blog/how-to-show-up-in-chatgpt-search.md)
