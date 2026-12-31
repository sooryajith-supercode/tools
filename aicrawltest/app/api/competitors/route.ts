import { NextRequest, NextResponse } from "next/server"
import { GoogleGenAI, ApiError } from "@google/genai"

/**
 * GET /api/competitors?url=example.com
 * Reads the site's homepage, works out where the business is headquartered, and asks Gemini
 * for up to 3 direct competitors from that same country.
 * Always answers 200 with { competitors: [] } on failure, so the UI can show its empty state.
 */

const USER_AGENT = "AI-Crawlability-Bot/1.0 (+https://aicrawltest.vercel.app)"
const MAX_COMPETITORS = 3

export interface Competitor { name: string; domain: string }
export interface Location { city: string; country: string }
type Result = { competitors: Competitor[]; location: Location | null }

// Per-instance cache, so repeat scans of the same site don't use up another Gemini request
const cache = new Map<string, { at: number } & Result>()
const CACHE_MS = 1000 * 60 * 60 * 24
// "-latest" aliases always point at Google's current models. The free tier often answers
// 503 (busy) or 429 (limit reached) for one model, so try each in turn. GEMINI_MODEL goes first if set.
const MODELS = [process.env.GEMINI_MODEL, "gemini-flash-latest", "gemini-flash-lite-latest"]
  .filter((m, i, all): m is string => !!m && all.indexOf(m) === i)
const RETRYABLE = new Set([429, 500, 503, 504])

// Notes from testing the lite model: telling it "fewer or none is fine", or naming example placeholders
// ("don't say dummy.com"), made it answer with exactly those placeholders. So ask for a fixed number
// of real companies, never mention placeholders, and filter afterwards.
const SYSTEM_PROMPT =
  "You identify a business's direct competitors from its homepage.\n" +
  "Step 1 - headquarters: decide the city and country where the business is headquartered. Use the address, phone " +
  "country code, domain extension (e.g. .in = India, .co.uk = United Kingdom), currency and any places named on the page. " +
  "If there is truly no signal, use an empty string.\n" +
  "Step 2 - competitors: list real, currently operating companies HEADQUARTERED IN THAT SAME COUNTRY that sell a similar " +
  "product or service to similar customers. A business based in India gets Indian competitors; a business based in the " +
  "United States gets US competitors; and so on. Prefer companies in the same city and of a similar size over industry " +
  "giants. For each, give the name, the domain of its official website, and the country where it is headquartered.\n" +
  "Never include the business itself, marketplaces, directories, review sites, social networks, news sites or Wikipedia. " +
  "Every entry must be a real, named company with its real website that you are familiar with."

// "headquarters" comes first so the model settles the location before choosing competitors
const SCHEMA = {
  type: "object",
  properties: {
    headquarters: {
      type: "object",
      properties: {
        city: { type: "string" },
        country: { type: "string", description: "Full country name, e.g. India, United States" },
      },
      required: ["city", "country"],
      additionalProperties: false,
    },
    competitors: {
      type: "array",
      minItems: MAX_COMPETITORS + 2, // a fixed count stops the lite model from replying with one placeholder
      items: {
        type: "object",
        properties: {
          name: { type: "string", description: "Company or brand name" },
          domain: { type: "string", description: "Bare domain of the competitor's main website, e.g. acme.com" },
          country: { type: "string", description: "Country where this competitor is headquartered" },
        },
        required: ["name", "domain", "country"],
        additionalProperties: false,
      },
    },
  },
  required: ["headquarters", "competitors"],
  propertyOrdering: ["headquarters", "competitors"],
  additionalProperties: false,
}

async function readHomepage(origin: string): Promise<string | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 7000)
  try {
    const res = await fetch(origin, { signal: controller.signal, headers: { "User-Agent": USER_AGENT, Accept: "text/html" }, redirect: "follow" })
    if (!res.ok) return null
    const html = await res.text()
    const pick = (re: RegExp) => html.match(re)?.[1]?.trim() ?? ""
    const title = pick(/<title[^>]*>([\s\S]*?)<\/title>/i)
    const description =
      pick(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      pick(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']*)["']/i)
    const text = html
      .replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&[a-z#0-9]+;/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
    // The address usually sits in the footer, so send the end of the page as well as the start
    const body = text.length > 5500 ? `${text.slice(0, 4000)} … ${text.slice(-1500)}` : text
    return `Title: ${title}\nDescription: ${description}\n${locationClues(origin, html)}\nPage text: ${body}`
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

// Cheap, reliable location signals pulled from the HTML, handed to the model as hints
function locationClues(origin: string, html: string): string {
  const clues: string[] = []
  const tld = new URL(origin).hostname.split(".").slice(-2).join(".")
  clues.push(`Domain extension: .${/^(co|com|org|net|gov|ac)\.[a-z]{2}$/.test(tld) ? tld : tld.split(".").pop()}`)
  const lang = html.match(/<html[^>]+lang=["']([^"']+)["']/i)?.[1]
  if (lang) clues.push(`Page language: ${lang}`)
  const locale = html.match(/<meta[^>]+property=["']og:locale["'][^>]+content=["']([^"']+)["']/i)?.[1]
  if (locale) clues.push(`og:locale: ${locale}`)
  const country = html.match(/"addressCountry"\s*:\s*"([^"]+)"/i)?.[1]
  const city = html.match(/"addressLocality"\s*:\s*"([^"]+)"/i)?.[1]
  if (country || city) clues.push(`Structured-data address: ${[city, country].filter(Boolean).join(", ")}`)
  const codes = [...new Set([...html.matchAll(/(?:tel:|\s)\+\s?(\d{1,3})[\s-]?\(?\d/g)].map((m) => `+${m[1]}`))].slice(0, 3)
  if (codes.length) clues.push(`Phone country codes: ${codes.join(", ")}`)
  return `Location clues: ${clues.join("; ")}`
}

// Country names the model may spell differently
const COUNTRY_ALIASES: Record<string, string> = {
  "usa": "united states", "us": "united states", "u.s.": "united states", "u.s.a.": "united states",
  "united states of america": "united states", "america": "united states",
  "uk": "united kingdom", "u.k.": "united kingdom", "england": "united kingdom", "great britain": "united kingdom",
  "britain": "united kingdom", "scotland": "united kingdom", "wales": "united kingdom",
  "uae": "united arab emirates", "bharat": "india",
}
function sameCountry(a: string, b: string): boolean {
  const norm = (c: string) => { const k = c.trim().toLowerCase(); return COUNTRY_ALIASES[k] ?? k }
  return norm(a) === norm(b)
}

// Placeholder answers small models sometimes give instead of real companies.
// Generic words are rejected only as the whole name (example.com, test-2.com) since real brands use them
// (testbook.com); unmistakable filler words are rejected anywhere in the name (dummycode.com, fakeagency.in).
const PLACEHOLDER = /^(example|test|sample|domain|website|company)[-\d]*\.|^[^.]*(dummy|placeholder|fake|lorem|yourcompany|yourbrand|competitor)/

// Drops invented domains: keep only sites that actually answer
async function isLive(domain: string): Promise<boolean> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 5000)
  try {
    const res = await fetch(`https://${domain}`, { method: "GET", signal: controller.signal, headers: { "User-Agent": USER_AGENT }, redirect: "follow" })
    res.body?.cancel().catch(() => {})
    return res.status < 500 // 403 etc. still means the site exists (and will show as "Couldn't check")
  } catch {
    return false
  } finally {
    clearTimeout(timer)
  }
}

function cleanDomain(value: string): string | null {
  try {
    const host = new URL(value.includes("://") ? value : `https://${value}`).hostname.toLowerCase().replace(/^www\./, "")
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) ? host : null
  } catch {
    return null
  }
}

// Parses the model's JSON and keeps only real-looking, reachable, distinct domains
// headquartered in the same country as the scanned site (when that country is known)
async function usableResult(text: string, host: string): Promise<Result> {
  let parsed: { headquarters?: Partial<Location>; competitors?: (Competitor & { country?: string })[] }
  try { parsed = JSON.parse(text) } catch { return { competitors: [], location: null } }

  const country = parsed.headquarters?.country?.trim() ?? ""
  const location = country ? { city: parsed.headquarters?.city?.trim() ?? "", country } : null

  const seen = new Set([host])
  const candidates: Competitor[] = []
  for (const c of parsed.competitors ?? []) {
    const domain = cleanDomain(c.domain ?? "")
    if (!domain || seen.has(domain) || PLACEHOLDER.test(domain)) continue
    if (location && !sameCountry(c.country ?? "", location.country)) continue
    seen.add(domain)
    candidates.push({ name: c.name?.trim() || domain, domain })
  }
  const live = await Promise.all(candidates.map((c) => isLive(c.domain)))
  return { competitors: candidates.filter((_, i) => live[i]).slice(0, MAX_COMPETITORS), location }
}

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("url")
  const host = raw ? cleanDomain(raw) : null
  if (!host) return NextResponse.json({ error: "invalid url" }, { status: 400 })

  const hit = cache.get(host)
  if (hit && Date.now() - hit.at < CACHE_MS) return NextResponse.json({ competitors: hit.competitors, location: hit.location })

  const homepage = await readHomepage(`https://${host}`)
  if (!homepage) return NextResponse.json({ competitors: [] })

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    console.error("competitors: GEMINI_API_KEY is not set")
    return NextResponse.json({ competitors: [] })
  }

  try {
    // No SDK retries (they back off for up to ~2 minutes on a busy model); we fall through to the next model instead.
    // 10s is the shortest timeout Gemini accepts.
    const ai = new GoogleGenAI({ apiKey, httpOptions: { timeout: 10000, retryOptions: { attempts: 1 } } })

    // Each attempt tries the next model. A busy model (503/429) or an answer with no usable
    // competitors (the lite model sometimes replies "Dummy / dummy.com") moves on to the next one.
    const attempts = [...MODELS, MODELS[MODELS.length - 1]]
    for (const [i, model] of attempts.entries()) {
      let text: string | undefined
      try {
        const response = await ai.models.generateContent({
          model,
          contents: `Website: ${host}\n\n<homepage>\n${homepage}\n</homepage>\n\nWork out where this business is headquartered, then list ${MAX_COMPETITORS + 2} direct competitors headquartered in that same country, best match first.`,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: "application/json",
            responseJsonSchema: SCHEMA,
            // Low on the first try for stable picks; higher on retries so a bad answer isn't simply repeated
            temperature: i === 0 ? 0.2 : 0.8,
          },
        })
        text = response.text
      } catch (error) {
        // Busy or rate-limited: log it and move on to the next model; anything else is a real error
        if (!(error instanceof ApiError) || !RETRYABLE.has(error.status)) throw error
        console.warn(`competitors: ${model} unavailable (${error.status}), trying next model`)
        continue
      }

      const result = text ? await usableResult(text, host) : { competitors: [], location: null }
      if (result.competitors.length > 0) {
        console.log(`competitors: ${host} (${result.location?.country || "location unknown"}) answered by ${model}`)
        cache.set(host, { at: Date.now(), ...result })
        return NextResponse.json(result)
      }
      console.warn(`competitors: ${model} gave no usable competitors for ${host}, trying again. Raw: ${text?.replace(/\s+/g, " ").slice(0, 400)}`)
    }

    // Empty results are not cached, so the next scan of this site tries again
    return NextResponse.json({ competitors: [] })
  } catch (error) {
    // Unexpected error (bad key, invalid request…); the box hides
    if (error instanceof ApiError) console.error(`competitors: Gemini API error ${error.status}`, error.message)
    else console.error("competitors: failed", error)
    return NextResponse.json({ competitors: [] })
  }
}
