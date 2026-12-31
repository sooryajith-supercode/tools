import { describe, expect, it } from "vitest"
import { botAccess, isAllowed, parseRobots } from "@/lib/checks/robots"
import { aiAccessChecks } from "@/lib/v3/technical"
import type { CrawledPage } from "@/lib/v3/types"

describe("robots.txt parsing", () => {
  const txt = `
User-agent: *
Disallow: /private/
Allow: /private/public$

User-agent: GPTBot
User-agent: ClaudeBot
Disallow: /

User-agent: OAI-SearchBot
Disallow:
`
  const groups = parseRobots(txt)
  it("applies named groups and falls back to *", () => {
    expect(isAllowed(groups, "GPTBot", "/")).toBe(false)
    expect(isAllowed(groups, "ClaudeBot", "/about")).toBe(false)
    expect(isAllowed(groups, "OAI-SearchBot", "/private/x")).toBe(true) // its own group allows all
    expect(isAllowed(groups, "PerplexityBot", "/private/x")).toBe(false)
    expect(isAllowed(groups, "PerplexityBot", "/private/public")).toBe(true)
    expect(isAllowed(groups, "PerplexityBot", "/")).toBe(true)
  })
  it("matches user-agent tokens case-insensitively", () => {
    expect(isAllowed(parseRobots("User-agent: gptbot\nDisallow: /"), "GPTBot", "/")).toBe(false)
  })
  it("supports * wildcards", () => {
    expect(isAllowed(parseRobots("User-agent: *\nDisallow: /*.pdf$"), "Bingbot", "/files/a.pdf")).toBe(false)
  })
  it("separates search and training bots", () => {
    const access = botAccess(txt, ["/"])
    expect(access.find((a) => a.bot.token === "GPTBot")?.blockedHome).toBe(true)
    expect(access.find((a) => a.bot.token === "OAI-SearchBot")?.blockedHome).toBe(false)
  })
})

describe("AI access checks", () => {
  const pages: CrawledPage[] = [{ url: "https://a.com/", type: "home", status: 200, title: "", text: "", noindex: false, words: 0 }]
  it("treats blocking only training bots as information, not a failure", () => {
    const [main, training] = aiAccessChecks("User-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /", pages)
    expect(main.status).toBe("pass")
    expect(training.status).toBe("info")
    expect(training.evidence).toContain("GPTBot")
  })
  it("fails when a search bot is blocked, naming it in the evidence", () => {
    const [main] = aiAccessChecks("User-agent: OAI-SearchBot\nDisallow: /", pages)
    expect(main.status).toBe("fail")
    expect(main.evidence).toContain("OAI-SearchBot")
  })
  it("fails when everything is blocked for all bots", () => {
    expect(aiAccessChecks("User-agent: *\nDisallow: /", pages)[0].status).toBe("fail")
  })
})
