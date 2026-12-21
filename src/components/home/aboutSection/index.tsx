"use client"

import ActionButton from "@/components/actionButton"
import TopCornerAnimatedLines from "@/components/animatedLines/topCornerAnimatedLines"
import ScrollReveal from "@/components/commonComponents/scrollReveal"
import SectionHeading from "@/components/commonComponents/sectionHeading"
import SocialLinks from "@/components/commonComponents/socialLinks"
import SubHeading from "@/components/commonComponents/subHeading"
import FloatingCard from "@/components/floatingCards"
import DownloadIcon from "@/components/icons/downloadIcon"
import MapPinIcon from "@/components/icons/mapPinIcon"
import ProfileArrowIcon from "@/components/icons/profileArrowIcon"
import { SITE_DATA } from "@/data/siteData"
import { triggerResumeDownload } from "@/utils/resume"
import Image from "next/image"
import React from "react"

function AboutSection() {
  return (
    <section
      id="about"
      className="w-full px-4 flex justify-center overflow-x-clip"
    >
      <div className="max-width flex flex-col justify-center items-center gap-[80px] md:gap-[100px]">
        <ScrollReveal>
          <SectionHeading heading="About" />
        </ScrollReveal>

        <div className="w-full grid md:grid-cols-2 gap-[50px] items-start">
          {/* Left column: Yours Truly portrait + 6 independently animated sticky notes */}
          <div className="flex flex-col items-center gap-12 pt-4">
            <ScrollReveal className="w-[240px] flex flex-col items-center justify-center pb-[120px] pt-2">
              <div className="relative">
                <Image
                  className="rounded-full border-[3px] border-primaryText grayscale object-cover"
                  src={SITE_DATA.avatar}
                  height={119}
                  width={119}
                  alt={SITE_DATA.fullName}
                />
                <TopCornerAnimatedLines className="text-primaryText absolute -top-4 -left-4 rotate-[25deg] pointer-events-none" />
              </div>
              <div className="w-full relative">
                <ProfileArrowIcon className="absolute top-0 left-0 h-[190px] w-[190px] translate-x-6 -translate-y-2 text-primaryText pointer-events-none" />
                <div className="absolute top-[42px] left-[92px] text-[30px] leading-tight font-bold text-primaryText whitespace-nowrap">
                  Yours Truly
                </div>
              </div>
            </ScrollReveal>

            {/* 6 Draggable Sticky Notes Cluster (each triggers at 50% viewport entry, sweeping from -70,70,34deg to 0deg) */}
            <div className="relative w-[320px] h-[595px]">
              <FloatingCard
                bgColor="#B8FFC6"
                rotation={0}
                entrance="about-note"
                className="absolute left-[36px] top-[0px]"
              >
                <p className="text-lg font-bold leading-5 text-primaryText">
                  2.5+ years experience
                </p>
              </FloatingCard>
              <FloatingCard
                bgColor="#FFA3A3"
                rotation={0}
                entrance="about-note"
                className="absolute left-[178px] top-[36px]"
              >
                <p className="text-lg font-bold leading-5 text-primaryText">
                  MERN Stack &amp; Next.js
                </p>
              </FloatingCard>
              <FloatingCard
                bgColor="#FFE5A3"
                rotation={0}
                entrance="about-note"
                className="absolute left-[18px] top-[156px]"
              >
                <p className="text-lg font-bold leading-5 text-primaryText">
                  20+ REST &amp; GraphQL APIs
                </p>
              </FloatingCard>
              <FloatingCard
                bgColor="#94E6FF"
                rotation={0}
                entrance="about-note"
                className="absolute left-[144px] top-[210px]"
              >
                <MapPinIcon className="w-7 h-7 text-primaryText mb-1" />
                <p className="text-lg font-bold leading-5 text-primaryText">
                  {SITE_DATA.location}
                </p>
              </FloatingCard>
              <FloatingCard
                bgColor="#CDA3FF"
                rotation={0}
                entrance="about-note"
                className="absolute left-[78px] top-[356px]"
              >
                <p className="text-lg font-bold leading-5 text-primaryText">
                  US client delivery
                </p>
              </FloatingCard>
              <FloatingCard
                bgColor="#FBFF94"
                rotation={0}
                entrance="about-note"
                className="absolute left-[172px] top-[462px]"
              >
                <p className="text-lg font-bold leading-5 text-primaryText">
                  Frontend &amp; Full-Stack
                </p>
              </FloatingCard>
            </div>
          </div>

          {/* Right column: Links, Skills, Experience, Download Resume */}
          <div className="flex flex-col gap-[56px]">
            {/* Links */}
            <div className="flex flex-col gap-6">
              <ScrollReveal className="max-md:mx-auto">
                <SubHeading subHeading="Links" className="" />
              </ScrollReveal>
              <SocialLinks className="max-md:justify-center" />
            </div>

            {/* Skills (individual 50ms stagger) */}
            <div className="flex flex-col gap-6">
              <ScrollReveal className="max-md:mx-auto">
                <SubHeading subHeading="Skills" className="" />
              </ScrollReveal>
              <div className="text-primaryText max-md:max-w-[360px] flex max-md:justify-center flex-wrap gap-2.5 max-md:mx-auto">
                {SITE_DATA.homeSkills.map((skill, idx) => (
                  <ScrollReveal key={skill} delay={100 + idx * 50}>
                    <div className="border-2 rounded-2xl border-primaryText text-xl font-bold py-1.5 px-3.5 bg-white/80">
                      {skill}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="flex flex-col gap-6">
              <ScrollReveal className="max-md:mx-auto">
                <SubHeading subHeading="Experience" className="" />
              </ScrollReveal>
              <div className="flex flex-col gap-6">
                {SITE_DATA.experiences.map((exp) => (
                  <ScrollReveal
                    key={exp.company}
                    className="flex flex-col gap-1.5 max-md:mx-auto max-md:items-center"
                  >
                    <SubHeading
                      subHeading={exp.company}
                      className="!text-xl max-md:text-center"
                    />
                    <p className="text-lg font-bold text-primaryText flex flex-wrap items-baseline gap-x-3 max-md:justify-center">
                      <span>{exp.role}</span>
                      <span className="text-gray whitespace-nowrap">
                        {exp.period}
                      </span>
                    </p>
                    <p className="max-md:max-w-[420px] text-gray text-lg leading-[24px] max-md:text-center">
                      {exp.description}
                    </p>
                  </ScrollReveal>
                ))}
              </div>

              {/* Download Resume */}
              <ScrollReveal className="max-md:mx-auto mr-auto pt-2">
                <ActionButton onClick={triggerResumeDownload}>
                  <span className="flex justify-center items-center gap-1.5">
                    <DownloadIcon className="h-6 w-6 text-primaryText" />
                    <span className="text-2xl font-bold text-primaryText">
                      Download Resume
                    </span>
                  </span>
                </ActionButton>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
