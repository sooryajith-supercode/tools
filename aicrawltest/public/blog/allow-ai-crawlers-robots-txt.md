# How to Allow AI Crawlers in robots.txt

> A copy-paste robots.txt template that allows AI search crawlers like OAI-SearchBot, Claude-SearchBot and PerplexityBot, with optional rules for training crawlers.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

If your robots.txt has no rules that mention AI crawlers and your `User-agent: *` group allows crawling, AI crawlers that respect robots.txt are already allowed. Explicit rules are still useful: they document your intent and protect you from a future wildcard change.

## A template that allows AI search, opts out of training

```text
# AI search and answer engines - allowed
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /

# AI model training - opted out
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
Disallow: /

User-agent: *
Allow: /

Sitemap: https://www.example.com/sitemap.xml
```

Grouping several `User-agent` lines above one set of rules is valid under [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309). If you want to allow training too, simply move those agents into the allowed group or remove them.

## Three things that catch people out

1. **A named group replaces the wildcard.** If you add a `User-agent: GPTBot` group, GPTBot ignores everything in `User-agent: *`. See [does User-agent: * apply to AI crawlers?](https://aicrawltest.com/blog/user-agent-wildcard-ai-crawlers).
2. **robots.txt is not your firewall.** A CDN or WAF can still return 403 to a crawler you allowed. See [is Cloudflare blocking AI crawlers?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers).
3. **Google-Extended and Applebot-Extended are tokens, not crawlers.** Disallowing them doesn't stop Googlebot or Applebot crawling - it controls how the content is used.

> Run the [AI crawler checker](https://aicrawltest.com/ai-crawler-checker) to confirm each agent gets the answer you intended.

## Sources

- [RFC 9309 - Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)
- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Anthropic - Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity - Perplexity crawlers](https://docs.perplexity.ai/guides/bots)

## Related

- [Does User-agent: * Apply to AI Crawlers?](https://aicrawltest.com/blog/user-agent-wildcard-ai-crawlers.md)
- [AI Crawler User-Agent List (2026)](https://aicrawltest.com/blog/ai-crawler-user-agent-list.md)
- [robots.txt for AI Crawlers: A Complete Guide](https://aicrawltest.com/blog/robots-txt-ai-crawlers.md)
