import { randomInt } from "node:crypto"
import { keyedHash, readGrant, signGrant } from "./tokens"

/**
 * Who may see a domain's full advanced report:
 *  - someone who proves they own an address at that domain (6-digit code sent by email), or
 *  - someone the Supercode team approved after an access request.
 * Both end in an "access" grant naming the email and the domain; /api/v3/unlock accepts it only
 * for a report of that domain.
 */

const MIN = 60_000
export const CODE_TTL = 10 * MIN
export const CODE_ATTEMPTS = 5
const VERIFIED_TTL = 24 * 60 * MIN
export const APPROVED_TTL = 14 * 24 * 60 * MIN
const APPROVE_LINK_TTL = 14 * 24 * 60 * MIN

export function newCode(): string {
  return String(randomInt(0, 1_000_000)).padStart(6, "0")
}

export function codeChallenge(email: string, domain: string, code: string): string {
  return signGrant("code", { e: email, d: domain, h: keyedHash(`${email}:${domain}:${code}`) }, CODE_TTL)
}

const g = globalThis as unknown as { __v3CodeTries?: Map<string, number> }
const tries: Map<string, number> = (g.__v3CodeTries ??= new Map())

export type CodeCheck = { ok: true; email: string; domain: string } | { ok: false; error: string }

export function checkCode(challenge: unknown, code: unknown): CodeCheck {
  const data = readGrant("code", challenge)
  if (!data) return { ok: false, error: "This code has expired. Please send a new one." }
  const key = keyedHash(String(challenge))
  const used = tries.get(key) ?? 0
  if (used >= CODE_ATTEMPTS) return { ok: false, error: "Too many attempts. Please send a new code." }
  const clean = typeof code === "string" ? code.replace(/\D/g, "") : ""
  if (clean.length !== 6 || keyedHash(`${data.e}:${data.d}:${clean}`) !== data.h) {
    tries.set(key, used + 1)
    if (tries.size > 5000) tries.clear()
    return { ok: false, error: "That code isn't right. Please check the email and try again." }
  }
  tries.set(key, CODE_ATTEMPTS) // one use only
  return { ok: true, email: data.e, domain: data.d }
}

export function accessGrant(email: string, domain: string, via: "code" | "approved"): string {
  return signGrant("access", { e: email, d: domain, v: via }, via === "code" ? VERIFIED_TTL : APPROVED_TTL)
}

export function readAccess(token: unknown): { email: string; domain: string; via: string } | null {
  const data = readGrant("access", token)
  return data ? { email: data.e, domain: data.d, via: data.v } : null
}

export function approveGrant(email: string, domain: string): string {
  return signGrant("approve", { e: email, d: domain }, APPROVE_LINK_TTL)
}

export function readApprove(token: unknown): { email: string; domain: string } | null {
  const data = readGrant("approve", token)
  return data ? { email: data.e, domain: data.d } : null
}

/** Absolute base URL for links in emails */
export function siteOrigin(req: Request): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin).replace(/\/$/, "")
}
