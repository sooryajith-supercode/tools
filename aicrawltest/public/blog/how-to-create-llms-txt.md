# How to Create an llms.txt File (Step by Step)

> A practical walkthrough for writing an llms.txt file: what to include, a template, where to put it and how to validate it.

**Published:** December 15, 2026 | **Reading time:** 4 minutes | **Category:** llms.txt

llms.txt is a Markdown file at `/llms.txt` that gives language models a short, curated guide to your site. Before building one, read [llms.txt explained](https://aicrawltest.com/blog/what-is-llms-txt) to decide whether it is worth it for your site - it helps most for documentation, developer products and content-heavy sites.

## Step 1: Pick 10-40 pages that matter

Not your whole sitemap. Choose the pages that best explain what you do: product overviews, key docs, pricing, comparison pages, policies, and a handful of cornerstone articles.

## Step 2: Write the file

```markdown
# Example Co

> Example Co makes inventory software for mid-size manufacturers in Europe.

Key facts: founded 2014, ISO 27001 certified, offices in Berlin and Pune.

## Product

- [Platform overview](https://www.example.com/platform.md): What the platform does and who it is for.
- [Pricing](https://www.example.com/pricing.md): Plans and how billing works.

## Docs

- [Quickstart](https://www.example.com/docs/quickstart.md): Set up in 30 minutes.

## Optional

- [Blog](https://www.example.com/blog): Articles and announcements.
```

- The H1 (site name) is the only required element.
- The blockquote should be a one-sentence factual summary.
- Each link gets a short, specific description.
- An `## Optional` section marks links that can be skipped when context is limited.

## Step 3: Publish at the root

Serve it at `https://www.example.com/llms.txt` with a `text/plain` or `text/markdown` content type and a 200 status. Platform guides: [WordPress](https://aicrawltest.com/blog/llms-txt-wordpress), [Next.js](https://aicrawltest.com/blog/llms-txt-nextjs).

## Step 4: Validate and maintain

Check that every link resolves, then add the file to your release checklist so it doesn't drift out of date.

> Validate structure and links with the [AI Crawl Test scanner](https://aicrawltest.com/), which includes an llms.txt check.

## Sources

- [llmstxt.org - The /llms.txt file proposal](https://llmstxt.org/)

## Related

- [llms.txt Explained: What It Does and Whether Your Website Needs It](https://aicrawltest.com/blog/what-is-llms-txt.md)
- [llms.txt vs robots.txt: What's the Difference?](https://aicrawltest.com/blog/llms-txt-vs-robots-txt.md)
- [What Is llms-full.txt?](https://aicrawltest.com/blog/what-is-llms-full-txt.md)
