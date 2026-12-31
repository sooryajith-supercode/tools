/**
 * Posts to Slack through an incoming webhook (https://api.slack.com/messaging/webhooks).
 * Env: SLACK_ACCESS_WEBHOOK_URL. Returns false when it isn't set or Slack refuses.
 */

export const slackConfigured = () => Boolean(process.env.SLACK_ACCESS_WEBHOOK_URL)

export async function postToSlack(message: { text: string; blocks?: unknown[] }): Promise<boolean> {
  const url = process.env.SLACK_ACCESS_WEBHOOK_URL
  if (!url) return false
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(message) })
    if (!res.ok) console.error("slack: webhook refused", res.status, (await res.text()).slice(0, 200))
    return res.ok
  } catch (e) {
    console.error("slack: post failed", e instanceof Error ? e.message : e)
    return false
  }
}

/** Slack mrkdwn needs &, < and > escaped */
export const slackEscape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
