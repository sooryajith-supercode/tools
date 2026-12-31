"use client"

import { useEffect, useRef } from "react"

/**
 * Supercode showreel. The file is large, so nothing downloads until the video scrolls
 * into view; it plays muted on loop while visible and pauses when scrolled away.
 * Reduced-motion visitors just see the poster frame.
 */
export function ReelVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src // start downloading only once it's on screen
          video.play().catch(() => {}) // autoplay can be refused (e.g. low-power mode); poster stays
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label="Supercode showreel: websites and brands built by Supercode"
      className={className}
    />
  )
}
