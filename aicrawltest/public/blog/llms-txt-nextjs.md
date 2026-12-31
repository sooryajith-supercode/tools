# How to Add llms.txt to a Next.js Site

> Serve llms.txt from a Next.js App Router site, either as a static file in public/ or as a generated route handler built from your content.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** llms.txt

## Option 1: a static file

Put `llms.txt` in the `public/` directory. Next.js serves it at `/llms.txt` with no configuration. This is what we do on this site.

## Option 2: generate it from your content

If your pages come from a CMS or a data file, a route handler keeps llms.txt in sync automatically:

```ts
// app/llms.txt/route.ts
import { getAllPages } from "@/lib/content"

export async function GET() {
  const pages = await getAllPages()
  const body = [
    "# Example Co",
    "",
    "> Example Co makes inventory software for mid-size manufacturers.",
    "",
    "## Pages",
    "",
    ...pages.map((p) => `- [${p.title}](https://www.example.com${p.path}): ${p.summary}`),
  ].join("\n")

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
```

Route handlers that don't read request data are rendered at build time, so this is as fast as a static file. Don't put a file with the same path in `public/`, or the two will conflict.

## Pair it with Markdown pages

The llms.txt proposal suggests linking to `.md` versions of pages. See [per-page Markdown files](https://aicrawltest.com/blog/per-page-markdown-files) for how to serve those.

> Check the result with the [AI Crawl Test scanner](https://aicrawltest.com/).

## Related

- [How to Create an llms.txt File (Step by Step)](https://aicrawltest.com/blog/how-to-create-llms-txt.md)
- [How to Add llms.txt to WordPress](https://aicrawltest.com/blog/llms-txt-wordpress.md)
- [Per-Page Markdown Files: The Easiest Win for AI Crawlability](https://aicrawltest.com/blog/per-page-markdown-files.md)
