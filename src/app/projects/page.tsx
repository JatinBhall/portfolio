import ScrollReveal from "@/components/commonComponents/scrollReveal"
import Footer from "@/components/footer"
import ProjectCard, {
  ProjectData,
} from "@/components/home/projectsSection/projectCard"
import projectsData from "@/data/projectsData.json"
import type { Metadata } from "next"
import Link from "next/link"
import React from "react"

export const metadata: Metadata = {
  title: "Projects | Jatin Bhall",
  description: "A selection of my web development and UI engineering work.",
}

export default function ProjectsPage() {
  const projects = projectsData as ProjectData[]

  return (
    <main className="w-full px-4 pt-16 sm:pt-24 pb-[160px] md:pb-[180px] flex flex-col items-center">
      <div className="max-width w-full flex flex-col items-start gap-[80px] md:gap-[100px]">
        {/* Header */}
        <div className="flex flex-col justify-center items-start">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-[10px] text-2xl font-bold leading-[28px]"
          >
            <Link href="/#home" className="text-primaryText hover:underline">
              Home
            </Link>
            <span className="text-primaryText">/</span>
            <span className="text-gray">Projects</span>
          </nav>

          <h1 className="font-solway font-bold text-[42px] sm:text-[52px] leading-[1.2] text-primaryText mt-12">
            Projects
          </h1>
          <p className="text-xl leading-[28px] text-gray mt-4">
            A selection of my work.
          </p>
        </div>

        {/* Projects list */}
        <div className="w-full flex flex-col justify-center items-center gap-[64px]">
          {projects.map((project) => (
            <ScrollReveal
              key={project.uid}
              className="w-full flex justify-center"
            >
              <ProjectCard data={project} />
            </ScrollReveal>
          ))}
        </div>

        <Footer />
      </div>
    </main>
  )
}
