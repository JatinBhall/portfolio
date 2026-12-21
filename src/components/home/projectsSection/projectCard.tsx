"use client"

import ProjectCardWrapper from "@/components/animatedLines/projectCardWrapper"
import SMProjectsWrapper from "@/components/animatedLines/smProjectsWrapper"
import Image from "next/image"
import Link from "next/link"
import React, { useState } from "react"

export interface ProjectData {
  uid: number
  slug: string
  category: string
  name: string
  liveUrl?: string
  coverPosition?: string
  description: string
  intro: string
  challenge: string
  solution: string
  conclusion: string
  images: string[]
}

function ProjectCard({ data }: { data: ProjectData }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/projects/${data.slug}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex w-full max-md:max-w-[284px] max-md:flex-col justify-center md:justify-start items-center md:items-start gap-4 md:gap-[64px] cursor-pointer p-2 md:pe-[64px] bg-white rounded-2xl transition-transform duration-300"
    >
      <div className="relative shrink-0 h-[268px] w-[268px] rounded-lg overflow-hidden border border-borderSubtle bg-white">
        <div
          className="w-full h-full transition-transform duration-500"
          style={{
            transform: isHovered ? "scale(1.03)" : "scale(1)",
          }}
        >
          <Image
            className={`h-[268px] w-[268px] object-cover ${data.coverPosition || "object-top"}`}
            src={`/images/${data.images[0]}`}
            height={268}
            width={268}
            alt={data.name}
          />
        </div>
        <span className="absolute bottom-2.5 left-2.5 bg-white border border-borderSubtle rounded px-1.5 py-0.5 font-poppins font-bold text-[10px] leading-tight tracking-[0.2em] text-gray uppercase shadow-xs">
          {data.category}
        </span>
      </div>

      <div className="flex flex-col gap-5 md:pt-8 max-md:pb-4 max-md:px-2 max-md:items-center">
        <h3 className="text-primaryText text-[24px] md:text-[28px] font-solway font-bold leading-[1.2] max-md:text-center">
          {data.name}
        </h3>
        <p className="hidden md:block text-gray text-xl leading-6">
          {data.description}
        </p>
      </div>

      <div className="hidden md:block absolute -top-[60px] -left-[30px] w-[calc(100%+200px)] h-[calc(100%+80px)] overflow-visible pointer-events-none">
        <ProjectCardWrapper
          isHovered={isHovered}
          className="w-full h-full text-primaryText scale-x-105"
        />
      </div>
      <div className="md:hidden absolute inset-0 flex items-center justify-center pointer-events-none">
        <SMProjectsWrapper className="text-primaryText w-full h-full scale-[1.03]" />
      </div>
    </Link>
  )
}

export default ProjectCard
