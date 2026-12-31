"use client"

import { ArrowRight } from "lucide-react"
import { track } from "@/lib/analytics"
import { gapCount } from "@/lib/v3/summary"
import { supercodeUrl } from "@/lib/utm"
import type { ReportView } from "@/lib/v3/types"
import { C } from "@/components/v3/ui"

/** Closing call to action, worded from this site's real counts */
export function ClosingCta({ view }: { view: ReportView }) {
  const gaps = view.modules.interview === "done" ? gapCount(view.summary.understanding) : 0
  const critical = view.summary.critical?.count ?? 0
  const label = gaps > 0
    ? `Walk me through the ${gaps} question${gaps === 1 ? "" : "s"} my site didn't fully answer`
    : critical > 0
      ? `Walk me through my ${critical} critical issue${critical === 1 ? "" : "s"}`
      : "Walk me through my next steps"
  const href = supercodeUrl("/contact", "report_v3_closing_cta")

  return (
    <div className="rounded-[12px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5" style={{ backgroundColor: C.blue }}>
      <div>
        <p className="text-[22px] font-semibold tracking-tight" style={{ color: "#fff" }}>Get a walkthrough of your site&apos;s biggest gaps</p>
        <p className="text-[15px] mt-1.5" style={{ color: "rgba(255,255,255,0.82)" }}>
          Supercode&apos;s team will go through this report with you and show what to change first.
        </p>
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer"
        onClick={() => track("cta_clicked", { cta: "closing", gaps, critical, report: "v3" })}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded px-5 py-3 text-[15px] font-medium transition-opacity hover:opacity-90"
        style={{ backgroundColor: "#fff", color: C.ink, textDecoration: "none" }}>
        {label}<ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  )
}
