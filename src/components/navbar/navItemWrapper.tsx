"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import React, { useEffect, useState } from "react"

const HOVER_SHADOW =
  "rgba(114, 98, 218, 0.19) 0px 0.711334px 2.41854px -0.8px, rgba(114, 98, 218, 0.18) 0px 1.93715px 6.58632px -1.6px, rgba(114, 98, 218, 0.165) 0px 4.25329px 14.4612px -2.4px, rgba(114, 98, 218, 0.137) 0px 9.44132px 32.1005px -3.2px, rgba(114, 98, 218, 0.047) 0px 24px 81.6px -4px"

const BASE_SHADOW =
  "rgba(114,98,218,0.184) 0px 0.636953px 2.16564px -1px, rgba(114,98,218,0.176) 0px 1.9316px 6.56746px -2px, rgba(114,98,218,0.145) 0px 5.10612px 17.3608px -3px, rgba(114,98,218,0.047) 0px 16px 54.4px -4px"

function NavItemWrapper({
  children,
  link,
  onClick,
  toolTip,
  isActive = false,
}: {
  children: React.ReactNode
  link?: string
  onClick?: () => void
  toolTip?: string
  isActive?: boolean
}) {
  const pathname = usePathname()
  const [isHovered, setIsHovered] = useState(false)
  const elevated = isHovered || isActive

  useEffect(() => {
    setIsHovered(false)
  }, [pathname])

  const content = (
    <>
      <div
        style={{
          boxShadow: elevated ? HOVER_SHADOW : BASE_SHADOW,
        }}
        className={`rounded-3xl bg-white border-borderLight border-2 transition-all p-4 group-focus-visible:ring-2 group-focus-visible:ring-accentPurple ${
          elevated ? "animate-jitterUp" : "animate-jitterDown"
        }`}
      >
        {children}
      </div>

      {isActive && (
        <span
          className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-3 h-[3px] rounded-full bg-primaryText"
          aria-hidden="true"
        />
      )}

      {isHovered && toolTip && (
        <div
          style={{ boxShadow: BASE_SHADOW }}
          className="absolute -top-11 right-1/2 translate-x-1/2 bg-white rounded-3xl py-1 px-4 whitespace-nowrap pointer-events-none"
        >
          <div className="text-center text-gray text-sm font-semibold leading-[22px] font-poppins">
            {toolTip}
          </div>
        </div>
      )}
    </>
  )

  const sharedClasses = `group relative min-h-[100px] flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:outline-none ${
    elevated ? "text-linkDark" : "text-linkLight hover:text-linkDark"
  }`

  if (link) {
    return (
      <Link
        href={link}
        onClick={() => setIsHovered(false)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={toolTip || "Navigation link"}
        className={sharedClasses}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        setIsHovered(false)
        onClick?.()
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={toolTip || "Navigation action"}
      className={sharedClasses}
    >
      {content}
    </button>
  )
}

export default NavItemWrapper
