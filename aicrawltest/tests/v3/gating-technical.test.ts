import { describe, expect, it } from "vitest"
import { freeAnswerIds, toView } from "@/lib/v3/gating"
import { buildTechnical, scoreChecks } from "@/lib/v3/technical"
import { INTERVIEW_QUESTIONS } from "@/lib/v3/config"
import type { CheckResult } from "@/lib/crawl-data"
import type { InterviewAnswer, StoredReport, TechnicalCheck } from "@/lib/v3/types"

const SECRET_FIX = "SECRET-FIX-TEXT"
const SECRET_ANSWER = "SECRET-ANSWER-TEXT"
const SECRET_EVIDENCE = "SECRET-TECH-EVIDENCE"

function report(): StoredReport {
  const statuses: InterviewAnswer["status"][] = ["answered", "answered", "not_found", "partly", "not_found", "answered", "not_found", "answered", "not_found", "partly", "answered"]
  const interview = INTERVIEW_QUESTIONS.map((q, i): InterviewAnswer => ({
    questionId: q.id, question: q.question, asker: q.asker, status: statuses[i],
    answer: `${SECRET_ANSWER}-${q.id}`, evidence: statuses[i] === "not_found" ? [] : [{ quote: `quote-${q.id}`, url: "https://a.com/" }],
    whyItMatters: "why", fix: `${SECRET_FIX}-${q.id}`,
  }))
  const check = (id: string, severity: TechnicalCheck["severity"], status: TechnicalCheck["status"]): TechnicalCheck => ({
    id, severity, status, plainTitle: `Title ${id}`, technicalTitle: "tech", impact: "impact", evidence: SECRET_EVIDENCE, fix: SECRET_FIX, owner: "development", scored: true, weight: 10,
  })
  return {
    id: "00000000-0000-4000-8000-000000000000", domain: "a.com", url: "https://a.com/", scannedAt: new Date().toISOString(),
    pages: [{ url: "https://a.com/", type: "home", status: 200, title: "A", text: "PAGE-TEXT ".repeat(30), noindex: false, words: 30 }],
    profile: { name: "A", nameVariants: [], category: "software", offerings: [], industries: [], buyerRoles: ["CTOs"], regions: [] },
    modules: { technical: "done", interview: "done", mentions: "done" }, moduleNotes: {}, moduleStartedAt: {},
    interview,
    technical: { checks: [check("ai-access", "critical", "fail"), check("sitemap", "important", "warn"), check("llms-txt", "optional", "fail")], score: 50, grade: "D" },
    cost: [],
  }
}

describe("locked content", () => {
  it("is absent from the free view", () => {
    const r = report()
    const view = toView(r, false)
    const json = JSON.stringify(view)
    const free = freeAnswerIds(r.interview)
    expect(free.size).toBe(3)
    for (const a of r.interview) {
      expect(json.includes(`${SECRET_ANSWER}-${a.questionId}`)).toBe(free.has(a.questionId))
      expect(json.includes(`${SECRET_FIX}-${a.questionId}`)).toBe(free.has(a.questionId))
    }
    expect(json).not.toContain(SECRET_EVIDENCE)
    expect(json).not.toContain("PAGE-TEXT") // crawled text never leaves the server
    expect(view.technical?.locked).toBe(true)
    if (view.technical?.locked) expect(view.technical.critical).toEqual([{ id: "ai-access", plainTitle: "Title ai-access" }])
  })

  it("shows one answered question and at least one gap for free", () => {
    const r = report()
    const free = r.interview.filter((a) => freeAnswerIds(r.interview).has(a.questionId))
    expect(free.some((a) => a.status === "answered")).toBe(true)
    expect(free.some((a) => a.status === "not_found" || a.status === "partly")).toBe(true)
  })

  it("is fully present once unlocked", () => {
    const json = JSON.stringify(toView(report(), true))
    expect(json).toContain(`${SECRET_FIX}-pricing`)
    expect(json).toContain(SECRET_EVIDENCE)
    expect(json).not.toContain("PAGE-TEXT")
  })
})

describe("technical score", () => {
  const legacy = (id: string, status: CheckResult["status"]): CheckResult => ({ id, category: "", name: id, description: "", status, detail: "d", weight: 10 })
  const crawl = { pages: [], homeHtml: "", robotsTxt: null, homeLinks: [], origin: "https://a.com", home: null, sitemapUrls: [] }

  it("ignores optional checks and info results", () => {
    const withOptionalFailing = buildTechnical({ checks: [legacy("sitemap", "pass"), legacy("llms-txt", "fail"), legacy("api-access", "info")] }, crawl)
    const s = scoreChecks(withOptionalFailing.checks)
    expect(withOptionalFailing.checks.find((c) => c.id === "llms-txt")?.scored).toBe(false)
    expect(withOptionalFailing.checks.find((c) => c.id === "api-access")?.scored).toBe(false)
    // sitemap pass + ai-access pass (no robots.txt) are the only scored checks
    expect(s.score).toBe(100)
  })

  it("hides OAuth discovery for a site with no login", () => {
    const t = buildTechnical({ checks: [legacy("auth-discovery", "info")] }, crawl)
    expect(t.checks.some((c) => c.id === "auth-discovery")).toBe(false)
    const withLogin = buildTechnical({ checks: [legacy("auth-discovery", "info")] }, { ...crawl, homeLinks: [{ href: "https://a.com/login", text: "Log in" }] })
    expect(withLogin.checks.some((c) => c.id === "auth-discovery")).toBe(true)
  })

  it("drops the old combined robots check", () => {
    expect(buildTechnical({ checks: [legacy("robots-ai", "fail")] }, crawl).checks.some((c) => c.id === "robots-ai")).toBe(false)
  })
})
