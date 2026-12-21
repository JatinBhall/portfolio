"use client"

import ActionButton from "@/components/actionButton"
import ScrollReveal from "@/components/commonComponents/scrollReveal"
import SectionHeading from "@/components/commonComponents/sectionHeading"
import RightArrowIcon from "@/components/icons/rightArrowIcon"
import projectsData from "@/data/projectsData.json"
import React from "react"
import ProjectCard, { ProjectData } from "./projectCard"

function ProjectsSection() {
  const featuredProjects = (projectsData as ProjectData[]).slice(0, 2)

  return (
    <section
      id="projects"
      className="w-full px-4 flex justify-center items-center overflow-x-clip"
    >
      <div className="max-width flex flex-col justify-center items-center gap-[80px] md:gap-[100px]">
        <ScrollReveal>
          <SectionHeading heading="Projects" />
        </ScrollReveal>

        <div className="w-full flex flex-col justify-center items-center gap-[64px]">
          {featuredProjects.map((project) => (
            <ScrollReveal
              key={project.uid}
              className="w-full flex justify-center"
            >
              <ProjectCard data={project} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="max-md:mx-auto">
          <ActionButton href="/projects">
            <span className="flex justify-center items-center gap-1.5">
              <RightArrowIcon className="h-6 w-6 text-primaryText" />
              <span className="text-2xl font-bold text-primaryText">
                View all projects
              </span>
            </span>
          </ActionButton>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default ProjectsSection
