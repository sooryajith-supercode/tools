import { CRAWL, PAGE_TYPES, type PageType } from "./config"
import { countWords, extractLinks, extractMetaRobots, extractTitle, htmlToText, type PageLink } from "./html"
import { safeFetch, type SafeFetchDeps, type SafeResponse } from "./safe-fetch"
import type { CrawledPage } from "./types"

/**
 * Reads up to CRAWL.pageLimit key pages: the homepage plus one page per type (about, offering,
 * case studies, ...), chosen from the homepage navigation first and the sitemap second.
 * Each page is fetched once and shared by the technical checks and the buyer interview.
 */

export interface CrawlResult {
  origin: string
  /** Homepage response, or null when it couldn't be fetched */
  home: SafeResponse | null
  homeHtml: string
  pages: CrawledPage[]
  robotsTxt: string | null
  sitemapUrls: string[]
  /** Paths of the homepage's links, used for applicability checks (e.g. is there a login?) */
  homeLinks: PageLink[]
}

const sameSite = (a: string, b: string) => a.replace(/^www\./, "") === b.replace(/^www\./, "")

function toPage(url: string, type: PageType, res: SafeResponse | null): CrawledPage {
  if (!res) return { url, type, status: 0, title: "", text: "", noindex: false, words: 0 }
  const html = res.ok ? res.text : ""
  const text = htmlToText(html)
  const robotsHeader = (res.headers.get("x-robots-tag") ?? "").toLowerCase()
  const meta = extractMetaRobots(html)
  return {
    url: res.url,
    type,
    status: res.status,
    title: extractTitle(html),
    text: text.slice(0, CRAWL.maxTextChars),
    noindex: /\bnoindex\b|\bnone\b/.test(`${meta} ${robotsHeader}`),
    words: countWords(text),
  }
}

async function readSitemaps(origin: string, robotsTxt: string | null, deps: SafeFetchDeps): Promise<string[]> {
  const declared = (robotsTxt ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => /^sitemap:/i.test(l))
    .map((l) => l.slice(8).trim())
  const queue = [...new Set([...declared, `${origin}/sitemap.xml`])].slice(0, 3)
  const urls: string[] = []
  let children = 0
  while (queue.length && urls.length < CRAWL.maxSitemapUrls) {
    const res = await safeFetch(queue.shift()!, { headers: { Accept: "application/xml,text/xml,*/*" } }, deps).catch(() => null)
    if (!res?.ok) continue
    const locs = [...res.text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].replace(/&amp;/g, "&"))
    if (/<sitemapindex/i.test(res.text)) {
      for (const loc of locs) if (children++ < CRAWL.maxChildSitemaps) queue.push(loc)
    } else {
      urls.push(...locs)
    }
  }
  return urls.slice(0, CRAWL.maxSitemapUrls)
}

/** Picks one URL per key page type: navigation link text first, then URL path, shortest path wins */
export function chooseKeyPages(origin: string, navLinks: PageLink[], sitemapUrls: string[], limit = CRAWL.pageLimit) {
  const host = new URL(origin).hostname
  const candidates = new Map<string, string>() // url -> link text
  for (const link of navLinks) {
    try { if (sameSite(new URL(link.href).hostname, host) && !candidates.has(link.href)) candidates.set(link.href, link.text) } catch { /* skip */ }
  }
  for (const u of sitemapUrls) {
    try { if (sameSite(new URL(u).hostname, host) && !candidates.has(u)) candidates.set(u, "") } catch { /* skip */ }
  }
  const isHome = (u: string) => { try { return new URL(u).pathname.replace(/\/$/, "") === "" } catch { return false } }
  const depth = (u: string) => new URL(u).pathname.split("/").filter(Boolean).length

  const chosen: { url: string; type: PageType }[] = []
  const used = new Set<string>()
  for (const { type, path, label } of PAGE_TYPES) {
    if (chosen.length >= limit - 1) break
    const matches = [...candidates.entries()]
      .filter(([u, text]) => !used.has(u) && !isHome(u) && !/\.(pdf|jpg|png|xml|zip)$/i.test(u) && (label.test(text.trim()) || path.test(new URL(u).pathname)))
      .sort(([a, ta], [b, tb]) => Number(label.test(tb.trim())) - Number(label.test(ta.trim())) || depth(a) - depth(b) || a.length - b.length)
    if (matches[0]) {
      chosen.push({ url: matches[0][0], type })
      used.add(matches[0][0])
    }
  }
  return chosen
}

export async function crawlSite(origin: string, deps: SafeFetchDeps = {}): Promise<CrawlResult> {
  const [home, robots] = await Promise.all([
    safeFetch(`${origin}/`, {}, deps).catch(() => null),
    safeFetch(`${origin}/robots.txt`, { headers: { Accept: "text/plain,*/*" } }, deps).catch(() => null),
  ])
  const robotsTxt = robots?.ok && !/<html/i.test(robots.text.slice(0, 500)) ? robots.text : null
  const homeHtml = home?.ok ? home.text : ""
  const homeLinks = homeHtml ? extractLinks(homeHtml, home!.url) : []
  const sitemapUrls = await readSitemaps(origin, robotsTxt, deps)
  const keyPages = chooseKeyPages(home?.url ? new URL(home.url).origin : origin, homeLinks, sitemapUrls)

  const fetched = await Promise.all(
    keyPages.map(async ({ url, type }) => toPage(url, type, await safeFetch(url, {}, deps).catch(() => null))),
  )
  return {
    origin,
    home,
    homeHtml,
    pages: [toPage(`${origin}/`, "home", home), ...fetched],
    robotsTxt,
    sitemapUrls,
    homeLinks,
  }
}
