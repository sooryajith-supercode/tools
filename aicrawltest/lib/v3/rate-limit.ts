/**
 * Small in-memory rate limiter for the access routes. Per server instance only: good enough to
 * stop casual abuse of the email-sending routes, not a hard guarantee on serverless hosting.
 */
const g = globalThis as unknown as { __v3Hits?: Map<string, number[]> }
const hits: Map<string, number[]> = (g.__v3Hits ??= new Map())

/** Records a hit and returns false when key already had `max` hits within the window */
export function allow(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) { hits.set(key, recent); return false }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k)
  return true
}

/** Hits recorded for key within the window, without recording one */
export function count(key: string, windowMs: number): number {
  const now = Date.now()
  return (hits.get(key) ?? []).filter((t) => now - t < windowMs).length
}
