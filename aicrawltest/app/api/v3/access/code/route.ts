import { NextResponse } from "next/server"
import { codeChallenge, newCode } from "@/lib/v3/access"
import { EMAIL_RE, emailMatchesSite, siteDomain } from "@/lib/v3/domain"
import { emailConfigured, emailHtml, sendEmail } from "@/lib/v3/email"
import { jsonError, readJson } from "@/lib/v3/http"
import { allow } from "@/lib/v3/rate-limit"
import { ipHash } from "@/lib/v3/tokens"

/**
 * POST /api/v3/access/code { url, email, consent }
 * Emails a 6-digit code to an address at the site's own domain. Returns { challenge }, which the
 * browser sends back with the code to /api/v3/access/verify.
 */
export async function POST(req: Request) {
  const body = await readJson(req)
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
  const domain = typeof body.url === "string" ? siteDomain(body.url) : ""
  if (!domain) return jsonError("Please enter a valid website address", 400)
  if (!EMAIL_RE.test(email) || email.length > 254) return jsonError("Please enter a valid email", 400)
  if (body.consent !== true) return jsonError("Please agree to the Privacy Policy to continue", 400)
  if (!emailMatchesSite(email, domain)) {
    return jsonError(`Please use an email address at ${domain}, or request access instead.`, 400, { code: "domain_mismatch" })
  }
  if (!allow(`code:ip:${ipHash(req)}`, 6, 15 * 60_000) || !allow(`code:email:${email}`, 3, 15 * 60_000)) {
    return jsonError("Too many codes requested. Please wait a few minutes and try again.", 429)
  }

  const code = newCode()
  const sent = await sendEmail({
    to: email,
    subject: `${code} is your AI Crawl Test code`,
    text: `Your code to open the advanced AI visibility report for ${domain} is ${code}.\n\nIt expires in 10 minutes. If you didn't ask for it, you can ignore this email.`,
    html: emailHtml({
      heading: `Your code: ${code}`,
      paragraphs: [
        `Enter this code to open the advanced AI visibility report for ${domain}.`,
        "It expires in 10 minutes. If you didn't ask for it, you can ignore this email.",
      ],
    }),
  })
  if (!sent) return jsonError("We couldn't send the code just now. Please try again in a minute.", 502)

  return NextResponse.json(
    {
      challenge: codeChallenge(email, domain, code),
      // Local testing without an email service: show the code in the popup
      ...(!emailConfigured() && process.env.NODE_ENV !== "production" ? { devCode: code } : {}),
    },
    { headers: { "Cache-Control": "no-store" } },
  )
}
