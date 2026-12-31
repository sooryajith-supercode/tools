import { jsonError, UUID, viewResponse } from "@/lib/v3/http"
import { getStores } from "@/lib/v3/store"

/** GET /api/v3/report/:id → { report: ReportView }. Locked content needs "Authorization: Bearer <unlock token>". */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!UUID.test(id)) return jsonError("Not found", 404)
  const report = await getStores().reports.get(id)
  if (!report) return jsonError("Not found", 404)
  return viewResponse(req, report)
}
