"use client"

import { useState } from "react"
import type { ReactNode } from "react"
import { CheckResult, CrawlReport, CheckStatus } from "@/lib/crawl-data"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { supercodeUrl } from "@/lib/utm"
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Globe,
  FileText,
  Tag,
  Lock,
  ChevronDown,
  ChevronRight,
  Shield,
  Zap,
  Layers,
  Search,
  ExternalLink,
  Loader2,
  ArrowRight,
} from "lucide-react"

/* ── Helpers ─────────────────────────────────────── */

function statusIcon(status: CheckStatus) {
  const cls = "h-[18px] w-[18px] shrink-0"
  switch (status) {
    case "pass":    return <CheckCircle2 className={cls} style={{ color: "#3a7c52" }} />
    case "fail":    return <XCircle      className={cls} style={{ color: "#b53333" }} />
    case "warning": return <AlertTriangle className={cls} style={{ color: "#8a6a1a" }} />
    case "info":    return <Info         className={cls} style={{ color: "#5A606B" }} />
    case "skipped": return <Info         className={cls} style={{ color: "#8A8F98" }} />
  }
}

function liveBadge() {
  return (
    <span
      className="inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider"
      style={{ backgroundColor: "rgba(58,124,82,0.10)", color: "#3a7c52" }}
    >
      Live
    </span>
  )
}

function statusPill(status: CheckStatus) {
  const map: Record<CheckStatus, { bg: string; text: string; label: string }> = {
    pass:    { bg: "rgba(58,124,82,0.10)",  text: "#3a7c52", label: "Pass"    },
    fail:    { bg: "rgba(181,51,51,0.10)",  text: "#b53333", label: "Fail"    },
    warning: { bg: "rgba(138,106,26,0.10)", text: "#8a6a1a", label: "Warning" },
    info:    { bg: "#F2F3F5",   text: "#5A606B", label: "Info"    },
    skipped: { bg: "#F2F3F5",   text: "#8A8F98", label: "Not checked" },
  }
  const s = map[status]
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
      style={{ backgroundColor: s.bg, color: s.text }}
    >
      {s.label}
    </span>
  )
}

function categoryIcon(category: string) {
  const cls = "h-4 w-4 shrink-0"
  switch (category) {
    case "Discovery":   return <Globe   className={cls} />
    case "Content":     return <FileText className={cls} />
    case "Metadata":    return <Tag     className={cls} />
    case "Access":      return <Lock    className={cls} />
    case "SEO":         return <Search  className={cls} />
    case "Authority":   return <Shield  className={cls} />
    case "Performance": return <Zap     className={cls} />
    case "Structure":   return <Layers  className={cls} />
    default:            return <Info    className={cls} />
  }
}

function gradeStyle(grade: string): { color: string } {
  const colors: Record<string, string> = {
    A: "#3a7c52", B: "#1A2CF0", C: "#8a6a1a", D: "#a8612f", F: "#b53333",
  }
  return { color: colors[grade] ?? "#0A0A0A" }
}

function scoreRingColor(score: number) {
  if (score >= 90) return "#3a7c52"
  if (score >= 75) return "#1A2CF0"
  if (score >= 60) return "#8a6a1a"
  if (score >= 40) return "#a8612f"
  return "#b53333"
}

/* ── CheckRow ────────────────────────────────────── */

function CheckRow({ check }: { check: CheckResult }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="rounded-[8px] overflow-hidden"
      style={{ border: "1px solid #ECEEF1" }}
    >
      <button
        className="w-full flex items-start gap-3 p-4 text-left transition-colors"
        style={{ backgroundColor: open ? "#FFFFFF" : "transparent" }}
        onMouseEnter={(e) => { if (!open) e.currentTarget.style.backgroundColor = "#F7F5EF" }}
        onMouseLeave={(e) => { if (!open) e.currentTarget.style.backgroundColor = "transparent" }}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="mt-0.5">{statusIcon(check.status)}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center flex-wrap gap-2 mb-0.5">
            <span className="text-sm font-medium" style={{ color: "#0A0A0A" }}>{check.name}</span>
            {check.isReal && liveBadge()}
            <span className="flex items-center gap-1 text-xs" style={{ color: "#6B7079" }}>
              {categoryIcon(check.category)}
              {check.category}
            </span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "#5A606B", lineHeight: 1.5 }}>
            {check.description}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0 mt-0.5">
          {statusPill(check.status)}
          {open
            ? <ChevronDown  className="h-4 w-4" style={{ color: "#6B7079" }} />
            : <ChevronRight className="h-4 w-4" style={{ color: "#6B7079" }} />
          }
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 pt-3" style={{ borderTop: "1px solid #ECEEF1", backgroundColor: "#FFFFFF" }}>
          <p className="text-sm" style={{ color: "#3A3F47", lineHeight: 1.6 }}>
            <span className="font-medium" style={{ color: "#0A0A0A" }}>Finding: </span>
            {check.detail}
          </p>
          {check.recommendation && (
            <div className="mt-2.5 flex gap-2 items-start rounded-[6px] p-3"
              style={{ backgroundColor: "#F2F5FD", border: "1px solid #EAF0FD" }}>
              <Info className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#1A2CF0" }} />
              <p className="text-sm" style={{ color: "#3A3F47", lineHeight: 1.6 }}>
                <span className="font-medium" style={{ color: "#1A2CF0" }}>Recommendation: </span>
                {check.recommendation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* ── Shared card style ───────────────────────────── */

const cardStyle = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #ECEEF1",
  boxShadow: "rgba(10,10,10,0.05) 0px 4px 24px",
}

/* ── ScoreCard ───────────────────────────────────── */

export function ScoreCard({ report }: { report: CrawlReport }) {
  const passCnt = report.checks.filter((c) => c.status === "pass").length
  const failCnt = report.checks.filter((c) => c.status === "fail").length
  const warnCnt = report.checks.filter((c) => c.status === "warning").length
  const circumference = 2 * Math.PI * 38
  const strokeDash = (report.score / 100) * circumference

  return (
    <div className="rounded-[12px] overflow-hidden" style={cardStyle}>
      {/* Navy header band */}
      <div className="px-6 pt-6 pb-5" style={{ backgroundColor: "#0A0A0A" }}>
        <p
          className="text-xs font-medium uppercase tracking-[0.5px] mb-1"
          style={{ color: "#1A2CF0" }}
        >
          Results for
        </p>
        <h2
          className="break-all leading-snug"
          style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 500, fontSize: "1.15rem", color: "#FFFFFF" }}
        >
          {report.url}
        </h2>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-5">
          {/* Score ring */}
          <div className="relative flex items-center justify-center shrink-0">
            <svg width="92" height="92" className="-rotate-90">
              <circle cx="46" cy="46" r="38" fill="none" stroke="#ECEEF1" strokeWidth="7" />
              <circle
                cx="46" cy="46" r="38" fill="none"
                stroke={scoreRingColor(report.score)}
                strokeWidth="7"
                strokeDasharray={`${strokeDash} ${circumference}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center leading-none">
              <span
                className="text-2xl leading-none"
                style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 500, ...gradeStyle(report.grade) }}
              >
                {report.grade}
              </span>
              <span className="text-xs mt-0.5" style={{ color: "#6B7079" }}>
                {report.score}/100
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed" style={{ color: "#5A606B", lineHeight: 1.6 }}>
            {report.summary}
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mt-5">
          {[
            { label: "Passed", value: passCnt, color: "#3a7c52", Icon: CheckCircle2 },
            { label: "Failed", value: failCnt, color: "#b53333", Icon: XCircle },
            { label: "Warnings", value: warnCnt, color: "#8a6a1a", Icon: AlertTriangle },
          ].map(({ label, value, color, Icon }) => (
            <div
              key={label}
              className="rounded-[8px] px-3 py-2.5"
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #ECEEF1" }}
            >
              <span className="flex items-center gap-1.5 text-xs" style={{ color }}>
                <Icon className="h-3.5 w-3.5" />
                {label}
              </span>
              <span
                className="block mt-0.5"
                style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "1.25rem", color: "#0A0A0A" }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <div className="flex justify-between text-xs mb-2" style={{ color: "#6B7079" }}>
            <span>AI Crawlability Score</span>
            <span style={{ color: "#0A0A0A", fontWeight: 500 }}>{report.score}%</span>
          </div>
          <Progress value={report.score} className="h-1.5" />
          <p className="text-xs mt-3" style={{ color: "#8A8F98" }}>
            Scanned {new Date(report.scannedAt).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── CategoryBreakdown ───────────────────────────── */

export function CategoryBreakdown({ report }: { report: CrawlReport }) {
  const categories = Array.from(new Set(report.checks.map((c) => c.category)))
  return (
    <div className="rounded-[12px] p-5" style={cardStyle}>
      <p
        className="text-xs font-medium uppercase tracking-[0.5px] mb-4"
        style={{ color: "#1A2CF0" }}
      >
        By category
      </p>
      <div className="space-y-3.5">
        {categories.map((cat) => {
          const catChecks = report.checks.filter((c) => c.category === cat)
          const catPass = catChecks.filter((c) => c.status === "pass").length
          const pct = Math.round((catPass / catChecks.length) * 100)
          return (
            <a
              key={cat}
              href={`#cat-${cat.toLowerCase()}`}
              className="block hover-blue"
              style={{ color: "#0A0A0A", textDecoration: "none" }}
            >
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="flex items-center gap-2">
                  {categoryIcon(cat)}
                  {cat}
                </span>
                <span className="text-xs" style={{ color: "#6B7079" }}>
                  {catPass}/{catChecks.length}
                </span>
              </div>
              <Progress value={pct} className="h-1" />
            </a>
          )
        })}
      </div>
    </div>
  )
}

/* ── CheckSections ───────────────────────────────── */

function CheckGroup({ id, title, icon, meta, checks }: {
  id?: string
  title: string
  icon?: ReactNode
  meta: string
  checks: CheckResult[]
}) {
  return (
    <div id={id} className="rounded-[12px] overflow-hidden scroll-mt-24" style={cardStyle}>
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2" style={{ color: "#0A0A0A" }}>
          {icon}
          <span style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 500, fontSize: "1rem" }}>{title}</span>
        </div>
        <span className="text-xs" style={{ color: "#6B7079" }}>{meta}</span>
      </div>
      <Separator />
      <div className="p-5 space-y-3">
        {checks.map((check) => <CheckRow key={check.id} check={check} />)}
      </div>
    </div>
  )
}

export function CheckSections({ report, previewCount }: { report: CrawlReport; previewCount?: number }) {
  if (previewCount !== undefined) {
    const shown = report.checks.slice(0, previewCount)
    return (
      <CheckGroup
        title={`Preview - ${previewCount} of ${report.checks.length} checks`}
        meta={`${shown.filter((c) => c.status === "pass").length} passed`}
        checks={shown}
      />
    )
  }
  const categories = Array.from(new Set(report.checks.map((c) => c.category)))
  return (
    <div className="space-y-5">
      {categories.map((cat) => {
        const catChecks = report.checks.filter((c) => c.category === cat)
        return (
          <CheckGroup
            key={cat}
            id={`cat-${cat.toLowerCase()}`}
            title={cat}
            icon={categoryIcon(cat)}
            meta={`${catChecks.filter((c) => c.status === "pass").length}/${catChecks.length} passed`}
            checks={catChecks}
          />
        )
      })}
    </div>
  )
}

/* ── SitePreview ─────────────────────────────────── */

// mshots serves a small placeholder image while the screenshot is generated,
// so retry a few times until the real capture comes back.
const MSHOTS_PLACEHOLDER_MAX_WIDTH = 500
const MSHOTS_MAX_ATTEMPTS = 4

export function SitePreview({ url }: { url: string }) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<"loading" | "ready" | "error">("loading")
  const hostname = (() => { try { return new URL(url).hostname } catch { return url } })()
  const src = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=960&r=${attempt}`

  function handleLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    if (e.currentTarget.naturalWidth > MSHOTS_PLACEHOLDER_MAX_WIDTH) { setState("ready"); return }
    if (attempt + 1 >= MSHOTS_MAX_ATTEMPTS) { setState("error"); return }
    setTimeout(() => setAttempt((a) => a + 1), 3000)
  }

  return (
    <div className="rounded-[12px] overflow-hidden" style={cardStyle}>
      {/* Browser chrome */}
      <div
        className="flex items-center gap-3 px-4 py-2.5"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <div className="flex gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#1A2CF0" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#1A2CF0" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#5A606B" }} />
        </div>
        <div
          className="flex-1 min-w-0 truncate rounded-md px-3 py-1 text-xs"
          style={{ backgroundColor: "#1F2329", color: "#8A8F98" }}
        >
          {hostname}
        </div>
        <a
          href={url}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="shrink-0 hover-gold"
          style={{ color: "#8A8F98" }}
          aria-label={`Open ${hostname} in a new tab`}
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="relative aspect-[4/3]" style={{ backgroundColor: "#ECEEF1" }}>
        {state !== "error" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={attempt}
            src={src}
            alt={`Screenshot of ${hostname}`}
            onLoad={handleLoad}
            onError={() => setState("error")}
            className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300"
            style={{ opacity: state === "ready" ? 1 : 0 }}
          />
        )}
        {state === "loading" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" style={{ color: "#1A2CF0" }} />
            <span className="text-xs" style={{ color: "#6B7079" }}>Capturing preview…</span>
          </div>
        )}
        {state === "error" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-6 text-center">
            <Globe className="h-6 w-6" style={{ color: "#6B7079" }} />
            <span className="text-sm" style={{ color: "#5A606B" }}>Preview unavailable for {hostname}</span>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── WhyItMatters ────────────────────────────────── */

function WhyItMatters() {
  return (
    <div className="rounded-[12px] px-6 py-7" style={{ backgroundColor: "#0A0A0A" }}>
      <p className="text-xs font-medium uppercase tracking-[0.5px] mb-2" style={{ color: "#1A2CF0" }}>
        Why it matters
      </p>
      <h3
        className="mb-3"
        style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 500, fontSize: "1.1rem", color: "#FFFFFF", lineHeight: 1.3 }}
      >
        What is AI Crawlability?
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "#8A8F98", lineHeight: 1.6 }}>
        AI crawlability measures how well a website can be discovered, indexed, and understood
        by AI systems like ChatGPT, Claude, Perplexity, and AI-powered browsers. As AI becomes
        a primary way people find information, ensuring your site is AI-friendly is critical
        for visibility and reach.
      </p>
    </div>
  )
}

/* ── SupercodeCTA ─────────────────────────────────── */

const SUPERCODE_URL = supercodeUrl("/", "report_cta", "report")

function SupercodeCTA({ report }: { report: CrawlReport }) {
  const issues = report.checks.filter((c) => c.status === "fail" || c.status === "warning").length
  const headline =
    report.score >= 80
      ? "Ready to turn AI visibility into pipeline?"
      : report.score >= 50
        ? "Close the gaps holding your site back"
        : "Your site needs an AI-ready rebuild"
  const body =
    issues > 0
      ? `This scan found ${issues} ${issues === 1 ? "issue" : "issues"} affecting how AI systems read your site. Supercode designs and builds enterprise websites that are fast, structured, and citable by ChatGPT, Claude, Perplexity, and Google AI Overviews.`
      : "Supercode designs and builds enterprise websites that are fast, structured, and citable by ChatGPT, Claude, Perplexity, and Google AI Overviews."

  return (
    <div className="rounded-[12px] px-6 py-7" style={{ ...cardStyle, borderLeft: "3px solid #1A2CF0" }}>
      <p className="text-xs font-medium uppercase tracking-[0.5px] mb-2" style={{ color: "#1A2CF0" }}>
        Need help fixing this?
      </p>
      <h3
        className="mb-3"
        style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 500, fontSize: "1.25rem", color: "#0A0A0A", lineHeight: 1.3 }}
      >
        {headline}
      </h3>
      <p className="text-sm leading-relaxed mb-5" style={{ color: "#5A606B", lineHeight: 1.6 }}>
        {body} Get a website revamp or a detailed walkthrough of this report from our team.
      </p>
      <div className="flex flex-wrap gap-3">
        <a
          href={SUPERCODE_URL}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[8px] px-4 py-2.5 text-sm font-medium"
          style={{ backgroundColor: "#0A0A0A", color: "#FFFFFF" }}
        >
          Talk to Supercode
          <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href="mailto:contact@supercode.in?subject=AI%20crawlability%20report%20for%20my%20website"
          className="inline-flex items-center gap-2 rounded-[8px] px-4 py-2.5 text-sm font-medium"
          style={{ border: "1px solid #ECEEF1", color: "#0A0A0A" }}
        >
          contact@supercode.in
        </a>
      </div>
    </div>
  )
}

/* ── ReportLayout: sticky report left, preview + details right ── */

export function ReportLayout({ report, asideFooter }: { report: CrawlReport; asideFooter?: ReactNode }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-6 items-start">
      <aside className="space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
        <ScoreCard report={report} />
        <CategoryBreakdown report={report} />
        {asideFooter}
      </aside>
      <div className="space-y-5 min-w-0">
        <SitePreview key={report.url} url={report.url} />
        <CheckSections report={report} />
        <SupercodeCTA report={report} />
        <WhyItMatters />
      </div>
    </div>
  )
}
