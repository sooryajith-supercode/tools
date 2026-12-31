import { LIMITS } from "@/lib/v3/config"
import { jsonError, readJson, viewResponse } from "@/lib/v3/http"
import { normalizeTarget, profileOutdated, scanSite } from "@/lib/v3/pipeline"
import { UnsafeUrlError } from "@/lib/v3/safe-fetch"
import { getStores } from "@/lib/v3/store"
import { ipHash } from "@/lib/v3/tokens"

/**
 * POST /api/v3/scan { url }
 * Returns the newest report for the domain if it's under 7 days old; otherwise crawls the site
 * and runs the technical checks. The buyer interview runs separately (see ./report/[id]/interview).
 * Response: { report: ReportView, leadId, cached }
 */
export const maxDuration = 60

export async function POST(req: Request) {
  const body = await readJson(req)
  const target = typeof body.url === "string" ? normalizeTarget(body.url) : null
  if (!target) return jsonError("Please enter a valid website address", 400)

  const { reports, leads } = getStores()
  try {
    let report = await reports.findFresh(target.domain)
    if (report && profileOutdated(report)) report = null
    const cached = report !== null

    if (!report) {
      const ip = ipHash(req)
      const [byIp, byDomain] = await Promise.all([
        reports.countRecent({ ipHash: ip }, 3_600_000),
        reports.countRecent({ domain: target.domain }, 3_600_000),
      ])
      if (byIp >= LIMITS.scansPerIpPerHour || byDomain >= LIMITS.scansPerDomainPerHour) {
        return jsonError("You've run a lot of tests in the last hour. Please try again later.", 429)
      }
      report = await scanSite(target.origin, target.domain)
      await reports.insert(report, { ipHash: ip })
    }

    const leadId = await leads.create({ report_id: report.id, url: target.origin })
    return viewResponse(req, report, { leadId, cached })
  } catch (error) {
    if (error instanceof UnsafeUrlError) {
      return jsonError(error.code === "unresolved" ? "We couldn't find that website. Check the address and try again." : "That address can't be tested", 400)
    }
    console.error("v3 scan failed:", error)
    return jsonError("Something went wrong. Please try again.", 500)
  }
}
