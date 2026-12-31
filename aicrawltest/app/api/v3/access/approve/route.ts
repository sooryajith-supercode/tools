import { accessGrant, readApprove, siteOrigin } from "@/lib/v3/access"
import { emailConfigured, emailHtml, sendEmail } from "@/lib/v3/email"
import { getStores } from "@/lib/v3/store"

/**
 * The team's approve link from an access request email.
 * GET shows a confirm page (email scanners open links, so a GET must not approve anything);
 * POST approves: it emails the requester a link that opens the full report for the domain.
 */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

function page(title: string, body: string, status = 200) {
  return new Response(
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title></head>
<body style="margin:0;background:#F5F6F8;font-family:Inter,Arial,sans-serif;color:#0A0A0A"><div style="max-width:520px;margin:60px auto;padding:0 20px">
<div style="background:#fff;border:1px solid #E6E8EC;border-radius:10px;padding:28px"><h1 style="margin:0 0 14px;font-size:22px;font-weight:600">${esc(title)}</h1>${body}</div></div></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  )
}

const p = (s: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#3A3F47">${s}</p>`

export async function GET(req: Request) {
  const g = new URL(req.url).searchParams.get("g")
  const req_ = readApprove(g)
  if (!req_) return page("Link expired", p("This approve link is invalid or has expired."), 400)
  return page(
    "Approve access?",
    p(`<strong>${esc(req_.email)}</strong> asked to see the full advanced report for <strong>${esc(req_.domain)}</strong>.`) +
      p("Approving emails them a link to the full report, valid for 14 days.") +
      `<form method="post"><input type="hidden" name="g" value="${esc(g ?? "")}"><button type="submit" style="background:#1A2CF0;color:#fff;border:0;border-radius:6px;padding:12px 18px;font-size:15px;font-weight:600;cursor:pointer">Approve and send link</button></form>`,
  )
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null)
  const request = readApprove(form?.get("g"))
  if (!request) return page("Link expired", p("This approve link is invalid or has expired."), 400)

  const link = `${siteOrigin(req)}/results?url=${encodeURIComponent(request.domain)}&report=v3&access=${encodeURIComponent(accessGrant(request.email, request.domain, "approved"))}`
  const sent = await sendEmail({
    to: request.email,
    subject: `Your AI visibility report for ${request.domain} is ready`,
    text: `Your request was approved. Open the full advanced AI visibility report for ${request.domain}:\n\n${link}\n\nThe link works for 14 days.`,
    html: emailHtml({
      heading: "Your full report is ready",
      paragraphs: [`Your request was approved. Open the full advanced AI visibility report for ${request.domain}.`, "The link works for 14 days."],
      button: { label: "Open the full report", url: link },
    }),
  })
  if (!sent) return page("Couldn't send", p("The email to the requester couldn't be sent. Please try again in a minute."), 502)

  await getStores().leads.create({ url: `https://${request.domain}`, email: request.email, access_status: "approved" })
  const testing = !emailConfigured() && process.env.NODE_ENV !== "production"
  return page(
    "Approved",
    p(`We've emailed <strong>${esc(request.email)}</strong> a link to the full report for <strong>${esc(request.domain)}</strong>.`) +
      (testing ? p(`Testing mode (no email service yet): <a href="${esc(link)}" style="color:#1A2CF0">open the link the requester gets</a>.`) : ""),
  )
}
