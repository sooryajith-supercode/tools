import { jsonError, UUID, viewResponse } from "@/lib/v3/http"
import { canRunMentions, runMentionsModule } from "@/lib/v3/pipeline"
import { getStores } from "@/lib/v3/store"

/**
 * POST /api/v3/report/:id/mentions
 * Runs the mention check once the company profile exists (or retries a failed one).
 * Returns the report view either way. Calling it while it runs is harmless.
 */
export const maxDuration = 300

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!UUID.test(id)) return jsonError("Not found", 404)
  const { reports } = getStores()
  let report = await reports.get(id)
  if (!report) return jsonError("Not found", 404)
  if (canRunMentions(report)) report = await runMentionsModule(report, reports)
  return viewResponse(req, report)
}
