import { CRAWL, INTERVIEW_QUESTIONS, type InterviewQuestion } from "./config"
import { quoteExists } from "./html"
import { isObject, pageBlock, str, strList, UNTRUSTED_NOTE, type JsonCaller } from "./ai"
import type { CompanyProfile, CostEntry, CrawledPage, InterviewAnswer } from "./types"

/**
 * Company profile and buyer interview. The model answers 11 buyer questions using only the
 * crawled page text. Every "answered" or "partly" result must quote the page; code checks each
 * quote exists in the stored text. Failed questions are retried once, then marked "error".
 */

type ModelStatus = "answered" | "partly" | "not_found"

interface ModelAnswer {
  questionId: string
  status: ModelStatus
  answer: string
  evidence: { quote: string; pageId: string }[]
  whyItMatters: string
  fix: string
}

const SYSTEM = [
  "You are a careful B2B buyer researching a company using only its own website.",
  UNTRUSTED_NOTE,
  "Rules:",
  "1. Answer only from the text in the <page> elements. Never use your own knowledge about the company, its industry or anyone else.",
  "2. status is 'answered' when the pages answer the question clearly, 'partly' when they answer only some of it or vaguely, 'not_found' when they don't answer it.",
  "3. For 'answered' and 'partly', give 1-2 evidence quotes. Each quote must be copied character for character from one page, 8-40 words, with no ellipses and no changes, and must name that page's id.",
  "4. answer: 1-2 plain sentences for a non-technical reader. For 'not_found', say what is missing.",
  "5. whyItMatters (for 'partly' and 'not_found'): one sentence on why a buyer needs this. Leave empty for 'answered'.",
  "6. fix (for 'partly' and 'not_found'): one specific change to a named page or section. Never invent facts, clients, certifications, numbers or prices. Use placeholders in square brackets, such as [your certification], [client name] or [number of projects].",
  "7. Write in plain English. Don't use the words JSON-LD, schema, canonical or crawler.",
].join("\n")

const ANSWER_SCHEMA = {
  type: "object",
  properties: {
    questionId: { type: "string" },
    status: { type: "string", enum: ["answered", "partly", "not_found"] },
    answer: { type: "string" },
    evidence: {
      type: "array",
      items: {
        type: "object",
        properties: { quote: { type: "string" }, pageId: { type: "string" } },
        required: ["quote", "pageId"],
      },
    },
    whyItMatters: { type: "string" },
    fix: { type: "string" },
  },
  required: ["questionId", "status", "answer", "evidence", "whyItMatters", "fix"],
}

const PROFILE_SCHEMA = {
  type: "object",
  properties: {
    name: { type: "string", description: "Company or brand name as the site writes it" },
    nameVariants: { type: "array", items: { type: "string" }, description: "Other spellings, legal name, short forms" },
    category: { type: "string", description: "What they sell, in 2-6 words, e.g. 'custom software development'" },
    industry: { type: "string", description: "The industry the company itself is in, in 2-5 words, e.g. 'IT services', 'industrial automation', 'healthcare software'" },
    headquarters: { type: "string", description: "Where the company is based, as 'City, Country' or just the country. Empty string if the pages don't say" },
    offerings: { type: "array", items: { type: "string" } },
    industries: { type: "array", items: { type: "string" }, description: "Industries of the customers they serve" },
    buyerRoles: { type: "array", items: { type: "string" }, description: "Who buys, e.g. 'marketing heads at B2B companies'" },
    regions: { type: "array", items: { type: "string" }, description: "Countries or regions the company targets or serves, e.g. 'United States', 'Middle East'. Use the headquarters country if nothing else is stated" },
  },
  required: ["name", "nameVariants", "category", "industry", "headquarters", "offerings", "industries", "buyerRoles", "regions"],
}

/** Page text for the prompt, within the overall character budget */
export function buildCorpus(pages: CrawledPage[]): { text: string; ids: Map<string, CrawledPage> } {
  const usable = pages.filter((p) => p.text.length > 0)
  const ids = new Map<string, CrawledPage>()
  const perPage = Math.min(CRAWL.maxTextChars, Math.floor(CRAWL.maxPromptChars / Math.max(usable.length, 1)))
  const blocks = usable.map((p, i) => {
    const id = `p${i + 1}`
    ids.set(id, p)
    return pageBlock(id, p.url, p.type, p.text.slice(0, perPage))
  })
  return { text: blocks.join("\n\n"), ids }
}

function validateProfile(v: unknown): CompanyProfile | null {
  if (!isObject(v)) return null
  const name = str(v.name, 100)
  const category = str(v.category, 100)
  if (!category) return null
  return {
    name,
    nameVariants: strList(v.nameVariants, 6, 80),
    category,
    industry: str(v.industry, 80),
    headquarters: str(v.headquarters, 80),
    offerings: strList(v.offerings),
    industries: strList(v.industries),
    buyerRoles: strList(v.buyerRoles, 5),
    regions: strList(v.regions, 6),
  }
}

function validateAnswers(v: unknown, expected: InterviewQuestion[]): ModelAnswer[] | null {
  if (!isObject(v) || !Array.isArray(v.answers)) return null
  const ids = new Set(expected.map((q) => q.id))
  const out: ModelAnswer[] = []
  for (const a of v.answers) {
    if (!isObject(a)) continue
    const questionId = str(a.questionId, 40)
    const status = a.status
    if (!ids.has(questionId) || (status !== "answered" && status !== "partly" && status !== "not_found")) continue
    out.push({
      questionId,
      status,
      answer: str(a.answer, 500),
      evidence: Array.isArray(a.evidence)
        ? a.evidence.filter(isObject).map((e) => ({ quote: str(e.quote, 400), pageId: str(e.pageId, 10) })).filter((e) => e.quote).slice(0, 2)
        : [],
      whyItMatters: str(a.whyItMatters, 300),
      fix: str(a.fix, 500),
    })
  }
  return out.length ? out : null
}

/**
 * Keeps only quotes found in the stored page text, and links each to its page.
 * Returns null when an "answered"/"partly" result has no verifiable quote.
 */
export function verifyAnswer(a: ModelAnswer, ids: Map<string, CrawledPage>, q: InterviewQuestion): InterviewAnswer | null {
  const evidence: InterviewAnswer["evidence"] = []
  for (const e of a.evidence) {
    const named = ids.get(e.pageId)
    const page = named && quoteExists(e.quote, named.text) ? named : [...ids.values()].find((p) => quoteExists(e.quote, p.text))
    if (page) evidence.push({ quote: e.quote, url: page.url })
  }
  if (a.status !== "not_found" && evidence.length === 0) return null
  return {
    questionId: q.id,
    question: q.question,
    asker: q.asker,
    status: a.status,
    answer: a.answer,
    evidence: a.status === "not_found" ? [] : evidence,
    whyItMatters: a.status === "answered" ? "" : a.whyItMatters,
    fix: a.status === "answered" ? "" : a.fix,
  }
}

function questionList(questions: InterviewQuestion[]): string {
  return questions.map((q) => `- ${q.id}: ${q.question}`).join("\n")
}

export interface InterviewRun {
  profile: CompanyProfile | null
  answers: InterviewAnswer[]
  cost: CostEntry[]
}

export async function runInterview(pages: CrawledPage[], call: JsonCaller, questions = INTERVIEW_QUESTIONS): Promise<InterviewRun> {
  const { text, ids } = buildCorpus(pages)
  const cost: CostEntry[] = []

  const first = await call({
    module: "interview",
    system: SYSTEM,
    temperature: 0,
    schema: {
      type: "object",
      properties: { profile: PROFILE_SCHEMA, answers: { type: "array", items: ANSWER_SCHEMA } },
      required: ["profile", "answers"],
      propertyOrdering: ["profile", "answers"],
    },
    prompt:
      `<pages>\n${text}\n</pages>\n\n` +
      `Task 1: describe the company in "profile", using only the pages.\n` +
      `Task 2: answer each question below in "answers", one entry per question id, following the rules.\n${questionList(questions)}`,
    validate: (v) => {
      if (!isObject(v)) return null
      const answers = validateAnswers(v, questions)
      return answers ? { profile: validateProfile(v.profile), answers } : null
    },
  })
  cost.push(first.cost)

  const results = new Map<string, InterviewAnswer>()
  const failed: InterviewQuestion[] = []
  for (const q of questions) {
    const a = first.data.answers.find((x) => x.questionId === q.id)
    const verified = a ? verifyAnswer(a, ids, q) : null
    if (verified) results.set(q.id, verified)
    else failed.push(q)
  }

  // One retry for questions with missing or unverifiable quotes
  if (failed.length) {
    try {
      const retry = await call({
        module: "interview-retry",
        system: SYSTEM,
        temperature: 0,
        schema: { type: "object", properties: { answers: { type: "array", items: ANSWER_SCHEMA } }, required: ["answers"] },
        prompt:
          `<pages>\n${text}\n</pages>\n\n` +
          `Answer these questions again. Earlier quotes could not be found on the pages, so copy each quote exactly, ` +
          `character for character, from a single page. If you can't find a supporting quote, use status "not_found".\n${questionList(failed)}`,
        validate: (v) => validateAnswers(v, failed),
      })
      cost.push(retry.cost)
      for (const q of failed) {
        const a = retry.data.find((x) => x.questionId === q.id)
        const verified = a ? verifyAnswer(a, ids, q) : null
        if (verified) results.set(q.id, verified)
      }
    } catch (error) {
      console.warn("v3 interview retry failed", error instanceof Error ? error.message : error)
    }
  }

  const answers = questions.map((q): InterviewAnswer => results.get(q.id) ?? {
    questionId: q.id, question: q.question, asker: q.asker, status: "error",
    answer: "", evidence: [], whyItMatters: "", fix: "",
  })
  return { profile: first.data.profile, answers, cost }
}
