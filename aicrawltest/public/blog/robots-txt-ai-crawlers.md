# robots.txt for AI Crawlers: A Complete Guide

> How to configure robots.txt for AI crawlers: which user agents exist for training, search and user-triggered fetches, how group matching works, how to protect sensitive paths, and common mistakes.

**Published:** April 15, 2025 | **Updated:** December 14, 2026 | **Reading time:** 9 minutes | **Category:** Guides

robots.txt has been a cornerstone of web infrastructure since 1994. Originally designed to prevent crawlers from overwhelming servers, it's now the primary mechanism for controlling which AI systems can index your content. As AI crawlers proliferate, understanding how to configure robots.txt for the AI era is essential.

## How AI Crawlers Use robots.txt

Major AI companies - OpenAI, Anthropic, Perplexity and others - run separate crawlers for model training, for AI search and for fetches a user triggers in a conversation. Their automated crawlers state that they follow robots.txt, but user-triggered fetchers may not: OpenAI says robots.txt rules may not apply to ChatGPT-User, and Perplexity says Perplexity-User generally ignores them. Allowing a search crawler makes your content available to that platform’s AI search; it does not guarantee that your content will be used or cited. For what each agent does, see [GPTBot, ClaudeBot and PerplexityBot explained](https://aicrawltest.com/blog/gptbot-claudebot-perplexitybot).

## Major AI Crawler User Agents

Here are the primary AI crawler user agents you should be aware of:

- `GPTBot` - OpenAI's crawler for model training
- `OAI-SearchBot` - OpenAI's crawler for ChatGPT search results
- `ChatGPT-User` - fetches pages for user actions in ChatGPT; robots.txt may not apply
- `ClaudeBot` - Anthropic's crawler for model training
- `Claude-SearchBot` - Anthropic's crawler for Claude search quality
- `Claude-User` - fetches pages when Claude users ask questions
- `PerplexityBot` - Perplexity's search indexing crawler (not used for model training, per Perplexity)
- `Perplexity-User` - user-requested fetches; generally ignores robots.txt
- `Google-Extended` - a control token, not a crawler: governs use of content for Gemini training and grounding outside Search; does not affect Google Search or AI Overviews
- `Googlebot` - Google's main crawler; its index powers AI Overviews and AI Mode
- `Bingbot` - Microsoft's crawler; its index grounds Copilot's web answers
- `YouBot` - You.com's AI search crawler
- `cohere-ai` - Cohere's training crawler

## The Recommended Configuration

For websites that want to be available to AI search, a common approach is to allow AI search crawlers while blocking only sensitive paths. One rule matters here: a crawler follows only the most specific group that names it, so a `User-agent: GPTBot` group does *not* inherit the `Disallow` lines from `User-agent: *`. Repeat them in every named group:

```text
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

# AI search crawlers
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

# Training crawlers - allow or disallow as a business decision
User-agent: GPTBot
User-agent: ClaudeBot
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

Sitemap: https://yourdomain.com/sitemap.xml
```

## When to Block AI Crawlers

There are legitimate reasons to block AI crawlers on certain paths or entirely:

- **Paywalled content** - Block crawlers from accessing subscriber-only pages
- **Sensitive user data** - Prevent crawling of pages containing personal information
- **Duplicate content** - Block paginated, filtered, or parameter-heavy URLs that add noise without value
- **Training data opt-out** - Use `Google-Extended` block if you don't want content in Gemini training while still appearing in Googlebot results
- **Unstable pages** - Block pages under development or with placeholder content

## Selective Opt-Out Example

To opt out of AI training data while keeping search visibility, use selective blocking. For example, to allow general Googlebot but opt out of Gemini training:

```text
# Allow normal search indexing
User-agent: Googlebot
Allow: /

# Opt out of AI training data for Google
User-agent: Google-Extended
Disallow: /

# Allow AI browsing/answer features
User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /
```

## Always Include a Sitemap Reference

The `Sitemap:` directive at the bottom of robots.txt is crucial. It tells all crawlers - including AI crawlers that may not know your URL structure - where to find a complete list of your pages. Without it, crawlers may miss large portions of your site.

```text
Sitemap: https://yourdomain.com/sitemap.xml
```

## Common Mistakes to Avoid

- Using a catch-all `Disallow: /` under `User-agent: *` - this blocks all crawlers including AI
- Blocking `/assets/` or `/static/` - AI crawlers may need CSS/JS context to render pages
- Not including a `Sitemap:` directive - means crawlers rely on link discovery alone
- Forgetting to test your robots.txt with Google Search Console or a robots.txt validator
- Using regex patterns - robots.txt only supports simple wildcards (`*`) and end-of-line anchors (`$`)

## Testing Your robots.txt

After creating or updating your robots.txt, test it thoroughly. Use the [AI Crawlability Test](https://aicrawltest.com/) to verify the file is accessible and that key directives are present. Google Search Console also provides a robots.txt testing tool for Googlebot-specific validation.

Remember: robots.txt rules are a statement of intent, not an enforcement mechanism. Well-behaved crawlers respect them; malicious bots typically don't. For sensitive content, rely on authentication and access controls rather than robots.txt alone.

---

*Canonical: https://aicrawltest.com/blog/robots-txt-ai-crawlers*
