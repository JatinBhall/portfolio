"use client"

import ActionButton from "@/components/actionButton"
import TopCornerAnimatedLines from "@/components/animatedLines/topCornerAnimatedLines"
import ScrollReveal from "@/components/commonComponents/scrollReveal"
import SubHeading from "@/components/commonComponents/subHeading"
import FloatingCard from "@/components/floatingCards"
import Footer from "@/components/footer"
import ContactSection from "@/components/home/contactSection"
import DownloadIcon from "@/components/icons/downloadIcon"
import MapPinIcon from "@/components/icons/mapPinIcon"
import { SITE_DATA } from "@/data/siteData"
import { triggerResumeDownload } from "@/utils/resume"
import Image from "next/image"
import Link from "next/link"
import React from "react"

function AboutStickyNotes({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <FloatingCard bgColor="#FFE5A3" rotation={mobile ? 0 : 3}>
        <span className="text-[32px] font-bold leading-none text-primaryText">
          2.5+
        </span>
        <span className="text-lg font-bold leading-5 text-primaryText mt-1">
          years experience
        </span>
      </FloatingCard>
      <FloatingCard bgColor="#FFE5A3" rotation={mobile ? -3 : -5}>
        <span className="text-[32px] font-bold leading-none text-primaryText">
          20+
        </span>
        <span className="text-lg font-bold leading-5 text-primaryText mt-1">
          microservices
        </span>
      </FloatingCard>
      <FloatingCard bgColor="#94E6FF" rotation={0}>
        <MapPinIcon className="w-7 h-7 text-primaryText mb-1" />
        <span className="text-lg font-bold leading-5 text-primaryText">
          {SITE_DATA.location}
        </span>
      </FloatingCard>
      <FloatingCard bgColor="#B8FFC6" rotation={mobile ? 2 : -4}>
        <span className="text-lg font-bold leading-5 text-primaryText">
          Available for hiring
        </span>
      </FloatingCard>
    </>
  )
}

function TechGlyph({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center gap-2.5 py-4 text-linkLight hover:text-gray transition-colors select-none">
      <svg
        className="w-6 h-6 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
      <span className="font-poppins font-bold text-lg tracking-tight">
        {name}
      </span>
    </div>
  )
}

export default function AboutPage() {
  return (
    <main className="w-full px-4 pt-16 sm:pt-24 pb-[160px] md:pb-[180px] flex flex-col items-center">
      <div className="max-width w-full flex flex-col gap-[84px] md:gap-[110px]">
        {/* Header & Hero Portrait (static at paint, matching reference /about) */}
        <section className="flex flex-col gap-10">
          <div className="flex flex-col items-start gap-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2.5 text-2xl font-bold leading-[28px]"
            >
              <Link href="/#home" className="text-primaryText hover:underline">
                Home
              </Link>
              <span className="text-primaryText">/</span>
              <span className="text-gray">About</span>
            </nav>

            <h1 className="font-solway font-bold text-[42px] sm:text-[52px] leading-[1.2] text-primaryText">
              {SITE_DATA.fullName}
            </h1>
          </div>

          <div className="relative w-full">
            <div className="relative w-full h-[300px] sm:h-[460px] rounded-3xl overflow-hidden bg-white shadow-sm border border-borderSubtle">
              <Image
                src={SITE_DATA.aboutPhoto.src}
                alt={SITE_DATA.aboutPhoto.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 720px"
                className={`object-cover ${SITE_DATA.aboutPhoto.position} grayscale`}
              />
            </div>

            <TopCornerAnimatedLines className="w-[28px] h-[38px] text-primaryText absolute -top-4 right-1 sm:-top-5 sm:-right-5 rotate-[95deg] pointer-events-none" />

            {/* Desktop 4 overlapping sticky notes */}
            <div className="hidden md:grid grid-cols-4 gap-5 justify-items-center -mt-16 px-4 relative z-10">
              <AboutStickyNotes />
            </div>

            {/* Mobile 2x2 sticky notes cluster */}
            <div className="md:hidden grid grid-cols-2 gap-4 justify-items-center -mt-10 px-2 relative z-10 max-w-[300px] mx-auto">
              <AboutStickyNotes mobile />
            </div>
          </div>
        </section>

        {/* Intro & Full Combined Skills */}
        <section className="flex flex-col gap-8">
          <ScrollReveal>
            <SubHeading subHeading="Intro" className="" />
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-xl leading-[1.45em] text-gray">
              {SITE_DATA.aboutBio}
            </p>
          </ScrollReveal>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {SITE_DATA.aboutSkills.map((skill, idx) => (
              <ScrollReveal key={skill} delay={100 + idx * 50}>
                <div className="border-2 rounded-2xl border-primaryText text-primaryText text-xl font-bold py-1.5 px-3.5 bg-white/80">
                  {skill}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Experience + Education + Download Resume */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <ScrollReveal>
              <SubHeading subHeading="Experience" className="" />
            </ScrollReveal>
            <ScrollReveal>
              <ActionButton onClick={triggerResumeDownload}>
                <span className="flex items-center gap-1.5">
                  <DownloadIcon className="h-6 w-6 text-primaryText" />
                  <span className="text-2xl font-bold text-primaryText">
                    Download Resume
                  </span>
                </span>
              </ActionButton>
            </ScrollReveal>
          </div>

          <div className="flex flex-col gap-10">
            {SITE_DATA.experiences.map((exp) => (
              <ScrollReveal
                key={exp.company}
                className="flex items-start gap-5"
              >
                <div
                  className="w-12 h-12 rounded-xl shrink-0 border-2 border-primaryText bg-primaryText text-white mt-1 flex items-center justify-center font-solway font-bold text-base tracking-tight select-none"
                  aria-hidden="true"
                >
                  {exp.badge}
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-solway font-bold text-xl leading-[28px] text-primaryText">
                    {exp.company}
                  </h4>
                  <p className="text-lg font-bold text-primaryText flex flex-wrap items-baseline gap-x-3">
                    <span>{exp.role}</span>
                    <span className="text-gray whitespace-nowrap">
                      {exp.period}
                    </span>
                  </p>
                  <ul className="flex flex-col gap-1.5 text-lg leading-[1.45em] text-gray list-disc pl-5">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}

            {SITE_DATA.education.map((edu) => (
              <ScrollReveal key={edu.degree} className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl shrink-0 border-2 border-borderSubtle bg-white mt-1 flex items-center justify-center font-solway font-bold text-sm text-gray">
                  EDU
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-solway font-bold text-xl leading-[28px] text-primaryText">
                    {edu.degree}
                  </h4>
                  <p className="text-lg font-bold text-gray">
                    {edu.institution}{" "}
                    <span className="whitespace-nowrap">
                      ({edu.period} &middot; {edu.score})
                    </span>
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Core Tech Stack Grid */}
        <section className="flex flex-col gap-6">
          <ScrollReveal>
            <SubHeading subHeading="Technologies I build with" className="" />
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
            {SITE_DATA.coreTechStack.map((tech) => (
              <TechGlyph key={tech} name={tech} />
            ))}
          </div>
        </section>

        {/* Left-aligned Contact Section */}
        <ContactSection variant="left" />

        <Footer />
      </div>
    </main>
  )
}
