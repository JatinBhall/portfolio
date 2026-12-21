"use client"

import { ProjectData } from "@/components/home/projectsSection/projectCard"
import CloseIcon from "@/components/icons/closeIcon"
import SearchIcon from "@/components/icons/searchIcon"
import projectsData from "@/data/projectsData.json"
import { useRouter } from "next/navigation"
import React, { useEffect, useMemo, useRef, useState } from "react"

interface SearchEntry {
  title: string
  path: string
  keywords?: string
}

const STATIC_ENTRIES: SearchEntry[] = [
  { title: "Home", path: "/#home", keywords: "hero intro start" },
  { title: "Projects", path: "/projects", keywords: "work portfolio case study" },
  { title: "About", path: "/about", keywords: "bio resume skills experience" },
  { title: "Contact", path: "/#contact", keywords: "email message talk" },
]

function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  const allEntries = useMemo<SearchEntry[]>(() => {
    const projectEntries = (projectsData as ProjectData[]).map((project) => ({
      title: `${project.name} (${project.category})`,
      path: `/projects/${project.slug}`,
      keywords: `${project.category} ${project.description}`,
    }))
    return [...projectEntries, ...STATIC_ENTRIES]
  }, [])

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return allEntries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.path.toLowerCase().includes(q) ||
        (entry.keywords && entry.keywords.toLowerCase().includes(q))
    )
  }, [allEntries, query])

  useEffect(() => {
    if (!isOpen) {
      setQuery("")
      setActiveIndex(0)
      return
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 20)
    return () => clearTimeout(timer)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  function navigateTo(path: string) {
    onClose()
    router.push(path)
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filteredEntries.length === 0) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filteredEntries.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((prev) =>
        prev === 0 ? filteredEntries.length - 1 : prev - 1
      )
    } else if (event.key === "Enter") {
      event.preventDefault()
      const target = filteredEntries[activeIndex] ?? filteredEntries[0]
      if (target) navigateTo(target.path)
    }
  }

  const hasQuery = query.trim().length > 0

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/45 flex items-start justify-center pt-[22vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search site"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] bg-white rounded-2xl shadow-2xl overflow-hidden font-poppins"
      >
        <div className="flex items-center gap-3 px-4 py-3.5">
          <SearchIcon className="w-5 h-5 text-linkLight shrink-0" />
          <input
            id="site-search-input"
            name="search"
            aria-label="Search site"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search..."
            className="w-full text-[15px] text-primaryText placeholder:text-linkLight focus:outline-none bg-transparent"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setActiveIndex(0)
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="w-6 h-6 rounded-full bg-borderSubtle text-gray hover:text-primaryText flex items-center justify-center shrink-0 cursor-pointer"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {hasQuery && (
          <div className="border-t border-borderSubtle max-h-[320px] overflow-y-auto">
            {filteredEntries.length > 0 ? (
              filteredEntries.map((entry, idx) => (
                <button
                  key={entry.path}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => navigateTo(entry.path)}
                  className={`w-full text-left px-4 py-3 flex flex-col gap-0.5 transition-colors cursor-pointer ${
                    activeIndex === idx ? "bg-[#F6F6F6]" : "bg-white hover:bg-[#F6F6F6]"
                  }`}
                >
                  <span className="text-sm font-semibold text-primaryText">
                    {entry.title}
                  </span>
                  <span className="text-xs text-gray">{entry.path}</span>
                </button>
              ))
            ) : (
              <div className="px-4 py-4 text-sm text-gray text-center">
                No matching pages found.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchModal
