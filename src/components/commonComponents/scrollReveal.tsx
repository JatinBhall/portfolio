"use client"

import React, { useEffect, useRef, useState } from "react"

/**
 * Per-element scroll reveal matching Canvas:
 * starts at opacity 0 + perspective(1200px) translateY(40px),
 * triggers once at 50% element visibility (clamped for tall mobile blocks),
 * and settles with an underdamped spring curve and optional stagger delay.
 */
function ScrollReveal({
  children,
  delay = 0,
  threshold = 0.5,
  y = 40,
  className = "",
}: {
  children: React.ReactNode
  delay?: number
  threshold?: number
  y?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true)
      return
    }

    // Clamp threshold for elements taller than 60% of the viewport so they always trigger
    const rect = el.getBoundingClientRect()
    // If element was already scrolled past above on a mid-page refresh, reveal immediately
    if (rect.bottom <= 0) {
      setIsVisible(true)
      return
    }

    const effectiveThreshold =
      rect.height > window.innerHeight * 0.6
        ? Math.min(threshold, 0.2)
        : threshold

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: effectiveThreshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "perspective(1200px) translateY(0px)"
          : `perspective(1200px) translateY(${y}px)`,
        transitionProperty: "opacity, transform",
        transitionDuration: "820ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1.28, 0.36, 1)",
        transitionDelay: `${delay}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  )
}

export default ScrollReveal
