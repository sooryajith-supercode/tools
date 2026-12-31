import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { LIMITS } from "./config"
import type { StoredReport } from "./types"

/**
 * Server-side storage for v3 reports and leads. Uses Supabase with the service-role key
 * (table reports_v3 has row-level security on and no policies, so the public key can't read it).
 * Without SUPABASE_SERVICE_ROLE_KEY it falls back to process memory, which is fine for local
 * development but not for production (each serverless instance has its own memory).
 */

export interface ReportStore {
  get(id: string): Promise<StoredReport | null>
  /** Newest report for a domain scanned within the cache window */
  findFresh(domain: string): Promise<StoredReport | null>
  insert(report: StoredReport, meta: { ipHash: string }): Promise<void>
  update(report: StoredReport): Promise<void>
  countRecent(by: { ipHash?: string; domain?: string }, sinceMs: number): Promise<number>
  spendSince(since: Date): Promise<number>
}

export interface LeadFields {
  report_id?: string
  url?: string
  email?: string
  personal_email?: boolean
  understanding_label?: string | null
  critical_count?: number | null
  mention_label?: string | null
  revamp_timing?: string
  sections_viewed?: string[]
  /** Advanced report access: verified (code at the site's domain), requested, approved */
  access_status?: "verified" | "requested" | "approved"
}

export interface LeadStore {
  /** Creates a lead row and returns its id, or null if it couldn't be stored */
  create(fields: LeadFields): Promise<string | null>
  update(id: string, reportId: string, fields: LeadFields): Promise<boolean>
}

const totalCost = (r: StoredReport) => r.cost.reduce((s, c) => s + c.costUsd, 0)

// ---------------------------------------------------------------------------------------------
// Supabase
// ---------------------------------------------------------------------------------------------

let admin: SupabaseClient | null = null
function supabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key || process.env.NEXT_PUBLIC_DISABLE_SAVES === "1") return null
  admin ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
  return admin
}

function rowToReport(row: { id: string; report: StoredReport }): StoredReport {
  return { ...row.report, id: row.id }
}

function supabaseReports(db: SupabaseClient): ReportStore {
  const T = "reports_v3"
  return {
    async get(id) {
      const { data, error } = await db.from(T).select("id, report").eq("id", id).maybeSingle()
      if (error) throw new Error(`reports_v3 get: ${error.message}`)
      return data ? rowToReport(data) : null
    },
    async findFresh(domain) {
      const since = new Date(Date.now() - LIMITS.cacheDays * 86_400_000).toISOString()
      const { data, error } = await db.from(T).select("id, report").eq("domain", domain).gte("scanned_at", since)
        .order("scanned_at", { ascending: false }).limit(1).maybeSingle()
      if (error) throw new Error(`reports_v3 findFresh: ${error.message}`)
      return data ? rowToReport(data) : null
    },
    async insert(report, meta) {
      const { error } = await db.from(T).insert({
        id: report.id, domain: report.domain, scanned_at: report.scannedAt, ip_hash: meta.ipHash,
        report, cost_usd: totalCost(report),
      })
      if (error) throw new Error(`reports_v3 insert: ${error.message}`)
    },
    async update(report) {
      const { error } = await db.from(T).update({ report, cost_usd: totalCost(report) }).eq("id", report.id)
      if (error) throw new Error(`reports_v3 update: ${error.message}`)
    },
    async countRecent(by, sinceMs) {
      let q = db.from(T).select("id", { count: "exact", head: true }).gte("created_at", new Date(Date.now() - sinceMs).toISOString())
      if (by.ipHash) q = q.eq("ip_hash", by.ipHash)
      if (by.domain) q = q.eq("domain", by.domain)
      const { count, error } = await q
      if (error) throw new Error(`reports_v3 count: ${error.message}`)
      return count ?? 0
    },
    async spendSince(since) {
      const { data, error } = await db.from(T).select("cost_usd").gte("created_at", since.toISOString())
      if (error) throw new Error(`reports_v3 spend: ${error.message}`)
      return (data ?? []).reduce((s, r: { cost_usd: number | string }) => s + Number(r.cost_usd || 0), 0)
    },
  }
}

function supabaseLeads(db: SupabaseClient): LeadStore {
  return {
    async create(fields) {
      const id = crypto.randomUUID()
      const { error } = await db.from("scanned_urls").insert({ id, ...fields })
      if (error) { console.error("scanned_urls insert failed:", error.message); return null }
      return id
    },
    async update(id, reportId, fields) {
      const { error, count } = await db.from("scanned_urls").update(fields, { count: "exact" }).eq("id", id).eq("report_id", reportId)
      if (error) { console.error("scanned_urls update failed:", error.message); return false }
      return (count ?? 0) > 0
    },
  }
}

// ---------------------------------------------------------------------------------------------
// Memory (development fallback)
// ---------------------------------------------------------------------------------------------

type MemRow = { report: StoredReport; ipHash: string; createdAt: number }
const g = globalThis as unknown as { __v3Reports?: Map<string, MemRow>; __v3Leads?: Map<string, LeadFields> }
const memReports = (g.__v3Reports ??= new Map())
const memLeads = (g.__v3Leads ??= new Map())

const memoryReports: ReportStore = {
  async get(id) { return structuredClone(memReports.get(id)?.report ?? null) },
  async findFresh(domain) {
    const cutoff = Date.now() - LIMITS.cacheDays * 86_400_000
    const rows = [...memReports.values()].filter((r) => r.report.domain === domain && Date.parse(r.report.scannedAt) >= cutoff)
    rows.sort((a, b) => Date.parse(b.report.scannedAt) - Date.parse(a.report.scannedAt))
    return structuredClone(rows[0]?.report ?? null)
  },
  async insert(report, meta) { memReports.set(report.id, { report: structuredClone(report), ipHash: meta.ipHash, createdAt: Date.now() }) },
  async update(report) {
    const row = memReports.get(report.id)
    if (row) row.report = structuredClone(report)
  },
  async countRecent(by, sinceMs) {
    const cutoff = Date.now() - sinceMs
    return [...memReports.values()].filter((r) => r.createdAt >= cutoff && (!by.ipHash || r.ipHash === by.ipHash) && (!by.domain || r.report.domain === by.domain)).length
  },
  async spendSince(since) {
    return [...memReports.values()].filter((r) => r.createdAt >= since.getTime()).reduce((s, r) => s + totalCost(r.report), 0)
  },
}

const memoryLeads: LeadStore = {
  async create(fields) { const id = crypto.randomUUID(); memLeads.set(id, { ...fields }); return id },
  async update(id, reportId, fields) {
    const row = memLeads.get(id)
    if (!row || row.report_id !== reportId) return false
    memLeads.set(id, { ...row, ...fields })
    return true
  },
}

let warned = false
export function getStores(): { reports: ReportStore; leads: LeadStore } {
  const db = supabaseAdmin()
  if (db) return { reports: supabaseReports(db), leads: supabaseLeads(db) }
  if (!warned) {
    console.warn("report v3: SUPABASE_SERVICE_ROLE_KEY not set, storing reports in memory (development only)")
    warned = true
  }
  return { reports: memoryReports, leads: memoryLeads }
}
