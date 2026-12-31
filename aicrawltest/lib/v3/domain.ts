/**
 * Email / website domain matching for the advanced report. Pure functions, safe in the browser.
 * An address counts as the site's own when its domain is the site's domain, or one is a
 * subdomain of the other (jane@acme.com for blog.acme.com, jane@uk.acme.com for acme.com).
 */

export function siteDomain(url: string): string {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.toLowerCase().replace(/^www\./, "")
  } catch {
    return ""
  }
}

export function emailDomain(email: string): string {
  const at = email.trim().toLowerCase().lastIndexOf("@")
  return at < 0 ? "" : email.trim().toLowerCase().slice(at + 1).replace(/^www\./, "")
}

export function emailMatchesSite(email: string, site: string): boolean {
  const e = emailDomain(email)
  const s = site.toLowerCase().replace(/^www\./, "")
  if (!e || !s || !e.includes(".")) return false
  return e === s || e.endsWith(`.${s}`) || s.endsWith(`.${e}`)
}

/**
 * Testing switch: NEXT_PUBLIC_V3_SKIP_ACCESS=1 skips the email check for the advanced report, so
 * any site can be tested straight away. Ignored in production builds.
 */
export const SKIP_ACCESS = process.env.NEXT_PUBLIC_V3_SKIP_ACCESS === "1" && process.env.NODE_ENV !== "production"
export const SKIP_ACCESS_GRANT = "testing-skip-access"

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
