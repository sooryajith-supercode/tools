# What Is ClaudeBot? Anthropic's Crawlers Explained

> Anthropic runs three agents: ClaudeBot, Claude-SearchBot and Claude-User. What each does and how to control them in robots.txt.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

Like OpenAI, Anthropic separates its web agents by purpose. Its support documentation describes three:

- **ClaudeBot** - collects public web content that may be used to train Anthropic's models.
- **Claude-SearchBot** - navigates the web to improve the quality and relevance of search results for Claude users.
- **Claude-User** - fetches pages when a Claude user asks a question that needs live web content.

Anthropic says its bots honour robots.txt, so each can be controlled with its own group:

```text
# Opt out of training, stay available to Claude search and users
User-agent: ClaudeBot
Disallow: /

User-agent: Claude-SearchBot
User-agent: Claude-User
Allow: /
```

## Older user agents

You may still see `anthropic-ai` or `Claude-Web` in old robots.txt templates. Rules for those names don't control the current agents, so check that your file names ClaudeBot, Claude-SearchBot and Claude-User explicitly if you want precise control.

> Compare with OpenAI and Perplexity in [understanding GPTBot, ClaudeBot and PerplexityBot](https://aicrawltest.com/blog/gptbot-claudebot-perplexitybot).

## Sources

- [Anthropic - Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)

## Related

- [Understanding GPTBot, ClaudeBot and PerplexityBot](https://aicrawltest.com/blog/gptbot-claudebot-perplexitybot.md)
- [AI Crawler User-Agent List (2026)](https://aicrawltest.com/blog/ai-crawler-user-agent-list.md)
- [How to Allow AI Crawlers in robots.txt](https://aicrawltest.com/blog/allow-ai-crawlers-robots-txt.md)
