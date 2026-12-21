"use client"

import HeroBurstAnimation from "@/components/animatedLines/heroBurstAnimation"
import FloatingCard from "@/components/floatingCards"
import { SITE_DATA } from "@/data/siteData"
import React from "react"

function WaveNoteContent() {
  return (
    <div className="relative flex items-center justify-center">
      <span className="text-[42px] leading-none" role="img" aria-label="Waving hand">
        👋
      </span>
      <svg
        className="absolute -top-3 -left-3 w-5 h-5 text-primaryText"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 12 C5 8 7 5 10 4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M9 14 C9 11 10.5 9 13 8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

function HeroStickyNotes({ entranceDelay }: { entranceDelay: number }) {
  return (
    <>
      <FloatingCard
        bgColor="#FAEFCC"
        rotation={-6}
        entrance="hero-right"
        entranceDelay={entranceDelay}
        className="absolute top-[6px] left-[121px]"
      >
        <WaveNoteContent />
      </FloatingCard>
      <FloatingCard
        bgColor="#B8FFC6"
        rotation={16}
        entrance="hero-left"
        entranceDelay={entranceDelay}
        className="absolute top-[101px] left-[16px]"
      >
        <p className="text-xl font-bold leading-6 text-primaryText">
          Available for hiring
        </p>
      </FloatingCard>
    </>
  )
}

function HeroSection() {
  return (
    <header
      id="home"
      className="w-full min-h-screen px-4 flex flex-col justify-center items-center"
    >
      {/* Matches Canvas 720x100 centered Hero Container (.framer-blnhdh) */}
      <div className="relative w-full max-w-[720px] min-h-[100px] flex flex-col items-center justify-center text-center">
        {/* 204x242 one-shot Lottie at exact left: 30px, top: -140px on desktop/tablet */}
        <HeroBurstAnimation className="absolute left-[30px] -top-[140px]" />

        <h1 className="text-[40px] sm:text-[52px] font-solway font-bold leading-[1.2] text-primaryText">
          Hi, I&apos;m {SITE_DATA.firstName}
        </h1>
        <p className="text-xl sm:text-2xl text-gray font-bold mt-1">
          {SITE_DATA.heroSubtitle}
        </p>

        {/* Desktop & Tablet sticky notes appear synced with end of Hero Lottie (1.4s) */}
        <div className="hidden md:block absolute -bottom-[186px] right-0 w-[257px] h-[246px]">
          <HeroStickyNotes entranceDelay={1400} />
        </div>

        {/* Mobile sticky notes appear shortly after load (0.2s) */}
        <div className="md:hidden relative mt-6 w-[257px] h-[246px]">
          <HeroStickyNotes entranceDelay={200} />
        </div>
      </div>
    </header>
  )
}

export default HeroSection
