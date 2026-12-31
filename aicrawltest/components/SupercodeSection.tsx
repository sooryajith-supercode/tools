import Image from "next/image"
import { supercodeUrl } from "@/lib/utm"
import { ReelVideo } from "@/components/ReelVideo"
const CLIENT_LOGOS = [
  { src: "/assets/project-unimacts.png", alt: "Unimacts" },
  { src: "/assets/project-hex-20.png", alt: "HEX20" },
  { src: "/assets/project-zetwerk.png", alt: "Zetwerk" },
  { src: "/assets/project-ather.png", alt: "Ather" },
  { src: "/assets/project-chemical.png", alt: "Chemical Engineering, Indian Institute of Science" },
  { src: "/assets/project-aadya.png", alt: "Aadyah Space" },
  { src: "/assets/project-energia.png", alt: "Energia" },
  { src: "/assets/project-superform.png", alt: "Superform" },
  { src: "/assets/project-73.png", alt: "73 Strings" },
  { src: "/assets/project-analitica.png", alt: "Analytica Chemie Inc" },
  { src: "/assets/project-esl.png", alt: "ESL" },
  { src: "/assets/project-liftlab.png", alt: "Liftlab" },
  { src: "/assets/project-lupin.png", alt: "Lupin" },
  { src: "/assets/project-matric.png", alt: "Maxis Clinical Sciences" },
  { src: "/assets/project-niqo.png", alt: "NiQo Robotics" },
  { src: "/assets/project-selco.png", alt: "SELCO" },
  { src: "/assets/project-upl.png", alt: "UPL" },
  { src: "/assets/project-virya.png", alt: "Virya Autonomous Technologies" },
]

const LINK_CARDS = [
  { eyebrow: "Service", title: ["Discover", "what we do"], cta: "Explore our service", href: supercodeUrl("/services", "supercode_section_service_card") },
  { eyebrow: "Our work", title: ["See what", "we create"], cta: "Explore our work", href: supercodeUrl("/work", "supercode_section_work_card") },
  { eyebrow: "Contact", title: ["Let’s start a", "conversation"], cta: "Get in touch with us", href: supercodeUrl("/contact", "supercode_section_contact_card") },
]

// Kept with the component so the marquee works without relying on globals.css
const MARQUEE_CSS = `
@keyframes logo-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.logo-marquee { animation: logo-marquee 75s linear infinite; will-change: transform; }
.logo-marquee:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .logo-marquee { animation: none; } }
`

const MONO = { fontFamily: "var(--font-geist-mono), monospace" }

export function SupercodeSection() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: "#000", color: "#fff" }} aria-labelledby="supercode-title">
      <div className="container relative pt-10 sm:pt-14">
        {/* Wordmark */}
        <Image
          src="/assets/supercode.svg"
          alt="Supercode"
          width={1326}
          height={202}
          unoptimized
          className="relative z-0 block w-full h-auto select-none"
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-10 lg:gap-16 items-center">
        {/* Copy + actions */}
        <div className="relative z-20 max-w-[620px]">
          <h2 id="supercode-title" className="heading-2" style={{ color: "#fff" }}>
            World is changing.
            <br /> We built this for those who change the world
          </h2>
          <p className="text-[15px] leading-[26px] mt-6 max-w-[480px]" style={{ color: "#D4D6DA" }}>
          AI Crawl Test is ideated and developed by SUPERCODE®, a specialized B2B enterprise website design and development agency based in Bangalore, India. We build websites for B2B enterprises, engineered to simplify communication, strengthen brand presence and scale as your company grow.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href={supercodeUrl("/contact", "supercode_section_contact_button")}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex h-11 items-center rounded px-5 text-5 font-medium transition-opacity hover:opacity-85"
              style={{ backgroundColor: "#fff", color: "#0A0A0A", textDecoration: "none" }}
            >
              Contact us
            </a>
            <a
              href={supercodeUrl("/", "supercode_section_visit_button")}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex h-11 items-center rounded px-5 text-5 font-medium transition-colors hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,0.6)", color: "#fff", textDecoration: "none" }}
            >
              Visit supercode.in
            </a>
          </div>
        </div>

        {/* Showreel */}
        <ReelVideo
          src="/assets/supercodeReel.webm"
          poster="/assets/supercodeReel-poster.jpg"
          className="block w-full aspect-video rounded-[10px] object-cover bg-[#111] border border-[#4D4D4D]"
        />
        </div>
      </div>

      {/* Client logo strip: the list is rendered twice so the loop is seamless */}
      <style>{MARQUEE_CSS}</style>
      <div className="relative mt-20 sm:mt-28 overflow-hidden" aria-label="Some of our clients">
        <div className="logo-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center gap-10 sm:gap-16 pr-10 sm:pr-16" aria-hidden={copy === 1}>
              {CLIENT_LOGOS.map((logo) => (
                <li key={logo.src} className="shrink-0">
                  <Image src={logo.src} alt={logo.alt} width={438} height={200} className="h-14 sm:h-[72px] w-auto" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Link cards */}
      <div className="container pt-16 sm:pt-24 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 ">
          {LINK_CARDS.map((card) => {
            const external = card.href.startsWith("http")
            return (
              <div key={card.eyebrow} className="rounded-[6px] p-6 sm:p-7" style={{ backgroundColor: "#fff", color: "#0A0A0A" }}>
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] mb-5" style={{ ...MONO, color: "#3A3F47" }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#0A0A0A" }} />
                  {card.eyebrow}
                </p>
                <h3 className="heading-4 mb-6">
                  {card.title[0]}
                  <br /> {card.title[1]}
                </h3>
                <a
                  href={card.href}
                  {...(external ? { target: "_blank", rel: "nofollow noopener noreferrer" } : {})}
                  className="inline-flex h-10 items-center rounded px-4 text-5 font-medium transition-opacity hover:opacity-85"
                  style={{ backgroundColor: "#0A0A0A", color: "#fff", textDecoration: "none" }}
                >
                  {card.cta}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
