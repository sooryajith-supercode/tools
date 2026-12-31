"use client"

import { useEffect, useRef, useState } from "react"

const SLIDES = [
  {
    title: ["People browse pages.", "AI extracts answers."],
    body: "A visitor clicks around and takes in the full story. AI pulls out one small piece to answer someone’s question. If that piece isn’t clear and complete on its own, AI will find its answer somewhere else.",
  },
  {
    title: ["People see the design.", "AI reads the code."],
    body: "A visitor takes in layout, images and menus. AI sees the raw HTML, headings and structured data underneath. If key facts only live in images, scripts or behind clicks, AI simply can’t use them.",
  },
  {
    title: ["People trust brands.", "AI trusts signals."],
    body: "A visitor may already know your name. AI looks for proof: consistent facts, clear authorship, schema markup and mentions across the web. When those signals are weak, AI cites someone else instead.",
  },
]

const SLIDE_MS = 7000

/**
 * Auto-playing accordion (in the style of Webflow's AEO page): every title is listed,
 * the active item has a progress line filling along its top and its text expanded.
 * When the line fills, it collapses and the next item opens. Click a title to jump to it.
 */
export function ExtractSlider() {
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0) // 0..1 within the active item
  const [paused, setPaused] = useState(false)
  const elapsed = useRef(0)

  function goTo(i: number) {
    elapsed.current = 0
    setProgress(0)
    setActive(i)
  }

  // Advance the active item's progress; open the next item when it fills up
  useEffect(() => {
    if (paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      elapsed.current += now - last
      last = now
      if (elapsed.current >= SLIDE_MS) {
        elapsed.current = 0
        setProgress(0)
        setActive((a) => (a + 1) % SLIDES.length)
      } else {
        setProgress(elapsed.current / SLIDE_MS)
      }
    }, 50)
    return () => clearInterval(id)
  }, [paused])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex flex-col"
    >
      {SLIDES.map((slide, i) => {
        const isActive = i === active
        const panelId = `extract-panel-${i}`
        return (
          <div key={i} className="relative py-6">
            {/* Track + progress line for the active item */}
            <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden" style={{ backgroundColor: "#ECEEF1" }} aria-hidden="true">
              <div
                className="h-full"
                style={{ backgroundColor: "#0A0A0A", width: isActive ? `${progress * 100}%` : "0%" }}
              />
            </div>

            <h3 className="m-0">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-expanded={isActive}
                aria-controls={panelId}
                className="heading-4 w-full text-left cursor-pointer transition-colors duration-300 hover:text-[#0A0A0A]!"
                style={{ color: isActive ? "#0A0A0A" : "#A3A7AE" }}
              >
                {slide.title[0]}
                <br /> {slide.title[1]}
              </button>
            </h3>

            {/* Body: animating grid-rows 0fr → 1fr gives a smooth open/close */}
            <div
              id={panelId}
              role="region"
              className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
              style={{ gridTemplateRows: isActive ? "1fr" : "0fr", opacity: isActive ? 1 : 0 }}
            >
              <div className="overflow-hidden">
                <p className="text-3 pt-4" style={{ color: "#5A606B", lineHeight: "24px", fontWeight: 400 }}>{slide.body}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
