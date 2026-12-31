import { jsonError, UUID, viewResponse } from "@/lib/v3/http"
import { canRunInterview, runInterviewModule } from "@/lib/v3/pipeline"
import { getStores } from "@/lib/v3/store"

/**
 * POST /api/v3/report/:id/interview
 * Runs the company profile and buyer interview if they haven't run yet (or failed and can be
 * retried). Returns the report view either way. Calling it while it runs is harmless.
 */
export const maxDuration = 180

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!UUID.test(id)) return jsonError("Not found", 404)
  const { reports } = getStores()
  let report = await reports.get(id)
  if (!report) return jsonError("Not found", 404)
  if (canRunInterview(report)) report = await runInterviewModule(report, reports)
  return viewResponse(req, report)
}
