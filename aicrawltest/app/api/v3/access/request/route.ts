import { NextResponse } from "next/server"
import { approveGrant, siteOrigin } from "@/lib/v3/access"
import { EMAIL_RE, siteDomain } from "@/lib/v3/domain"
import { emailConfigured, emailHtml, sendEmail } from "@/lib/v3/email"
import { jsonError, readJson } from "@/lib/v3/http"
import { allow, count } from "@/lib/v3/rate-limit"
import { getStores } from "@/lib/v3/store"
import { postToSlack, slackConfigured, slackEscape } from "@/lib/v3/slack"
import { ipHash, isPersonalEmail } from "@/lib/v3/tokens"

/**
 * POST /api/v3/access/request { url, email, consent }
 * For people without an address at the site's domain: tells the Supercode team, in Slack
 * (SLACK_ACCESS_WEBHOOK_URL) and/or by email (ACCESS_REQUEST_TO), with an Approve link.
 * Approving emails the requester a link that opens the full report.
 */
export async function POST(req: Request) {
  const body = await readJson(req)
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
  const domain = typeof body.url === "string" ? siteDomain(body.url) : ""
  if (!domain) return jsonError("Please enter a valid website address", 400)
  if (!EMAIL_RE.test(email) || email.length > 254) return jsonError("Please enter a valid email", 400)
  if (body.consent !== true) return jsonError("Please agree to the Privacy Policy to continue", 400)
  // Same person, same site within 10 minutes: already with the team, so don't post again
  const repeatKey = `request:${email}:${domain}`
  if (count(repeatKey, 10 * 60_000) > 0) {
    return NextResponse.json({ ok: true, duplicate: true }, { headers: { "Cache-Control": "no-store" } })
  }
  // Offices share one IP, so this only stops floods
  if (!allow(`request:ip:${ipHash(req)}`, 30, 60 * 60_000)) {
    return jsonError("Too many requests from your network. Please try again later.", 429)
  }

  const team = process.env.ACCESS_REQUEST_TO
  if (!team && !slackConfigured() && process.env.NODE_ENV === "production") {
    console.error("access request: neither SLACK_ACCESS_WEBHOOK_URL nor ACCESS_REQUEST_TO is set")
    return jsonError("Access requests aren't available right now. Please try again later.", 503)
  }

  const approveUrl = `${siteOrigin(req)}/api/v3/access/approve?g=${encodeURIComponent(approveGrant(email, domain))}`
  const personal = isPersonalEmail(email)

  const toSlack = postToSlack({
    text: `Access request: ${email} wants the advanced report for ${domain}`,
    blocks: [
      { type: "section", text: { type: "mrkdwn", text: `*Advanced report access request*\n*${slackEscape(email)}* wants the full report for *${slackEscape(domain)}*${personal ? "\n_Personal email address_" : ""}` } },
      { type: "actions", elements: [{ type: "button", style: "primary", text: { type: "plain_text", text: "Review and approve" }, url: approveUrl }] },
      { type: "context", elements: [{ type: "mrkdwn", text: "Approving emails them a link to the full report. Ignore to decline. The link works for 14 days." }] },
    ],
  })
  const toEmail = team || !slackConfigured()
    ? sendEmail({
        to: team || "team@localhost",
        replyTo: email,
        subject: `Access request: ${email} wants the advanced report for ${domain}`,
        text: `${email} asked to see the full advanced AI visibility report for ${domain}.${personal ? "\n(This is a personal email address.)" : ""}\n\nApprove: ${approveUrl}\n\nIgnore this email to decline. The link works for 14 days.`,
        html: emailHtml({
          heading: `Access request for ${domain}`,
          paragraphs: [
            `${email} asked to see the full advanced AI visibility report for ${domain}.`,
            ...(personal ? ["This is a personal email address."] : []),
            "Approving emails them a link to the full report. Ignore this email to decline. The link works for 14 days.",
          ],
          button: { label: "Review and approve", url: approveUrl },
        }),
      })
    : Promise.resolve(false)
  const [slackOk, emailOk] = await Promise.all([toSlack, toEmail])
  if (!slackOk && !emailOk) return jsonError("We couldn't send your request just now. Please try again in a minute.", 502)
  allow(repeatKey, 1, 10 * 60_000) // only a request that reached the team counts as sent

  await getStores().leads.create({ url: `https://${domain}`, email, personal_email: isPersonalEmail(email), access_status: "requested" })

  return NextResponse.json(
    { ok: true, ...(!emailConfigured() && !slackConfigured() && process.env.NODE_ENV !== "production" ? { devApproveUrl: approveUrl } : {}) },
    { headers: { "Cache-Control": "no-store" } },
  )
}
