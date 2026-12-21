"use client"

import React, { useEffect, useRef, useState } from "react"

export type StickyEntrance =
  | "none"
  | "hero-left"
  | "hero-right"
  | "about-note"

export interface FloatingCardProps {
  bgColor: string
  rotation?: number
  hoverTilt?: number
  entrance?: StickyEntrance
  entranceDelay?: number
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}

/**
 * Draggable sticky-note card matching Canvas physics:
 * - Outer slot (`wrapperRef`) stays stationary so IntersectionObserver triggers accurately at 50%
 * - Hero notes enter with spring overshoot synced to the Hero Lottie
 * - Home About notes sweep diagonally from (-70px, +70px, +34deg) to resting rotation (0deg)
 * - Hover scales to 1.1; drag straightens to 0deg and stays where dropped
 */
function FloatingCard({
  bgColor,
  rotation = 0,
  hoverTilt = 5,
  entrance = "none",
  entranceDelay = 0,
  className = "",
  style,
  children,
}: FloatingCardProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const [entered, setEntered] = useState(entrance === "none")
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const dragStartRef = useRef({
    pointerX: 0,
    pointerY: 0,
    originX: 0,
    originY: 0,
  })

  useEffect(() => {
    if (entrance === "none") return

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setEntered(true)
      return
    }

    if (entrance === "hero-left" || entrance === "hero-right") {
      const timer = setTimeout(() => {
        setEntered(true)
      }, entranceDelay)
      return () => clearTimeout(timer)
    }

    // "about-note": observe stationary wrapper slot at 50% viewport entry (once)
    const el = wrapperRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    // If already scrolled above viewport on a mid-page refresh, reveal immediately
    if (rect.bottom <= 0) {
      setEntered(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [entrance, entranceDelay])

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
    dragStartRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return
    const dx = event.clientX - dragStartRef.current.pointerX
    const dy = event.clientY - dragStartRef.current.pointerY
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      setHasMoved(true)
    }
    setOffset({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    })
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setIsDragging(false)
  }

  let preX = 0
  let preY = 0
  let preRotate = rotation
  let preOpacity = 1

  if (!entered) {
    if (entrance === "hero-left") {
      preX = -70
      preY = 70
      preRotate = 50
      preOpacity = 0
    } else if (entrance === "hero-right") {
      preX = 70
      preY = 70
      preRotate = -34
      preOpacity = 0
    } else if (entrance === "about-note") {
      preX = -70
      preY = 70
      preRotate = 34
      preOpacity = 1
    }
  }

  const activeX = entered ? offset.x : preX
  const activeY = entered ? offset.y : preY
  const currentRotation = !entered
    ? preRotate
    : isDragging || hasMoved
    ? 0
    : isHovered
    ? rotation + hoverTilt
    : rotation
  const currentScale = !entered
    ? 1
    : isDragging
    ? 1.06
    : isHovered
    ? 1.1
    : 1

  return (
    <div
      ref={wrapperRef}
      className={`h-[130px] w-[130px] ${
        isDragging ? "z-30" : hasMoved ? "z-20" : "z-10"
      } ${className}`}
      style={style}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`h-full w-full flex flex-col justify-center items-center p-4 text-center select-none touch-none cursor-move ${
          isHovered || isDragging
            ? "sticky-note-shadow-hover"
            : "sticky-note-shadow"
        }`}
        style={{
          backgroundColor: bgColor,
          opacity: preOpacity,
          transform: `perspective(1200px) translate3d(${activeX}px, ${activeY}px, 0) rotate(${currentRotation}deg) scale(${currentScale})`,
          transition: isDragging
            ? "box-shadow 200ms ease"
            : "transform 820ms cubic-bezier(0.22, 1.28, 0.36, 1), opacity 420ms ease, box-shadow 250ms ease",
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default FloatingCard
