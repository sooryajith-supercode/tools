# Does User-agent: * Apply to AI Crawlers?

> Only if there is no group naming that crawler. How robots.txt group matching works, and the common mistake that accidentally unblocks or blocks AI bots.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

Yes - but only when the crawler has no group of its own. Under [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309), a crawler finds the group that most specifically matches its user agent and obeys *only* that group. Rules in `User-agent: *` are ignored once a specific match exists.

## The mistake

```text
User-agent: *
Disallow: /admin/
Disallow: /checkout/

User-agent: GPTBot
Disallow: /research/
```

The author intended GPTBot to be kept out of `/admin/`, `/checkout/` *and* `/research/`. In fact GPTBot only reads its own group, so `/admin/` and `/checkout/` are open to it.

## The fix

Repeat any shared rules inside each named group:

```text
User-agent: GPTBot
Disallow: /admin/
Disallow: /checkout/
Disallow: /research/
```

## The reverse problem

A blanket `User-agent: *` / `Disallow: /` - common on staging sites that get promoted to production - blocks every AI crawler that has no group of its own. If you're missing from AI answers, check this first.

> For the full rules, including `Allow` precedence and wildcards, see [robots.txt for AI crawlers: a complete guide](https://aicrawltest.com/blog/robots-txt-ai-crawlers).

## Sources

- [RFC 9309 - Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)

## Related

- [How to Allow AI Crawlers in robots.txt](https://aicrawltest.com/blog/allow-ai-crawlers-robots-txt.md)
- [robots.txt for AI Crawlers: A Complete Guide](https://aicrawltest.com/blog/robots-txt-ai-crawlers.md)
- [How to Block GPTBot (and When You Shouldn't)](https://aicrawltest.com/blog/how-to-block-gptbot.md)
