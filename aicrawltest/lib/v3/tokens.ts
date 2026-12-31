import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto"
import { PERSONAL_EMAIL_DOMAINS } from "./config"

/**
 * Unlock tokens: an HMAC of the report id, given to a visitor after they leave their email.
 * The server checks it before sending locked content. REPORT_SIGNING_SECRET must be set in
 * production; without it a per-process secret is used (tokens then don't survive restarts).
 */

const g = globalThis as unknown as { __v3Secret?: string }
function secret(): string {
  const configured = process.env.REPORT_SIGNING_SECRET
  if (configured && configured.length >= 16) return configured
  if (process.env.NODE_ENV === "production") console.error("report v3: REPORT_SIGNING_SECRET is missing or too short")
  return (g.__v3Secret ??= randomBytes(32).toString("hex"))
}

export function unlockToken(reportId: string): string {
  return createHmac("sha256", secret()).update(`unlock:${reportId}`).digest("base64url")
}

export function isValidUnlockToken(reportId: string, token: string | null | undefined): boolean {
  if (!token) return false
  const expected = Buffer.from(unlockToken(reportId))
  const given = Buffer.from(token)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

/** Token from an "Authorization: Bearer <token>" header */
export function tokenFromRequest(req: Request): string | null {
  return req.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim() || null
}

/** Salted hash of the client IP, for rate limiting without storing the address itself */
export function ipHash(req: Request): string {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown"
  return createHash("sha256").update(`${secret()}:ip:${ip}`).digest("hex").slice(0, 32)
}

export function isPersonalEmail(email: string): boolean {
  return PERSONAL_EMAIL_DOMAINS.has(email.split("@")[1]?.toLowerCase() ?? "")
}

/**
 * Signed, expiring grants: "<base64url JSON>.<HMAC>". Used for the email-code challenge, the
 * proof that someone may see a domain's full report, and the team's approve link. The payload
 * is readable by whoever holds the token, so never put secrets in it (the code is hashed).
 */
export function signGrant(kind: string, data: Record<string, string>, ttlMs: number): string {
  const body = Buffer.from(JSON.stringify({ ...data, k: kind, x: Date.now() + ttlMs })).toString("base64url")
  return `${body}.${createHmac("sha256", secret()).update(`grant:${body}`).digest("base64url")}`
}

export function readGrant(kind: string, token: unknown): Record<string, string> | null {
  if (typeof token !== "string" || token.length > 2000) return null
  const [body, sig] = token.split(".")
  if (!body || !sig) return null
  const expected = Buffer.from(createHmac("sha256", secret()).update(`grant:${body}`).digest("base64url"))
  const given = Buffer.from(sig)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"))
    if (data.k !== kind || typeof data.x !== "number" || data.x < Date.now()) return null
    return data
  } catch {
    return null
  }
}

/** Keyed hash, e.g. of a one-time code, so the code itself never sits in a token */
export function keyedHash(value: string): string {
  return createHmac("sha256", secret()).update(`hash:${value}`).digest("base64url")
}
