# Does Blocking GPTBot Remove You From ChatGPT Search?

> No - OpenAI uses separate crawlers for training and search. What actually controls whether your site can appear in ChatGPT search results.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

**Short answer: no, not on its own.** OpenAI documents separate user agents for separate purposes, and each can be controlled independently in robots.txt.

- `GPTBot` - collects content that may be used to train generative models.
- `OAI-SearchBot` - used to surface and link to websites in ChatGPT's search features.
- `ChatGPT-User` - fetches pages when a user, or a custom GPT, asks ChatGPT to visit them.

OpenAI states that a site which has opted out of GPTBot can still appear in search results if it allows OAI-SearchBot. So `Disallow: /` for GPTBot alone opts out of training while keeping search visibility.

## What does remove you

- Disallowing `OAI-SearchBot` in robots.txt.
- A firewall or bot-protection rule that challenges or blocks OpenAI's IP ranges or user agents - including well-meant “block AI bots” toggles.
- Pages that are not indexable or return errors to the crawler.

If your site isn't showing up even though GPTBot is the only thing you blocked, work through [why your website isn't showing in ChatGPT](https://aicrawltest.com/blog/why-website-not-showing-in-chatgpt).

> Test both agents at once with the [AI crawler checker](https://aicrawltest.com/ai-crawler-checker), or follow the manual steps in [how to check whether ChatGPT can crawl your website](https://aicrawltest.com/blog/check-if-chatgpt-can-crawl-your-website).

## Sources

- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)

## Related

- [How to Block GPTBot (and When You Shouldn't)](https://aicrawltest.com/blog/how-to-block-gptbot.md)
- [What Is OAI-SearchBot?](https://aicrawltest.com/blog/what-is-oai-searchbot.md)
- [How to Show Up in ChatGPT Search](https://aicrawltest.com/blog/how-to-show-up-in-chatgpt-search.md)
