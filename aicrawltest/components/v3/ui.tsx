import type { ReactNode } from "react"

/** Shared colours and small building blocks for report v3 (same palette as the current report) */
export const C = {
  ink: "#0A0A0A",
  body: "#3A3F47",
  muted: "#5A606B",
  faint: "#8A8F98",
  line: "#DDE0E5",
  softLine: "#EEF0F3",
  blue: "#1A2CF0",
  green: "#2E8A4C",
  card: { backgroundColor: "#fff", border: "1px solid #EEF0F3", boxShadow: "0 20px 50px -24px rgba(20,30,60,0.16)" },
}

export const TONE = {
  good: { bg: "#E8F6EC", fg: "#2E7044" },
  warn: { bg: "#FDEFD3", fg: "#7A4F00" },
  bad: { bg: "#FDE8E8", fg: "#A3201A" },
  neutral: { bg: "#EEF1F6", fg: "#3A3F47" },
  muted: { bg: "#F2F3F5", fg: "#5A606B" },
} as const
export type Tone = keyof typeof TONE

/** Status label with an icon and text, so meaning never depends on colour alone */
export function Pill({ tone, icon, children }: { tone: Tone; icon?: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 self-start items-center gap-1 rounded px-2 py-0.5 text-[12px] font-medium" style={{ backgroundColor: TONE[tone].bg, color: TONE[tone].fg }}>
      {icon}
      {children}
    </span>
  )
}

export function SectionHeading({ eyebrow, title, intro, id }: { eyebrow: string; title: ReactNode; intro?: ReactNode; id?: string }) {
  return (
    <div className="mb-6">
      <p className="text-[11px] uppercase tracking-[0.12em] mb-2" style={{ fontFamily: "var(--font-geist-mono), monospace", color: C.body }}>{eyebrow}</p>
      <h3 id={id} className="heading-4" style={{ color: C.ink }}>{title}</h3>
      {intro && <div className="text-[15px] mt-2 max-w-3xl" style={{ color: C.muted, lineHeight: 1.6 }}>{intro}</div>}
    </div>
  )
}

/** A page's path for display; the homepage reads "Homepage" rather than "/" */
const pathOf = (url: string) => { try { const p = new URL(url).pathname; return p === "/" || p === "" ? "Homepage" : p } catch { return url } }
export { pathOf }
