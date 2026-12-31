import { describe, expect, it } from "vitest"
import { emailMatchesSite, siteDomain } from "@/lib/v3/domain"
import { accessGrant, approveGrant, checkCode, codeChallenge, readAccess, readApprove } from "@/lib/v3/access"

describe("email matches the site's domain", () => {
  it("matches the same domain and subdomains either way", () => {
    expect(emailMatchesSite("jane@supercode.in", "supercode.in")).toBe(true)
    expect(emailMatchesSite("Jane@SuperCode.in", siteDomain("https://www.supercode.in/"))).toBe(true)
    expect(emailMatchesSite("jane@uk.acme.com", "acme.com")).toBe(true)
    expect(emailMatchesSite("jane@acme.com", "blog.acme.com")).toBe(true)
  })
  it("rejects other domains, lookalikes and personal mail", () => {
    expect(emailMatchesSite("jane@gmail.com", "supercode.in")).toBe(false)
    expect(emailMatchesSite("jane@notsupercode.in", "supercode.in")).toBe(false)
    expect(emailMatchesSite("jane@supercode.in.evil.com", "supercode.in")).toBe(false)
    expect(emailMatchesSite("jane@in", "supercode.in")).toBe(false)
  })
})

describe("emailed code", () => {
  it("accepts the right code once", () => {
    const c = codeChallenge("jane@acme.com", "acme.com", "123456")
    expect(checkCode(c, "123456")).toEqual({ ok: true, email: "jane@acme.com", domain: "acme.com" })
    expect(checkCode(c, "123456").ok).toBe(false)
  })
  it("locks after 5 wrong tries", () => {
    const c = codeChallenge("bob@acme.com", "acme.com", "654321")
    for (let i = 0; i < 5; i++) expect(checkCode(c, "000000").ok).toBe(false)
    expect(checkCode(c, "654321").ok).toBe(false)
  })
  it("rejects a tampered challenge", () => {
    const c = codeChallenge("eve@acme.com", "acme.com", "111111")
    const [body, sig] = c.split(".")
    const forged = Buffer.from(JSON.stringify({ ...JSON.parse(Buffer.from(body, "base64url").toString()), d: "rival.com" })).toString("base64url")
    expect(checkCode(`${forged}.${sig}`, "111111").ok).toBe(false)
  })
})

describe("grants", () => {
  it("access and approve grants round-trip and don't stand in for each other", () => {
    const a = accessGrant("jane@acme.com", "acme.com", "approved")
    expect(readAccess(a)).toEqual({ email: "jane@acme.com", domain: "acme.com", via: "approved" })
    const ap = approveGrant("jane@gmail.com", "acme.com")
    expect(readApprove(ap)).toEqual({ email: "jane@gmail.com", domain: "acme.com" })
    expect(readAccess(ap)).toBeNull()
    expect(readApprove(a)).toBeNull()
    expect(readAccess("nonsense")).toBeNull()
  })
})
