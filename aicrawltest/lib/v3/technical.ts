import { CHECKS, REPLACED_IN_V3, type CheckApplicability } from "@/lib/checks/registry"
import { botAccess } from "@/lib/checks/robots"
import type { LegacyCheckRun } from "@/lib/checks/legacy"
import type { CheckResult } from "@/lib/crawl-data"
import type { CrawlResult } from "./crawl"
import type { CrawledPage, TechnicalCheck, TechnicalResult, TechnicalStatus } from "./types"

/**
 * Report v3 technical report: the existing checks with severity and plain copy, plus checks
 * that use the shared crawl (AI bot access split by purpose, key page errors, noindex,
 * JavaScript-only content). Optional checks and info results never count toward the score.
 */

type Raw = { id: string; status: TechnicalStatus; evidence: string; fix: string }

const STATUS_FROM_LEGACY: Record<CheckResult["status"], TechnicalStatus> = {
  pass: "pass", warning: "warn", fail: "fail", info: "info", skipped: "error",
}

const pathOf = (url: string) => { try { return new URL(url).pathname || "/" } catch { return "/" } }
const list = (items: string[], max = 4) => items.slice(0, max).join(", ") + (items.length > max ? ` and ${items.length - max} more` : "")

export function aiAccessChecks(robotsTxt: string | null, pages: CrawledPage[]): Raw[] {
  const paths = [...new Set(pages.filter((p) => p.status > 0).map((p) => pathOf(p.url)))]
  const access = botAccess(robotsTxt, paths)
  const readers = access.filter((a) => a.bot.purpose !== "training")
  const training = access.filter((a) => a.bot.purpose === "training")
  const blockedHome = readers.filter((a) => a.blockedHome)
  const blockedSome = readers.filter((a) => !a.blockedHome && a.blockedPaths.length > 0)

  const rule = (token: string) => `User-agent: ${token}\nAllow: /`
  let main: Raw
  if (!robotsTxt) {
    main = { id: "ai-access", status: "pass", evidence: "No robots.txt found, so no crawler is blocked by it.", fix: "" }
  } else if (blockedHome.length) {
    const tokens = blockedHome.map((a) => a.bot.token)
    main = {
      id: "ai-access", status: "fail",
      evidence: `robots.txt disallows ${list(tokens)} on /. Affected: ${list(blockedHome.map((a) => a.bot.role), 3)}.`,
      fix: `In robots.txt, remove the Disallow: / rule that applies to ${list(tokens)}, or add explicit groups such as:\n\n${tokens.slice(0, 3).map(rule).join("\n\n")}`,
    }
  } else if (blockedSome.length) {
    const paths = [...new Set(blockedSome.flatMap((a) => a.blockedPaths))]
    main = {
      id: "ai-access", status: "warn",
      evidence: `robots.txt blocks ${list(blockedSome.map((a) => a.bot.token))} from key pages: ${list(paths)}.`,
      fix: `Allow these bots on ${list(paths)} unless the pages are meant to be private.`,
    }
  } else {
    main = { id: "ai-access", status: "pass", evidence: `robots.txt allows ${list(readers.map((a) => a.bot.token), 6)} on your key pages.`, fix: "" }
  }

  const blockedTraining = training.filter((a) => a.blockedHome)
  const trainingCheck: Raw = blockedTraining.length
    ? {
        id: "ai-training", status: "info",
        evidence: `robots.txt blocks ${list(blockedTraining.map((a) => a.bot.token), 6)}. This is a policy choice and doesn't affect AI search.`,
        fix: "No change needed if this is deliberate. Remove those rules only if you want your content used to train AI models.",
      }
    : { id: "ai-training", status: "info", evidence: "No AI training bots are blocked.", fix: "" }

  return [main, trainingCheck]
}

export function keyPageChecks(pages: CrawledPage[]): Raw[] {
  const others = pages.filter((p) => p.type !== "home")
  const broken = others.filter((p) => p.status === 0 || p.status >= 400)
  const errors: Raw = others.length === 0
    ? { id: "key-pages-errors", status: "error", evidence: "We couldn't find key pages beyond the homepage to test.", fix: "" }
    : broken.length
      ? {
          id: "key-pages-errors", status: "fail",
          evidence: broken.map((p) => `${pathOf(p.url)} (${p.status ? `HTTP ${p.status}` : "no response"})`).join(", "),
          fix: `Fix or redirect ${list(broken.map((p) => pathOf(p.url)))} so it returns HTTP 200, and update any navigation links that point to it.`,
        }
      : { id: "key-pages-errors", status: "pass", evidence: `${others.length} key pages load: ${list(others.map((p) => pathOf(p.url)))}.`, fix: "" }

  const loaded = pages.filter((p) => p.status >= 200 && p.status < 300)
  const noindexed = loaded.filter((p) => p.noindex)
  const noindex: Raw = loaded.length === 0
    ? { id: "key-pages-noindex", status: "error", evidence: "No pages loaded, so this couldn't be checked.", fix: "" }
    : noindexed.length
      ? {
          id: "key-pages-noindex", status: "fail",
          evidence: `noindex found on ${list(noindexed.map((p) => pathOf(p.url)))} (meta robots or X-Robots-Tag).`,
          fix: `Remove "noindex" from the robots meta tag or X-Robots-Tag header on ${list(noindexed.map((p) => pathOf(p.url)))}.`,
        }
      : { id: "key-pages-noindex", status: "pass", evidence: `None of the ${loaded.length} pages we read is set to noindex.`, fix: "" }
  return [errors, noindex]
}

const SPA_MARKERS = /<div[^>]+id=["'](root|app|__next|__nuxt|___gatsby)["'][^>]*>\s*<\/div>|<app-root|ng-version=|data-reactroot/i

export function jsContentCheck(homeHtml: string, home: CrawledPage | undefined): Raw {
  if (!home || !(home.status >= 200 && home.status < 300)) {
    return { id: "js-content", status: "error", evidence: "Homepage didn't load, so this couldn't be checked.", fix: "" }
  }
  const marker = SPA_MARKERS.test(homeHtml)
  const scripts = (homeHtml.match(/<script\b/gi) ?? []).length
  const evidence = `${home.words} words of text in the HTML before JavaScript runs${marker ? " · single-page-app root element found" : ""} · ${scripts} script tags`
  if (home.words < 60) {
    return {
      id: "js-content", status: "fail", evidence,
      fix: "Render the homepage on the server (server-side rendering or static generation) so its headings and copy are in the HTML response. Do the same for your service and about pages.",
    }
  }
  if (home.words < 150 && marker) {
    return {
      id: "js-content", status: "warn", evidence,
      fix: "Much of the homepage appears to load with JavaScript. Make sure your main headings and description are in the server HTML.",
    }
  }
  return { id: "js-content", status: "pass", evidence, fix: "" }
}

export function applicability(crawl: Pick<CrawlResult, "homeLinks">): CheckApplicability {
  return {
    hasLogin: crawl.homeLinks.some((l) => /\b(log ?in|sign ?in)\b/i.test(l.text) || /\/(login|signin|sign-in|auth)\b|\/\/(app|portal|dashboard)\./i.test(l.href)),
  }
}

function toCheck(raw: Raw): TechnicalCheck | null {
  const meta = CHECKS[raw.id]
  if (!meta) return null
  const isProblem = raw.status === "fail" || raw.status === "warn" || (raw.status === "info" && raw.fix !== "")
  const scored = meta.severity !== "optional" && meta.weight > 0 && (raw.status === "pass" || raw.status === "warn" || raw.status === "fail")
  return {
    id: raw.id,
    status: raw.status,
    severity: meta.severity,
    plainTitle: raw.status === "error" ? `Couldn't check: ${meta.technicalTitle}` : isProblem ? meta.problem : meta.ok,
    technicalTitle: meta.technicalTitle,
    impact: meta.impact,
    evidence: raw.evidence,
    fix: isProblem ? raw.fix : "",
    owner: meta.owner,
    scored,
    weight: meta.weight,
  }
}

export function scoreChecks(checks: TechnicalCheck[]): Pick<TechnicalResult, "score" | "grade"> {
  const scored = checks.filter((c) => c.scored)
  const total = scored.reduce((s, c) => s + c.weight, 0)
  const earned = scored.reduce((s, c) => s + (c.status === "pass" ? c.weight : c.status === "warn" ? c.weight / 2 : 0), 0)
  const score = total > 0 ? Math.round((earned / total) * 100) : 0
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F"
  return { score, grade }
}

const ORDER = { critical: 0, important: 1, optional: 2 } as const
const STATUS_ORDER: Record<TechnicalStatus, number> = { fail: 0, warn: 1, info: 2, error: 3, pass: 4 }

export function buildTechnical(legacy: LegacyCheckRun, crawl: CrawlResult): TechnicalResult {
  const ctx = applicability(crawl)
  const raws: Raw[] = []
  for (const c of legacy.checks) {
    if (REPLACED_IN_V3.has(c.id)) continue
    // When the site refused us, the login-wall check becomes the firewall finding
    const id = c.id === "login-wall" && legacy.access ? "firewall" : c.id
    const meta = CHECKS[id]
    if (!meta || (meta.appliesTo && !meta.appliesTo(ctx))) continue
    raws.push({ id, status: STATUS_FROM_LEGACY[c.status], evidence: c.detail, fix: c.recommendation ?? "" })
  }
  const home = crawl.pages.find((p) => p.type === "home")
  if (!legacy.access) {
    raws.push(...keyPageChecks(crawl.pages), jsContentCheck(crawl.homeHtml, home))
  }
  raws.push(...aiAccessChecks(crawl.robotsTxt, crawl.pages))

  const checks = raws
    .map(toCheck)
    .filter((c): c is TechnicalCheck => c !== null)
    .sort((a, b) => ORDER[a.severity] - ORDER[b.severity] || STATUS_ORDER[a.status] - STATUS_ORDER[b.status])
  return { checks, ...scoreChecks(checks), access: legacy.access }
}
