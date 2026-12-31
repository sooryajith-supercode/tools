"use client"

import { Briefcase, Building2, Globe2, MapPin, Users } from "lucide-react"
import type { ReactNode } from "react"
import type { ReportView } from "@/lib/v3/types"
import { C } from "@/components/v3/ui"
import { InterviewLoader } from "@/components/v3/InterviewLoader"

/**
 * What we read from the site before asking AI anything: industry, where they're based, the
 * markets they target, what they sell and who buys. The buyer questions are written from this.
 */

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.4px]" style={{ color: C.faint }}>
        {icon}{label}
      </p>
      <p className="mt-1 text-[15px] font-medium break-words" style={{ color: C.ink }}>{children}</p>
    </div>
  )
}

const list = (items: string[], max: number) => (items.length > max ? `${items.slice(0, max).join(", ")} +${items.length - max} more` : items.join(", "))

export function BusinessProfile({ view }: { view: ReportView }) {
  const p = view.profile
  const reading = !p && (view.modules.interview === "pending" || view.modules.interview === "running")
  if (!p && !reading) return null

  return (
    <div className="mt-5 rounded-[10px] p-5 sm:p-6" style={C.card}>
      <p className="text-[15px] font-semibold" style={{ color: C.ink }}>Your business, as we read it from your site</p>
      <p className="text-[13px] mt-0.5" style={{ color: C.faint }}>
        We use this to write the questions buyers in your industry and markets would ask AI.
      </p>

      {reading ? (
        <div className="mt-6 mb-2" aria-live="polite">
          <InterviewLoader host={view.domain} />
          <p className="mt-5 text-center text-[14px]" style={{ color: C.body }}>
            Interviewing your site to work out your industry, location and target markets…
          </p>
        </div>
      ) : p && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-4">
          <Fact icon={<Building2 className="h-3.5 w-3.5" aria-hidden="true" />} label="Industry">{p.industry || p.category}</Fact>
          <Fact icon={<MapPin className="h-3.5 w-3.5" aria-hidden="true" />} label="Based in">{p.headquarters || "Not stated on your site"}</Fact>
          <Fact icon={<Globe2 className="h-3.5 w-3.5" aria-hidden="true" />} label="Target markets">{p.regions.length ? list(p.regions, 4) : "Not stated on your site"}</Fact>
          <Fact icon={<Briefcase className="h-3.5 w-3.5" aria-hidden="true" />} label="What you sell">{p.category}</Fact>
          <Fact icon={<Users className="h-3.5 w-3.5" aria-hidden="true" />} label="Who buys">{p.buyerRoles.length ? list(p.buyerRoles, 2) : p.industries.length ? list(p.industries, 3) : "Not stated on your site"}</Fact>
        </div>
      )}
    </div>
  )
}
