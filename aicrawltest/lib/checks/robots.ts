/**
 * robots.txt parsing per RFC 9309: groups of user-agent lines, longest matching rule wins,
 * Allow wins a tie, "*" and "$" wildcards supported.
 */

export type BotPurpose = "search" | "user" | "training"

export interface AiBot {
  token: string
  owner: string
  purpose: BotPurpose
  /** What the bot is for, in plain words */
  role: string
}

/**
 * Purposes as stated in each provider's documentation (checked Dec 2026):
 * OpenAI developers.openai.com/api/docs/bots, Anthropic support.claude.com/en/articles/8896518,
 * Perplexity docs.perplexity.ai/guides/bots, Google developers.google.com/search/docs/crawling-indexing,
 * Apple support.apple.com/en-us/119829.
 */
export const AI_BOTS: AiBot[] = [
  { token: "OAI-SearchBot", owner: "OpenAI", purpose: "search", role: "ChatGPT search results" },
  { token: "ChatGPT-User", owner: "OpenAI", purpose: "user", role: "pages ChatGPT opens when a user asks" },
  { token: "Claude-SearchBot", owner: "Anthropic", purpose: "search", role: "Claude search results" },
  { token: "Claude-User", owner: "Anthropic", purpose: "user", role: "pages Claude opens when a user asks" },
  { token: "PerplexityBot", owner: "Perplexity", purpose: "search", role: "Perplexity search results" },
  { token: "Perplexity-User", owner: "Perplexity", purpose: "user", role: "pages Perplexity opens when a user asks" },
  { token: "Googlebot", owner: "Google", purpose: "search", role: "Google Search, including AI Overviews" },
  { token: "Bingbot", owner: "Microsoft", purpose: "search", role: "Bing and Copilot answers" },
  { token: "Applebot", owner: "Apple", purpose: "search", role: "Siri, Spotlight and Safari suggestions" },
  { token: "GPTBot", owner: "OpenAI", purpose: "training", role: "training OpenAI models" },
  { token: "ClaudeBot", owner: "Anthropic", purpose: "training", role: "training Anthropic models" },
  { token: "Google-Extended", owner: "Google", purpose: "training", role: "Gemini model training and grounding" },
  { token: "Applebot-Extended", owner: "Apple", purpose: "training", role: "training Apple models" },
  { token: "Meta-ExternalAgent", owner: "Meta", purpose: "training", role: "training Meta models" },
  { token: "CCBot", owner: "Common Crawl", purpose: "training", role: "the Common Crawl dataset used to train many models" },
]

interface Rule { allow: boolean; pattern: string }
interface Group { agents: string[]; rules: Rule[] }

export function parseRobots(text: string): Group[] {
  const groups: Group[] = []
  let current: Group | null = null
  let lastWasAgent = false
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim()
    const m = line.match(/^([a-z-]+)\s*:\s*(.*)$/i)
    if (!m) continue
    const key = m[1].toLowerCase()
    const value = m[2].trim()
    if (key === "user-agent") {
      if (!current || !lastWasAgent) {
        current = { agents: [], rules: [] }
        groups.push(current)
      }
      current.agents.push(value.toLowerCase())
      lastWasAgent = true
    } else if (key === "allow" || key === "disallow") {
      lastWasAgent = false
      if (!current) continue
      // An empty Disallow means "allow everything" and adds no rule
      if (value === "" ) continue
      current.rules.push({ allow: key === "allow", pattern: value })
    } else {
      lastWasAgent = false
    }
  }
  return groups
}

/** Rules that apply to a bot: every group naming it, else every "*" group */
function rulesFor(groups: Group[], token: string): Rule[] | null {
  const t = token.toLowerCase()
  const named = groups.filter((g) => g.agents.some((a) => a !== "*" && a === t))
  if (named.length) return named.flatMap((g) => g.rules)
  const star = groups.filter((g) => g.agents.includes("*"))
  return star.length ? star.flatMap((g) => g.rules) : null
}

function matches(pattern: string, path: string): boolean {
  const anchored = pattern.endsWith("$")
  const body = (anchored ? pattern.slice(0, -1) : pattern)
    .split("*")
    .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
    .join(".*")
  return new RegExp(`^${body}${anchored ? "$" : ""}`).test(path)
}

export function isAllowed(groups: Group[], token: string, path: string): boolean {
  const rules = rulesFor(groups, token)
  if (!rules) return true
  let best: Rule | null = null
  for (const rule of rules) {
    if (!matches(rule.pattern, path)) continue
    if (!best || rule.pattern.length > best.pattern.length || (rule.pattern.length === best.pattern.length && rule.allow)) {
      best = rule
    }
  }
  return best ? best.allow : true
}

export interface BotAccess {
  bot: AiBot
  /** Blocked from the homepage */
  blockedHome: boolean
  /** Key page paths it's blocked from (homepage excluded) */
  blockedPaths: string[]
}

export function botAccess(robotsTxt: string | null, paths: string[]): BotAccess[] {
  const groups = robotsTxt ? parseRobots(robotsTxt) : []
  return AI_BOTS.map((bot) => ({
    bot,
    blockedHome: !isAllowed(groups, bot.token, "/"),
    blockedPaths: paths.filter((p) => p !== "/" && !isAllowed(groups, bot.token, p)),
  }))
}
