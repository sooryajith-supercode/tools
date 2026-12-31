# How to Block GPTBot (and When You Shouldn't)

> The exact robots.txt rule to block OpenAI's GPTBot, what it does and doesn't affect, and why blocking it is not the same as leaving ChatGPT search.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

GPTBot is the crawler OpenAI uses to collect publicly available web content that may be used to train its generative AI models. If you don't want your content used for that purpose, you can block it with two lines in robots.txt.

## The rule

```text
User-agent: GPTBot
Disallow: /
```

To block only part of the site, replace `/` with a path such as `/research/`. Changes take effect the next time GPTBot fetches your robots.txt - OpenAI says it can take around a day for its systems to pick up updates.

## What blocking GPTBot does not do

- It does **not** block `OAI-SearchBot`, which OpenAI uses to surface sites in ChatGPT search results. See [what OAI-SearchBot is](https://aicrawltest.com/blog/what-is-oai-searchbot).
- It does **not** block `ChatGPT-User`, which fetches pages when a user asks ChatGPT to visit them. See [ChatGPT-User explained](https://aicrawltest.com/blog/what-is-chatgpt-user).
- It does not remove content already collected before the rule was added.
- Meta tags such as `noai` are not a substitute - see [do noai meta tags work?](https://aicrawltest.com/blog/noai-meta-tag).

## When you shouldn't block it

Blocking training crawlers is a legitimate policy decision, and many publishers make it. The common mistake is blocking *all* OpenAI agents - often with a blanket firewall rule - when the goal was only to opt out of training. That can make your site invisible in ChatGPT search too. Decide per agent: training, search and user-triggered fetches are separate choices. The [AI crawler user-agent list](https://aicrawltest.com/blog/ai-crawler-user-agent-list) groups them for you.

> Check what your current robots.txt and firewall actually allow with the [AI crawler checker](https://aicrawltest.com/ai-crawler-checker) before and after you change anything.

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [RFC 9309 - Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)

## Related

- [Does Blocking GPTBot Remove You From ChatGPT Search?](https://aicrawltest.com/blog/does-blocking-gptbot-affect-chatgpt-search.md)
- [What Is OAI-SearchBot?](https://aicrawltest.com/blog/what-is-oai-searchbot.md)
- [How to Allow AI Crawlers in robots.txt](https://aicrawltest.com/blog/allow-ai-crawlers-robots-txt.md)
