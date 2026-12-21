"use client"

import { triggerResumeDownload } from "@/utils/resume"
import AboutIcon from "@/components/icons/aboutIcon"
import CloseIcon from "@/components/icons/closeIcon"
import ContactIcon from "@/components/icons/contactIcon"
import FileTextIcon from "@/components/icons/fileTextIcon"
import HomeIcon from "@/components/icons/homeIcon"
import MenuIcon from "@/components/icons/menuIcon"
import ProjectsIcon from "@/components/icons/projectsIcon"
import SearchIcon from "@/components/icons/searchIcon"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React, { useState } from "react"
import NavItemWrapper from "./navItemWrapper"
import SearchModal from "./searchModal"

const DOCK_SHADOW =
  "rgba(114,98,218,0.118) 0px 0.636953px 1.4013px -0.9375px, rgba(114,98,218,0.11) 0px 1.9316px 4.24953px -1.875px, rgba(114,98,218,0.094) 0px 5.10612px 11.2335px -2.8125px, rgba(114,98,218,0.04) 0px 16px 35.2px -3.75px"

const TILE_SHADOW =
  "rgba(114,98,218,0.16) 0px 2px 6px -1px, rgba(114,98,218,0.12) 0px 8px 20px -4px"

function Navbar() {
  const pathname = usePathname()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const isHome = pathname === "/"
  const isProjects = pathname.startsWith("/projects")
  const isAbout = pathname === "/about"

  function handleMobileNavClick() {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* Desktop & Tablet Floating Bottom Dock */}
      <nav
        aria-label="Primary navigation"
        style={{ boxShadow: DOCK_SHADOW }}
        className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-white border-borderLight border-2 rounded-3xl px-4"
      >
        <div className="flex items-center gap-4">
          <NavItemWrapper link="/#home" toolTip="Home" isActive={isHome}>
            <HomeIcon className="h-[28px] w-[28px] text-inherit" />
          </NavItemWrapper>

          <NavItemWrapper
            link="/projects"
            toolTip="Projects"
            isActive={isProjects}
          >
            <ProjectsIcon className="h-[28px] w-[28px] text-inherit" />
          </NavItemWrapper>

          <NavItemWrapper link="/about" toolTip="About" isActive={isAbout}>
            <AboutIcon className="h-[28px] w-[28px] text-inherit" />
          </NavItemWrapper>

          <NavItemWrapper link="/#contact" toolTip="Contact">
            <ContactIcon className="h-[28px] w-[28px] text-inherit" />
          </NavItemWrapper>

          <NavItemWrapper
            onClick={() => setIsSearchOpen(true)}
            toolTip="Search"
          >
            <SearchIcon className="h-[28px] w-[28px] text-inherit" />
          </NavItemWrapper>

          <div className="w-[1.5px] h-9 bg-borderSubtle mx-0.5" aria-hidden="true" />

          <NavItemWrapper onClick={triggerResumeDownload} toolTip="Resume">
            <FileTextIcon className="h-[28px] w-[28px] text-inherit" />
          </NavItemWrapper>
        </div>
      </nav>

      {/* Mobile Top-Right Trigger Button */}
      <button
        type="button"
        onClick={() => setIsMobileMenuOpen(true)}
        aria-label="Open menu"
        style={{ boxShadow: TILE_SHADOW }}
        className="md:hidden fixed top-5 right-5 z-40 w-12 h-12 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center text-linkLight hover:text-linkDark cursor-pointer"
      >
        <MenuIcon className="w-6 h-6" />
      </button>

      {/* Mobile Full-Screen Overlay Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-white flex flex-col items-end p-5 font-poppins">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
            style={{ boxShadow: TILE_SHADOW }}
            className="w-12 h-12 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center text-gray hover:text-primaryText cursor-pointer"
          >
            <CloseIcon className="w-6 h-6" />
          </button>

          <div className="mt-8 flex flex-col items-end gap-4">
            <Link
              href="/#home"
              onClick={handleMobileNavClick}
              className="flex items-center gap-4 group"
            >
              <span
                className={`text-base font-semibold ${
                  isHome ? "text-primaryText" : "text-gray"
                }`}
              >
                Home
              </span>
              <span
                style={{ boxShadow: TILE_SHADOW }}
                className={`w-14 h-14 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center ${
                  isHome ? "text-linkDark" : "text-linkLight"
                }`}
              >
                <HomeIcon className="w-6 h-6" />
              </span>
            </Link>

            <Link
              href="/projects"
              onClick={handleMobileNavClick}
              className="flex items-center gap-4 group"
            >
              <span
                className={`text-base font-semibold ${
                  isProjects ? "text-primaryText" : "text-gray"
                }`}
              >
                Projects
              </span>
              <span
                style={{ boxShadow: TILE_SHADOW }}
                className={`w-14 h-14 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center ${
                  isProjects ? "text-linkDark" : "text-linkLight"
                }`}
              >
                <ProjectsIcon className="w-6 h-6" />
              </span>
            </Link>

            <Link
              href="/about"
              onClick={handleMobileNavClick}
              className="flex items-center gap-4 group"
            >
              <span
                className={`text-base font-semibold ${
                  isAbout ? "text-primaryText" : "text-gray"
                }`}
              >
                About
              </span>
              <span
                style={{ boxShadow: TILE_SHADOW }}
                className={`w-14 h-14 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center ${
                  isAbout ? "text-linkDark" : "text-linkLight"
                }`}
              >
                <AboutIcon className="w-6 h-6" />
              </span>
            </Link>

            <Link
              href="/#contact"
              onClick={handleMobileNavClick}
              className="flex items-center gap-4 group"
            >
              <span className="text-base font-semibold text-gray">Contact</span>
              <span
                style={{ boxShadow: TILE_SHADOW }}
                className="w-14 h-14 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center text-linkLight"
              >
                <ContactIcon className="w-6 h-6" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false)
                setIsSearchOpen(true)
              }}
              className="flex items-center gap-4 cursor-pointer"
            >
              <span className="text-base font-semibold text-gray">Search</span>
              <span
                style={{ boxShadow: TILE_SHADOW }}
                className="w-14 h-14 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center text-linkLight"
              >
                <SearchIcon className="w-6 h-6" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false)
                triggerResumeDownload()
              }}
              className="flex items-center gap-4 cursor-pointer"
            >
              <span className="text-base font-semibold text-gray">
                Download Resume
              </span>
              <span
                style={{ boxShadow: TILE_SHADOW }}
                className="w-14 h-14 rounded-2xl bg-white border-2 border-borderLight flex items-center justify-center text-linkLight"
              >
                <FileTextIcon className="w-6 h-6" />
              </span>
            </button>
          </div>
        </div>
      )}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  )
}

export default Navbar
