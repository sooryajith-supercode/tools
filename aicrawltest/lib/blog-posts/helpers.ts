import type { ContentSection } from "@/lib/blog"

/* Small builders for the short-form Q&A posts (cluster D and E) */

export const EXT = "rel='noopener' target='_blank'"

export const p = (content: string): ContentSection => ({ type: "p", content })
export const h2 = (content: string): ContentSection => ({ type: "h2", content })
export const h3 = (content: string): ContentSection => ({ type: "h3", content })
export const ul = (...items: string[]): ContentSection => ({ type: "ul", items })
export const ol = (...items: string[]): ContentSection => ({ type: "ol", items })
export const callout = (content: string): ContentSection => ({ type: "callout", content })
export const code = (language: string, content: string): ContentSection => ({ type: "code", language, content })

/** Internal link to another blog post */
export const post = (slug: string, text: string) => `<a href='/blog/${slug}'>${text}</a>`
/** Internal link to a site page */
export const page = (path: string, text: string) => `<a href='${path}'>${text}</a>`
/** External link */
export const ext = (url: string, text: string) => `<a href='${url}' ${EXT}>${text}</a>`

export const SRC = {
  openai: ext("https://developers.openai.com/api/docs/bots", "OpenAI - Overview of OpenAI crawlers"),
  anthropic: ext(
    "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
    "Anthropic - Does Anthropic crawl data from the web?"
  ),
  perplexity: ext("https://docs.perplexity.ai/guides/bots", "Perplexity - Perplexity crawlers"),
  googleAi: ext("https://developers.google.com/search/docs/appearance/ai-features", "Google Search Central - AI features and your website"),
  googleExtended: ext("https://developers.google.com/crawling/docs/google-extended", "Google - Google-Extended"),
  googleCrawlers: ext(
    "https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers",
    "Google - Google's common crawlers"
  ),
  robotsMeta: ext(
    "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag",
    "Google - Robots meta tag, data-nosnippet and X-Robots-Tag"
  ),
  rfc9309: ext("https://www.rfc-editor.org/rfc/rfc9309", "RFC 9309 - Robots Exclusion Protocol"),
  llmstxt: ext("https://llmstxt.org/", "llmstxt.org - The /llms.txt file proposal"),
  jsSeo: ext(
    "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
    "Google - JavaScript SEO basics"
  ),
  indexnow: ext("https://www.indexnow.org/", "IndexNow.org"),
  sdPolicies: ext(
    "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
    "Google - General structured data guidelines"
  ),
  schemaOrg: ext("https://schema.org/Organization", "Schema.org - Organization"),
  commonCrawl: ext("https://commoncrawl.org/ccbot", "Common Crawl - CCBot"),
}

export const sources = (...items: string[]): ContentSection[] => [h2("Sources"), ul(...items)]
