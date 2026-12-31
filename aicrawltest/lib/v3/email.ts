/**
 * Sends email through Resend (https://resend.com/docs/api-reference/emails/send-email).
 * Env: RESEND_API_KEY, EMAIL_FROM (an address on a domain verified in Resend).
 * Without RESEND_API_KEY in development the email is printed to the server log instead, so the
 * flow can be tested locally.
 */

export interface Email { to: string; subject: string; text: string; html: string; replyTo?: string }

export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY)

export async function sendEmail(email: Email): Promise<boolean> {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    if (process.env.NODE_ENV === "production") {
      console.error("email: RESEND_API_KEY is not set, email not sent:", email.subject)
      return false
    }
    console.info(`\n[email not sent: RESEND_API_KEY not set]\nTo: ${email.to}\nSubject: ${email.subject}\n\n${email.text}\n`)
    return true
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "AI Crawl Test <onboarding@resend.dev>",
        to: [email.to],
        subject: email.subject,
        text: email.text,
        html: email.html,
        ...(email.replyTo ? { reply_to: email.replyTo } : {}),
      }),
    })
    if (!res.ok) {
      console.error("email: Resend refused", res.status, (await res.text()).slice(0, 300))
      return false
    }
    return true
  } catch (e) {
    console.error("email: send failed", e instanceof Error ? e.message : e)
    return false
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/** Plain branded layout: a heading, paragraphs and an optional button */
export function emailHtml({ heading, paragraphs, button }: { heading: string; paragraphs: string[]; button?: { label: string; url: string } }): string {
  return `<!doctype html><html><body style="margin:0;background:#F5F6F8;font-family:Inter,Arial,sans-serif;color:#0A0A0A">
<div style="max-width:520px;margin:0 auto;padding:32px 20px">
<div style="background:#fff;border:1px solid #E6E8EC;border-radius:10px;padding:28px">
<p style="margin:0 0 16px;font-size:13px;color:#1A2CF0;font-weight:600;letter-spacing:.4px;text-transform:uppercase">AI Crawl Test</p>
<h1 style="margin:0 0 16px;font-size:22px;font-weight:600;line-height:1.3">${esc(heading)}</h1>
${paragraphs.map((p) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#3A3F47">${esc(p)}</p>`).join("")}
${button ? `<p style="margin:22px 0 4px"><a href="${esc(button.url)}" style="display:inline-block;background:#1A2CF0;color:#fff;text-decoration:none;padding:12px 18px;border-radius:6px;font-size:15px;font-weight:600">${esc(button.label)}</a></p>` : ""}
</div></div></body></html>`
}
