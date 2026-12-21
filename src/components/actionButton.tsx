"use client"

import Link from "next/link"
import React from "react"
import TopCornerAnimatedLines from "./animatedLines/topCornerAnimatedLines"
import UnderLineIcon from "./icons/underLineIcon"

/** Hand-drawn action CTA with looping corner burst and hover underline reveal. */
function ActionButton({
  children,
  onClick,
  href,
  external = false,
  className = "",
}: {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  external?: boolean
  className?: string
}) {
  const inner = (
    <span className="h-12 inline-flex flex-col justify-center relative cursor-pointer group/actionButton select-none">
      <span className="relative transition-all duration-[400ms] group-hover/actionButton:translate-y-[-3px] translate-y-[4px] pe-2">
        {children}
        <span className="absolute -top-4 -right-4 rotate-[135deg] pointer-events-none">
          <TopCornerAnimatedLines className="w-[25px] h-[34px] text-primaryText" />
        </span>
      </span>
      <span className="h-5 w-full absolute bottom-0 left-0 pointer-events-none">
        <span className="block relative h-full w-0 overflow-hidden transition-all duration-[400ms] group-hover/actionButton:w-full">
          <UnderLineIcon className="w-full min-w-[160px] h-5 text-primaryText" />
        </span>
      </span>
    </span>
  )

  if (href) {
    return (
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={`inline-block ${className}`}
      >
        {inner}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-block text-left ${className}`}
    >
      {inner}
    </button>
  )
}

export default ActionButton
