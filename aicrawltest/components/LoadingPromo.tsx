import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { supercodeUrl } from "@/lib/utm"

const MONO = { fontFamily: "var(--font-geist-mono), monospace" }

// Shown under the spinner while the audit runs, so the wait doubles as an intro to Supercode.
export function LoadingPromo() {
  return (
    <div
      className="mx-auto mt-10 max-w-[880px] rounded-[10px] p-6 sm:p-10 text-left"
      style={{ backgroundColor: "#000", color: "#fff" }}
    >

      <Image
        src="/assets/supercode.svg"
        alt="Supercode"
        width={1326}
        height={202}
        unoptimized
        className="block h-8 sm:h-10 w-auto select-none"
      />

      <h3 className="heading-4 mt-6" style={{ color: "#fff" }}>
       Schedule a call with us to understand the potential of your website?
      </h3>
      <p className="text-[15px] leading-[26px] mt-3 max-w-[560px]" style={{ color: "#D4D6DA" }}>
        AI Crawl Test is built by SUPERCODE®, a Bangalore-based agency that designs and develops websites for B2B
        enterprises - fast, structured and ready for search engines and AI assistants.
      </p>

      <div className="flex flex-wrap gap-3 mt-8">
        <a
          href={supercodeUrl("/contact", "loading_promo_contact_button")}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded px-5 text-5 font-medium transition-opacity hover:opacity-85"
          style={{ backgroundColor: "#fff", color: "#0A0A0A", textDecoration: "none" }}
        >
          Talk to us <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href={supercodeUrl("/services", "loading_promo_services_button")}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded px-5 text-5 font-medium transition-colors hover:bg-white/10"
          style={{ border: "1px solid rgba(255,255,255,0.6)", color: "#fff", textDecoration: "none" }}
        >
          Explore our services <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}
