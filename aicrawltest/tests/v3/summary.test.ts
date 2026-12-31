import { describe, expect, it } from "vitest"
import { criticalSummary, understandingLabel, understandingSummary } from "@/lib/v3/summary"
import { INTERVIEW_QUESTIONS } from "@/lib/v3/config"
import type { InterviewAnswer, TechnicalCheck } from "@/lib/v3/types"

type S = InterviewAnswer["status"]
/** Builds 11 answers: the given statuses in question order */
function answers(statuses: S[]): InterviewAnswer[] {
  return INTERVIEW_QUESTIONS.slice(0, statuses.length).map((q, i) => ({
    questionId: q.id, question: q.question, asker: q.asker, status: statuses[i],
    answer: "", evidence: [], whyItMatters: "", fix: "",
  }))
}
const fill = (n: number, s: S) => Array<S>(n).fill(s)
const done = { status: "done" as const, readableText: true }

describe("understanding label thresholds", () => {
  it("80% or more is Very well", () => {
    // 8 answered + 1 partly of 10 evaluated = 8.5/10 = 85%; core questions answered
    const s = understandingSummary(answers([...fill(8, "answered"), "partly", "not_found", "not_found"]), done)
    expect(s.score).toBeCloseTo(8.5 / 11)
    expect(s.label).toBe("moderately") // 77%: below 80
    const s2 = understandingSummary(answers([...fill(9, "answered"), "not_found", "not_found"]), done)
    expect(s2.score).toBeCloseTo(9 / 11) // 81.8%
    expect(s2.label).toBe("very_well")
  })

  it("exactly 80% is Very well, just under is Moderately", () => {
    expect(understandingLabel(0.8, answers(fill(11, "answered")))).toBe("very_well")
    expect(understandingLabel(0.7999, answers(fill(11, "answered")))).toBe("moderately")
  })

  it("exactly 50% is Moderately, just under is Poorly", () => {
    expect(understandingLabel(0.5, answers(fill(11, "answered")))).toBe("moderately")
    expect(understandingLabel(0.4999, answers(fill(11, "answered")))).toBe("poorly")
  })

  it("partly counts as half", () => {
    const s = understandingSummary(answers(fill(10, "partly").concat("answered")), done)
    expect(s.score).toBeCloseTo((1 + 0.5 * 10) / 11)
    expect(s.label).toBe("moderately")
  })

  it("caps at Moderately when 'What does the company do?' or 'Who is it for?' isn't fully answered", () => {
    expect(understandingLabel(1, answers(["partly", ...fill(10, "answered")]))).toBe("moderately")
    expect(understandingLabel(1, answers(["answered", "not_found", ...fill(9, "answered")]))).toBe("moderately")
  })

  it("excludes errors from the score and reports how many there were", () => {
    const s = understandingSummary(answers([...fill(9, "answered"), "error", "error"]), done)
    expect(s.evaluated).toBe(9)
    expect(s.errors).toBe(2)
    expect(s.score).toBe(1)
    expect(s.label).toBe("very_well")
  })

  it("never shows a failure as Poorly", () => {
    expect(understandingSummary([], { status: "failed", readableText: true }).label).toBe("couldnt_check")
    expect(understandingSummary(answers(fill(11, "error")), done).label).toBe("couldnt_check")
  })

  it("says AI can't read the site when no usable text was fetched", () => {
    expect(understandingSummary([], { status: "failed", readableText: false }).label).toBe("cant_read")
  })

  it("has no label while the module is still running", () => {
    expect(understandingSummary([], { status: "running", readableText: true }).label).toBeNull()
  })
})

describe("critical summary", () => {
  const check = (severity: TechnicalCheck["severity"], status: TechnicalCheck["status"]): TechnicalCheck => ({
    id: `${severity}-${status}`, severity, status, plainTitle: "", technicalTitle: "", impact: "", evidence: "", fix: "",
    owner: "development", scored: true, weight: 1,
  })
  it("counts only failing critical checks, and counts improvements separately", () => {
    const s = criticalSummary([check("critical", "fail"), check("critical", "warn"), check("important", "fail"), check("optional", "warn"), check("critical", "pass")])
    expect(s.count).toBe(1)
    expect(s.improvements).toBe(4)
  })
})
