import { lookup as dnsLookup } from "node:dns/promises"
import { isIP } from "node:net"
import { FETCH_LIMITS } from "./config"

/**
 * Fetching for the v3 pipeline. Every URL, and every redirect hop, must resolve to a public
 * address: private, loopback, link-local and other internal ranges are refused, so a submitted
 * URL can't make the server read its own network. Responses are capped in size and time.
 */

export class UnsafeUrlError extends Error {
  /** "unresolved" = the domain has no DNS records (a typo, usually), not an unsafe address */
  constructor(message: string, readonly code: "unsafe" | "unresolved" = "unsafe") { super(message) }
}

export interface SafeResponse {
  url: string
  status: number
  ok: boolean
  headers: Headers
  text: string
  redirected: boolean
}

export interface SafeFetchDeps {
  lookup?: (host: string) => Promise<{ address: string }[]>
  fetch?: typeof fetch
}

const defaultLookup = (host: string) => dnsLookup(host, { all: true, verbatim: true })

function ipv4ToInt(ip: string): number {
  return ip.split(".").reduce((n, part) => (n << 8) + Number(part), 0) >>> 0
}

const V4_BLOCKED: [string, number][] = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16],
  ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
]

function isBlockedV4(ip: string): boolean {
  const n = ipv4ToInt(ip)
  return V4_BLOCKED.some(([base, bits]) => {
    const mask = bits === 0 ? 0 : (~0 << (32 - bits)) >>> 0
    return (n & mask) === (ipv4ToInt(base) & mask)
  })
}

/** Expands an IPv6 address into its 8 groups as numbers */
function ipv6Groups(ip: string): number[] | null {
  let addr = ip.toLowerCase().split("%")[0]
  // Embedded IPv4 at the end (::ffff:1.2.3.4)
  const v4 = addr.match(/(\d+\.\d+\.\d+\.\d+)$/)
  if (v4) {
    const n = ipv4ToInt(v4[1])
    addr = addr.slice(0, -v4[1].length) + `${(n >>> 16).toString(16)}:${(n & 0xffff).toString(16)}`
  }
  const [head, tail] = addr.split("::")
  const h = head ? head.split(":") : []
  const t = tail !== undefined ? (tail ? tail.split(":") : []) : []
  if (tail === undefined && h.length !== 8) return null
  const groups = [...h, ...Array(8 - h.length - t.length).fill("0"), ...t].map((g) => parseInt(g || "0", 16))
  return groups.length === 8 && groups.every((g) => g >= 0 && g <= 0xffff) ? groups : null
}

/** True for any address that isn't on the public internet */
export function isPrivateIp(ip: string): boolean {
  const kind = isIP(ip)
  if (kind === 4) return isBlockedV4(ip)
  if (kind !== 6) return true
  const g = ipv6Groups(ip)
  if (!g) return true
  if (g.every((x) => x === 0)) return true // ::
  if (g.slice(0, 7).every((x) => x === 0) && g[7] === 1) return true // ::1
  // IPv4-mapped (::ffff:a.b.c.d) and NAT64 (64:ff9b::a.b.c.d): judge the embedded IPv4 address
  const mapped = g.slice(0, 5).every((x) => x === 0) && g[5] === 0xffff
  const nat64 = g[0] === 0x64 && g[1] === 0xff9b && g.slice(2, 6).every((x) => x === 0)
  if (mapped || nat64) return isBlockedV4(`${g[6] >> 8}.${g[6] & 255}.${g[7] >> 8}.${g[7] & 255}`)
  if ((g[0] & 0xfe00) === 0xfc00) return true // fc00::/7 unique local
  if ((g[0] & 0xffc0) === 0xfe80) return true // fe80::/10 link-local
  if ((g[0] & 0xff00) === 0xff00) return true // ff00::/8 multicast
  if (g[0] === 0x2001 && g[1] === 0x0db8) return true // documentation
  return false
}

const BLOCKED_HOSTS = /(^|\.)(localhost|local|internal|intranet|lan|home|corp|localdomain)$/i

/** Throws UnsafeUrlError unless the URL is http(s) on a default port and resolves only to public IPs */
export async function assertPublicUrl(raw: string | URL, deps: SafeFetchDeps = {}): Promise<URL> {
  let url: URL
  try { url = new URL(raw) } catch { throw new UnsafeUrlError("Invalid URL") }
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new UnsafeUrlError("Only http and https URLs are allowed")
  if (url.username || url.password) throw new UnsafeUrlError("URLs with credentials are not allowed")
  if (url.port && url.port !== "80" && url.port !== "443") throw new UnsafeUrlError("Non-standard ports are not allowed")
  const host = url.hostname.replace(/^\[|\]$/g, "")
  if (isIP(host)) {
    if (isPrivateIp(host)) throw new UnsafeUrlError("Private or internal address")
    return url
  }
  if (!host.includes(".") || BLOCKED_HOSTS.test(host)) throw new UnsafeUrlError("Private or internal host")
  let addresses: { address: string }[]
  try { addresses = await (deps.lookup ?? defaultLookup)(host) } catch { throw new UnsafeUrlError("Domain does not resolve", "unresolved") }
  if (addresses.length === 0) throw new UnsafeUrlError("Domain does not resolve", "unresolved")
  if (addresses.some((a) => isPrivateIp(a.address))) {
    throw new UnsafeUrlError("Private or internal address")
  }
  return url
}

async function readCapped(res: Response, maxBytes: number): Promise<string> {
  if (!res.body) return ""
  const reader = res.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > maxBytes) {
      chunks.push(value.slice(0, value.byteLength - (size - maxBytes)))
      await reader.cancel().catch(() => {})
      break
    }
    chunks.push(value)
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(Buffer.concat(chunks))
}

/**
 * GET a URL, following redirects by hand so each hop is checked. Returns null on network
 * failure or timeout; throws UnsafeUrlError when the URL or a redirect target isn't public.
 */
export async function safeFetch(
  raw: string,
  init: { headers?: Record<string, string>; timeoutMs?: number; maxBytes?: number } = {},
  deps: SafeFetchDeps = {},
): Promise<SafeResponse | null> {
  const doFetch = deps.fetch ?? fetch
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), init.timeoutMs ?? FETCH_LIMITS.timeoutMs)
  let current = raw
  try {
    for (let hop = 0; hop <= FETCH_LIMITS.maxRedirects; hop++) {
      const url = await assertPublicUrl(current, deps)
      let res: Response
      try {
        res = await doFetch(url.toString(), {
          signal: controller.signal,
          redirect: "manual",
          headers: { "User-Agent": FETCH_LIMITS.userAgent, Accept: "text/html,application/xhtml+xml,*/*;q=0.8", ...init.headers },
        })
      } catch {
        return null
      }
      const location = res.headers.get("location")
      if (res.status >= 300 && res.status < 400 && location) {
        res.body?.cancel().catch(() => {})
        current = new URL(location, url).toString()
        continue
      }
      let text = ""
      try { text = await readCapped(res, init.maxBytes ?? FETCH_LIMITS.maxBytes) } catch { /* partial body is fine */ }
      return { url: url.toString(), status: res.status, ok: res.ok, headers: res.headers, text, redirected: hop > 0 }
    }
    return null // too many redirects
  } finally {
    clearTimeout(timer)
  }
}
