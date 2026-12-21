"use client"

import React, { useEffect, useRef, useState } from "react"

/** Subtle scroll-linked parallax wrapper (used on project detail hero image). */
function ParallaxImage({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [offsetY, setOffsetY] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frameId = 0
    function updateParallax() {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2
      const delta = (viewportCenter - elementCenter) * 0.08
      setOffsetY(Math.max(-28, Math.min(28, delta)))
    }

    function onScroll() {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(updateParallax)
    }

    updateParallax()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className="relative w-full h-full will-change-transform"
        style={{
          transform: `translate3d(0, ${offsetY}px, 0) scale(1.08)`,
          transition: "transform 80ms linear",
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default ParallaxImage
