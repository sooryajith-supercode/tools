/** Small, dependency-free HTML helpers for reading pages the way a non-JavaScript crawler does. */

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", copy: "©", reg: "®", trade: "™", middot: "·", bull: "•",
}

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : " "
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? m
  })
}

const BLOCK_TAGS = /<\/?(p|div|section|article|header|footer|main|nav|aside|li|ul|ol|h[1-6]|br|tr|td|th|table|blockquote|dd|dt|figcaption)\b[^>]*>/gi

/** Visible text of an HTML document, as a crawler that doesn't run JavaScript would see it */
export function htmlToText(html: string): string {
  return decodeEntities(
    html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|noscript|svg|template|iframe|canvas|head)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(BLOCK_TAGS, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\f\v\u00a0]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim()
}

export function extractTitle(html: string): string {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return m ? decodeEntities(m[1]).replace(/\s+/g, " ").trim().slice(0, 200) : ""
}

/** Content of <meta name="robots"> (and googlebot) tags, lower-cased */
export function extractMetaRobots(html: string): string {
  const head = html.slice(0, 50_000)
  const values: string[] = []
  for (const tag of head.match(/<meta\b[^>]*>/gi) ?? []) {
    if (!/name=["']?(robots|googlebot)["'\s>]/i.test(tag)) continue
    const content = tag.match(/content=["']([^"']*)["']/i)?.[1]
    if (content) values.push(content.toLowerCase())
  }
  return values.join(", ")
}

export interface PageLink { href: string; text: string }

/** Links on the page, resolved to absolute URLs, with their visible text */
export function extractLinks(html: string, base: string): PageLink[] {
  const links: PageLink[] = []
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = m[1].match(/href\s*=\s*["']([^"']+)["']/i)?.[1]
    if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href)) continue
    try {
      const abs = new URL(decodeEntities(href), base)
      abs.hash = ""
      links.push({ href: abs.toString(), text: htmlToText(m[2]).replace(/\s+/g, " ").slice(0, 80) })
    } catch { /* bad href */ }
  }
  return links
}

/**
 * Normalises text for quote matching: Unicode-normalised, lower-case, straight quotes and
 * hyphens, single spaces. Used on both the quote and the page text.
 */
export function normalizeForMatch(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/[‘’‚′`]/g, "'")
    .replace(/[“”„″]/g, '"')
    .replace(/[‐‑‒–—―−]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
}

/**
 * True when the quote appears in the page text. A quote may skip text with "..." or "…";
 * each part must then appear, in order, and be at least 12 characters long.
 */
export function quoteExists(quote: string, pageText: string): boolean {
  const page = normalizeForMatch(pageText)
  const parts = normalizeForMatch(quote)
    .split(/\s*(?:\.\.\.|…)\s*/)
    .map((p) => p.replace(/^["']+|["']+$/g, "").trim())
    .filter(Boolean)
  if (parts.length === 0) return false
  if (parts.length > 1 && parts.some((p) => p.length < 12)) return false
  let from = 0
  for (const part of parts) {
    const at = page.indexOf(part, from)
    if (at === -1) return false
    from = at + part.length
  }
  return true
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}
