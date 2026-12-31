import { NextResponse } from "next/server"
import { REVAMP_OPTIONS } from "@/lib/v3/config"
import { jsonError, readJson, UUID } from "@/lib/v3/http"
import { getStores, type LeadFields } from "@/lib/v3/store"

/**
 * POST /api/v3/lead { id, leadId, revampTiming?, sectionsViewed? }
 * Adds the optional follow-up answer and the sections a visitor viewed to their lead record.
 * The lead must belong to the report, so ids can't be used to edit someone else's record.
 */
const SECTIONS = new Set(["summary", "interview", "technical", "cta", "score", "mentions"])

export async function POST(req: Request) {
  const body = await readJson(req)
  const id = typeof body.id === "string" ? body.id : ""
  const leadId = typeof body.leadId === "string" ? body.leadId : ""
  if (!UUID.test(id) || !UUID.test(leadId)) return jsonError("Not found", 404)

  const fields: LeadFields = {}
  if (typeof body.revampTiming === "string") {
    if (!REVAMP_OPTIONS.some((o) => o.value === body.revampTiming)) return jsonError("Invalid option", 400)
    fields.revamp_timing = body.revampTiming
  }
  if (Array.isArray(body.sectionsViewed)) {
    fields.sections_viewed = [...new Set(body.sectionsViewed.filter((s): s is string => typeof s === "string" && SECTIONS.has(s)))]
  }
  if (Object.keys(fields).length === 0) return jsonError("Nothing to update", 400)

  const ok = await getStores().leads.update(leadId, id, fields)
  return NextResponse.json({ ok }, { headers: { "Cache-Control": "no-store" } })
}
