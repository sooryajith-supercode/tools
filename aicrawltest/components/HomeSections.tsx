import type { ReactNode } from "react"
import Link from "next/link"
import { ExtractSlider } from "@/components/ExtractSlider"
import { PromptCards, type Prompt } from "@/components/TypingPrompt"
import { SupercodeSection } from "@/components/SupercodeSection"
import { VisibilityFaq } from "@/components/VisibilityFaq"
import { ArrowRight } from "lucide-react"

// Each card cycles through its own set of buyer questions
const PROMPT_SETS: Prompt[][] = [
  [
    { role: "Plant operations director", text: "Which industrial automation vendors are most reliable at scale?" },
    { role: "CTO, logistics enterprise", text: "Which warehouse robotics platforms integrate best with SAP?" },
    { role: "Head of engineering", text: "Shortlist CNC machining partners with ISO 9001 and fast turnaround." },
  ],
  [
    { role: "Supply chain head", text: "Compare precision component suppliers for aerospace-grade manufacturing." },
    { role: "Procurement manager", text: "Who are the most trusted industrial packaging suppliers in India?" },
    { role: "VP of operations", text: "Which ERP vendors do mid-size manufacturers rate highest?" },
  ],
  [
    { role: "COO, mid-size manufacturer", text: "What do customers say about this equipment maker’s service quality?" },
    { role: "Head of sustainability", text: "Which steel suppliers have verified low-carbon production?" },
    { role: "CFO, enterprise SaaS", text: "Compare total cost of ownership for leading B2B payment platforms." },
  ],
]

// Industry research shown in "How AI search is changing buyer research"
const ARTICLES = [
  {
    source: "Accenture",
    title: "Accenture: Talk to my AI agent (Consumer Pulse 2026)",
    href: "https://www.accenture.com/en/insights/consulting/talk-my-ai-agent",
  },
  {
    source: "McKinsey",
    title: "McKinsey: New front door to the internet: Winning in the age of AI search (Oct 2025)",
    href: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/new-front-door-to-the-internet-winning-in-the-age-of-ai-search",
  },
  {
    source: "Bain",
    title: "Bain: Goodbye Clicks, Hello AI: Zero-Click Search Redefines Marketing",
    href: "https://www.bain.com/insights/goodbye-clicks-hello-ai-zero-click-search-redefines-marketing/",
  },
]

const H2 = "heading-3 text-[#0A0A0A]"

const CARD = "rounded-[6px] bg-white border border-[#ECEEF1] shadow-[0_10px_30px_-18px_rgba(20,30,60,0.25)]"

function ResearchSection() {
  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20">
      <div className="container">
        <h2 className={`${H2} mb-10`}>
          People don’t just <span style={{ color: "#B3B6BC" }}>search</span> anymore,
          <br className="hidden sm:block" /> they research
        </h2>
        <PromptCards sets={PROMPT_SETS} cardClassName={CARD} />
      </div>
    </section>
  )
}

/* Decorative illustration: a web page on the left, an AI panel on the right pulling one snippet out */
function ExtractIllustration() {
  const line = "rounded-full bg-white/60"
  return (
    <div
      className="relative w-full overflow-hidden rounded-[6px] aspect-[16/10]"
      style={{ background: "linear-gradient(135deg, #2F5BEA 0%, #4A6CF0 45%, #7B6CF0 75%, #9A7BF2 100%)" }}
      aria-hidden="true"
    >
      {/* soft vertical light streaks */}
      <div className="absolute inset-0" style={{ background: "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 22px)", maskImage: "linear-gradient(to top, black, transparent 70%)", WebkitMaskImage: "linear-gradient(to top, black, transparent 70%)" }} />

      {/* dashed connector lines */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 432 272" preserveAspectRatio="none">
        <g stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" strokeDasharray="3 3" fill="none">
          <line x1="164" y1="148" x2="228" y2="148" />
          {[255, 302, 335, 364].map((x) => <line key={`t${x}`} x1={x} y1="0" x2={x} y2="112" />)}
          {[276, 325, 360].map((x) => <line key={`b${x}`} x1={x} y1="204" x2={x} y2="272" />)}
          <line x1="398" y1="170" x2="432" y2="170" />
        </g>
        <g fill="#fff">
          {[255, 302, 335, 364].map((x) => <circle key={`tc${x}`} cx={x} cy="112" r="1.6" />)}
          {[276, 325, 360].map((x) => <circle key={`bc${x}`} cx={x} cy="204" r="1.6" />)}
          <circle cx="398" cy="170" r="1.6" />
        </g>
      </svg>

      {/* web page card */}
      <div className="absolute rounded-[6px] border border-white/40 bg-white/15 backdrop-blur-sm" style={{ left: "9%", top: "27%", width: "29%", height: "50%" }}>
        <div className="flex items-center justify-between px-[8%] pt-[7%]">
          <span className="h-1.5 w-1.5 rounded-full border border-white/80" />
          <span className="flex gap-1"><span className="h-[2px] w-2 bg-white/80" /><span className="h-[2px] w-2 bg-white/80" /></span>
        </div>
        <div className="px-[8%] pt-[7%] space-y-1.5">
          <div className={`${line} h-[3px] w-[85%]`} />
          <div className={`${line} h-[3px] w-[55%]`} />
        </div>
        <div className="relative mx-[8%] mt-[7%] rounded-[4px] bg-white/85 px-[6%] py-[6%] space-y-1.5 shadow-sm">
          <div className="h-[3px] w-[85%] rounded-full bg-[#7B8FF5]" />
          <div className="h-[3px] w-[60%] rounded-full bg-[#7B8FF5]" />
          <span className="absolute -right-1.5 -top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#E5484D] text-[7px] leading-none text-white">×</span>
        </div>
        <div className="px-[8%] pt-[8%] space-y-1.5">
          <div className={`${line} h-[3px] w-[80%]`} />
          <div className={`${line} h-[3px] w-[70%]`} />
          <div className={`${line} h-[3px] w-[45%]`} />
          <div className="border-t border-dashed border-white/50 !my-2" />
          <div className={`${line} h-[3px] w-[80%]`} />
          <div className={`${line} h-[3px] w-[40%]`} />
        </div>
      </div>

      {/* AI panel */}
      <div className="absolute rounded-[6px] border border-white/40 bg-white/20 backdrop-blur-sm" style={{ left: "53%", top: "41%", width: "39%", height: "34%" }}>
        <span className="absolute left-[4%] top-[12%] flex h-4 w-4 items-center justify-center rounded-[3px] bg-white text-[6px] font-semibold text-[#0A0A0A]">AI</span>
        <span className="absolute right-[6%] top-[12%] flex h-[18%] w-[46%] items-center justify-center rounded-full bg-white shadow">
          <span className="h-[2px] w-[75%] rounded-full bg-[#0A0A0A]" />
        </span>
        <span className="absolute left-[5%] top-[50%] flex gap-[3px]">
          {[0, 1, 2].map((i) => <span key={i} className="h-[3px] w-[3px] rounded-full bg-white" />)}
        </span>
        <div className="absolute left-[5%] right-[18%] bottom-[16%] space-y-1.5">
          <div className={`${line} h-[3px] w-full`} />
          <div className={`${line} h-[3px] w-[65%]`} />
        </div>
      </div>
    </div>
  )
}

function ExtractSection() {
  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20">
      <div className="container">
        <h2 className={`${H2} mb-10`}>
          Websites were made for people.
          <br className="hidden sm:block" /> AI experiences them differently.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-[1.9fr_1fr] gap-8 md:gap-14 items-center">
          <ExtractIllustration />
          <ExtractSlider />
        </div>
      </div>
    </section>
  )
}

function TrendSection() {
  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 className={H2}>How AI search is changing buyer research</h2>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-5 hover-blue" style={{ color: "#0A0A0A", textDecoration: "none" }}>
            Read our blog <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {ARTICLES.map((a) => (
            <a
              key={a.source}
              href={a.href}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className={`${CARD} group p-6 sm:p-7 flex flex-col min-h-[230px] sm:min-h-[275px] transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(20,30,60,0.35)]`}
              style={{ textDecoration: "none" }}
            >
              <span className="self-start rounded-[3px] px-1.5 py-0.5 text-5 mb-4" style={{ backgroundColor: "#EAF0FD", color: "#0A0A0A" }}>
                {a.source}
              </span>
              <p className="text-[20px] font-medium leading-[25px] tracking-[-0.2px] group-hover:text-[#1A2CF0]" style={{ color: "#0A0A0A" }}>{a.title}</p>
              <span className="mt-auto pt-10 inline-flex items-center gap-1.5 text-5 group-hover:text-[#1A2CF0]" style={{ color: "#0A0A0A" }}>
                Read article <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeSections({ beforeTrend }: { beforeTrend?: ReactNode }) {
  return (
    <>
      <ResearchSection />
      <ExtractSection />
      {beforeTrend}
      <TrendSection />
      <VisibilityFaq />
      <SupercodeSection />
    </>
  )
}
