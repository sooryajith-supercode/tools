import { NextResponse } from "next/server"
import { toView } from "@/lib/v3/gating"
import { jsonError, readJson, UUID } from "@/lib/v3/http"
import { getStores } from "@/lib/v3/store"
import { readAccess } from "@/lib/v3/access"
import { SKIP_ACCESS, SKIP_ACCESS_GRANT } from "@/lib/v3/domain"
import { isPersonalEmail, unlockToken } from "@/lib/v3/tokens"
import { criticalSummary, mentionSummary, understandingSummary } from "@/lib/v3/summary"
import { readableText } from "@/lib/v3/gating"

/**
 * POST /api/v3/unlock { id, leadId?, access }
 * `access` is a grant from /api/v3/access/verify (emailed code at the site's own domain) or from an
 * approved access request, and must be for this report's domain. Records the lead and returns an
 * unlock token plus the full report.
 */
export async function POST(req: Request) {
  const body = await readJson(req)
  const id = typeof body.id === "string" ? body.id : ""
  if (!UUID.test(id)) return jsonError("Not found", 404)
  const access = SKIP_ACCESS && body.access === SKIP_ACCESS_GRANT
    ? { email: "testing@localhost", domain: "", via: "code" }
    : readAccess(body.access)
  if (!access) return jsonError("Please verify your email to see the full report.", 403, { code: "verify" })

  const { reports, leads } = getStores()
  const report = await reports.get(id)
  if (!report) return jsonError("Not found", 404)
  if (access.domain !== report.domain && !(SKIP_ACCESS && body.access === SKIP_ACCESS_GRANT)) return jsonError("Please verify your email to see the full report.", 403, { code: "verify" })
  const email = access.email

  const understanding = understandingSummary(report.interview, { status: report.modules.interview, readableText: readableText(report) })
  const fields = {
    report_id: report.id,
    url: report.url,
    email,
    personal_email: isPersonalEmail(email),
    understanding_label: understanding.label,
    critical_count: report.technical ? criticalSummary(report.technical.checks).count : null,
    mention_label: mentionSummary(report.mentions ?? [], report.modules.mentions ?? "pending").label,
    access_status: access.via === "approved" ? "approved" as const : "verified" as const,
  }
  const leadId = typeof body.leadId === "string" && UUID.test(body.leadId) ? body.leadId : null
  const updated = leadId ? await leads.update(leadId, report.id, fields) : false
  const finalLeadId = updated ? leadId : await leads.create(fields)

  return NextResponse.json(
    { token: unlockToken(report.id), leadId: finalLeadId, report: toView(report, true) },
    { headers: { "Cache-Control": "no-store" } },
  )
}
