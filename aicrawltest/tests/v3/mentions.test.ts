import { describe, expect, it } from "vitest"
import { brandNames, namesCompany, runMentionCheck, sameSite, sourceHost } from "@/lib/v3/mentions"
import { companiesNamed, mentionLabel, mentionSummary } from "@/lib/v3/summary"
import { toView } from "@/lib/v3/gating"
import type { JsonCaller, SearchCaller } from "@/lib/v3/ai"
import type { CompanyProfile, MentionAnswer, StoredReport } from "@/lib/v3/types"

const profile: CompanyProfile = {
  name: "Supercode", nameVariants: ["Supercode Technologies", "SC"], category: "B2B web design",
  offerings: ["websites"], industries: ["SaaS"], buyerRoles: ["marketing heads"], regions: ["India"],
}

const answer = (over: Partial<MentionAnswer> = {}): MentionAnswer => ({
  question: "Which agencies build B2B websites in India?", type: "shortlist", engine: "gemini", status: "ok",
  answer: "Try Acme.", companies: [], sources: [], mentioned: false, cited: false, askedAt: "2026-12-23T00:00:00Z", ...over,
})

describe("mention detection", () => {
  it("matches whole names, case-insensitively, and skips names under 3 characters", () => {
    const names = brandNames(profile)
    expect(names).not.toContain("sc")
    expect(namesCompany("Consider SUPERCODE for this.", names, "supercode.in")).toBe(true)
    expect(namesCompany("SuperCoders is another option.", names, "supercode.in")).toBe(false)
    expect(namesCompany("See supercode.in/work", names, "supercode.in")).toBe(true)
    expect(namesCompany("Acme and Beta.", names, "supercode.in")).toBe(false)
  })

  it("reads the site from grounding sources", () => {
    expect(sourceHost({ url: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/x", title: "supercode.in" })).toBe("supercode.in")
    expect(sourceHost({ url: "https://www.clutch.co/a", title: "Top agencies" })).toBe("clutch.co")
    expect(sameSite("blog.supercode.in", "supercode.in")).toBe(true)
    expect(sameSite("notsupercode.in", "supercode.in")).toBe(false)
  })
})

describe("mention labels", () => {
  it("uses the plan's thresholds", () => {
    expect(mentionLabel(0.6)).toBe("often")
    expect(mentionLabel(0.25)).toBe("sometimes")
    expect(mentionLabel(0.1)).toBe("rarely")
    expect(mentionLabel(0)).toBe("no")
  })

  it("says couldn't check when under 75% of planned answers came back", () => {
    const answers = [...Array(5)].map(() => answer({ mentioned: true })).concat([...Array(3)].map(() => answer({ status: "error" })))
    expect(mentionSummary(answers, "done").label).toBe("couldnt_check")
    const enough = [...Array(6)].map((_, i) => answer({ mentioned: i < 2 })).concat([answer({ status: "error" }), answer({ status: "error" })])
    const s = mentionSummary(enough, "done")
    expect(s).toMatchObject({ label: "sometimes", named: 2, valid: 6, planned: 8 })
    expect(mentionSummary([], "running").label).toBeNull()
    expect(mentionSummary([], "failed").label).toBe("couldnt_check")
  })

  it("ranks named companies, skips directories, and always includes the company", () => {
    const answers = [
      answer({ companies: [{ name: "Acme", domain: "acme.com", kind: "vendor" }, { name: "Clutch", domain: "clutch.co", kind: "directory" }] }),
      answer({ companies: [{ name: "Acme Inc", domain: "acme.com", kind: "vendor" }, { name: "Beta", domain: "", kind: "vendor" }] }),
    ]
    const ranked = companiesNamed(answers, { name: "Supercode", domain: "supercode.in" })
    expect(ranked.map((c) => [c.name, c.count, c.isYou])).toEqual([["Acme", 2, false], ["Beta", 1, false], ["Supercode", 0, true]])
  })
})

describe("mention check run", () => {
  it("drops branded questions, detects mentions in code, and survives failed questions", async () => {
    const call: JsonCaller = async (c) => {
      if (c.module === "mentions:questions") {
        const raw = {
          questions: [
            { type: "shortlist", question: "Which agencies build B2B websites for SaaS companies in India?" },
            { type: "shortlist", question: "Is Supercode a good agency for B2B websites in India?" },
            { type: "shortlist", question: "Best web design agencies for enterprise B2B brands?" },
            { type: "shortlist", question: "Top agencies that redesign B2B SaaS marketing websites?" },
            { type: "use_case", question: "Who can rebuild our B2B website so it generates more demo requests?" },
            { type: "use_case", question: "Which firms help a SaaS company migrate its marketing site to a faster stack?" },
            { type: "industry_region", question: "Which web agencies in Bangalore work with B2B SaaS companies?" },
            { type: "industry_region", question: "Good B2B website design partners for fintech companies in India?" },
            { type: "comparison", question: "Should a B2B company hire a specialist agency or a freelancer for its website?" },
          ],
        }
        return { data: c.validate(raw)!, cost: { module: c.module, costUsd: 0, ms: 0 } } as never
      }
      return { data: c.validate({ answers: [{ id: "a0", companies: [{ name: "Supercode", domain: "supercode.in", kind: "vendor" }, { name: "Invented Co", domain: "", kind: "vendor" }] }] })!, cost: { module: c.module, costUsd: 0, ms: 0 } } as never
    }
    let n = 0
    const search: SearchCaller = async () => {
      n++
      if (n === 3) throw new Error("busy")
      return { text: n === 1 ? "Supercode is a strong choice." : "Acme is good.", sources: n === 1 ? [{ url: "x", title: "supercode.in" }] : [], queries: ["q"], cost: { module: "m", costUsd: 0, ms: 0 } }
    }
    const run = await runMentionCheck(profile, "supercode.in", { call, search })
    expect(run.answers).toHaveLength(8)
    expect(run.answers.some((a) => /Supercode/.test(a.question))).toBe(false)
    expect(run.answers[0]).toMatchObject({ mentioned: true, cited: true })
    expect(run.answers[0].companies.map((c) => c.name)).toEqual(["Supercode"]) // "Invented Co" isn't in the text
    expect(run.answers.filter((a) => a.status === "error")).toHaveLength(1)
  })
})

describe("free-tier fallback", () => {
  it("asks without web search once the key has no search quota", async () => {
    const call: JsonCaller = async (c) => {
      const raw = c.module === "mentions:questions"
        ? { questions: [
            ...["Which agencies build B2B websites for SaaS firms?", "Best web design agencies for enterprise B2B brands?", "Top agencies that redesign B2B marketing websites?"].map((question) => ({ type: "shortlist", question })),
            ...["Who can rebuild our B2B website to win more demos?", "Which firms migrate a SaaS marketing site to a faster stack?"].map((question) => ({ type: "use_case", question })),
            ...["Which web agencies in Bangalore work with SaaS companies?", "Good B2B website partners for fintech in India?"].map((question) => ({ type: "industry_region", question })),
            { type: "comparison", question: "Should a B2B company hire an agency or a freelancer for its website?" },
          ] }
        : { answers: [] }
      return { data: c.validate(raw)!, cost: { module: c.module, costUsd: 0, ms: 0 } } as never
    }
    const webCalls: boolean[] = []
    const search: SearchCaller = async ({ web }) => {
      webCalls.push(web !== false)
      if (web !== false) throw new Error('No model answered: {"error":{"code":429,"status":"RESOURCE_EXHAUSTED"}}')
      return { text: "Supercode and Acme.", sources: [], queries: [], cost: { module: "m", costUsd: 0, ms: 0 } }
    }
    const run = await runMentionCheck(profile, "supercode.in", { call, search })
    expect(run.answers.every((a) => a.status === "ok" && a.engine === "gemini-no-search" && a.mentioned)).toBe(true)
    expect(webCalls.filter(Boolean).length).toBeLessThanOrEqual(2) // stops trying search after the refusal
  })
})

describe("mention gating", () => {
  it("keeps answer text and sources out of the locked view", () => {
    const report = {
      id: "00000000-0000-4000-8000-000000000000", domain: "supercode.in", url: "https://supercode.in/", scannedAt: "2026-12-23T00:00:00Z",
      pages: [], profile, modules: { technical: "done", interview: "done", mentions: "done" }, moduleNotes: {}, moduleStartedAt: {},
      interview: [], technical: null, cost: [],
      mentions: [answer({ answer: "SECRET-ANSWER", sources: [{ url: "https://secret.example", title: "secret" }], companies: [{ name: "Acme", domain: "acme.com", kind: "vendor" }] })],
    } as StoredReport
    const locked = JSON.stringify(toView(report, false))
    expect(locked).not.toContain("SECRET-ANSWER")
    expect(locked).not.toContain("secret.example")
    expect(locked).toContain("Acme") // companies AI named are free
    expect(JSON.stringify(toView(report, true))).toContain("SECRET-ANSWER")
  })
})
