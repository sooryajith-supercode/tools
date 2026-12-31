import type { TechnicalCheck } from "./types"

const OWNER = { marketing: "Marketing", development: "Development", infrastructure: "Infrastructure" } as const
const SEVERITY = { critical: "Critical", important: "Important", optional: "Optional" } as const

/** All open technical issues as Markdown, for "Copy for my developer" */
export function issuesToMarkdown(domain: string, scannedAt: string, checks: TechnicalCheck[]): string {
  const open = checks.filter((c) => c.status === "fail" || c.status === "warn")
  const date = new Date(scannedAt).toISOString().slice(0, 10)
  const lines = [`# AI visibility issues for ${domain}`, "", `Scanned ${date} with AI Crawl Test (aicrawltest.com). ${open.length} open issue${open.length === 1 ? "" : "s"}.`]
  for (const severity of ["critical", "important", "optional"] as const) {
    const group = open.filter((c) => c.severity === severity)
    if (!group.length) continue
    lines.push("", `## ${SEVERITY[severity]}`)
    for (const c of group) {
      lines.push("", `### ${c.plainTitle}`, "", `- **Owner:** ${OWNER[c.owner]}`, `- **Check:** ${c.technicalTitle}`, `- **Found:** ${c.evidence}`)
      if (c.fix) lines.push(`- **Fix:** ${c.fix.replace(/\n+/g, "\n  ")}`)
    }
  }
  return lines.join("\n") + "\n"
}
