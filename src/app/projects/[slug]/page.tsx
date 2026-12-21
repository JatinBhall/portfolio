import ActionButton from "@/components/actionButton"
import ParallaxImage from "@/components/commonComponents/parallaxImage"
import ScrollReveal from "@/components/commonComponents/scrollReveal"
import Footer from "@/components/footer"
import { ProjectData } from "@/components/home/projectsSection/projectCard"
import ArrowIcon from "@/components/icons/arrowIcon"
import projectsData from "@/data/projectsData.json"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import React from "react"

const projects = projectsData as ProjectData[]

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) {
    return { title: "Project Not Found | Jatin Bhall" }
  }
  return {
    title: `${project.name} | Jatin Bhall`,
    description: project.description,
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    notFound()
  }

  const coverImage = project.images[0] || "image-testing.jpg"
  const galleryWide = project.images[1] || coverImage
  const galleryLeft = project.images[2] || coverImage
  const galleryRight = project.images[3] || coverImage
  const solutionImage = project.images[3] || project.images[1] || coverImage

  return (
    <main className="w-full px-4 pt-16 sm:pt-24 pb-[160px] md:pb-[180px] flex flex-col items-center">
      <div className="max-width w-full flex flex-col gap-[72px] md:gap-[90px]">
        {/* Header */}
        <header className="flex flex-col items-start gap-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2.5 text-2xl font-bold leading-[28px]"
          >
            <Link href="/projects" className="text-primaryText hover:underline">
              Projects
            </Link>
            <span className="text-primaryText">/</span>
            <span className="text-gray">{project.name}</span>
          </nav>

          <h1 className="font-solway font-bold text-[42px] sm:text-[52px] leading-[1.2] text-primaryText mt-6">
            {project.name}
          </h1>

          <p className="text-xl leading-[1.45em] text-gray">
            {project.description}
          </p>

          {project.liveUrl && (
            <ActionButton href={project.liveUrl} external>
              <span className="flex items-center gap-1.5">
                <ArrowIcon className="h-5 w-5 text-primaryText" />
                <span className="text-2xl font-bold text-primaryText">
                  Visit Live Site
                </span>
              </span>
            </ActionButton>
          )}

          <ParallaxImage className="relative w-full h-[240px] sm:h-[420px] rounded-2xl border border-borderSubtle bg-white mt-2">
            <Image
              src={`/images/${coverImage}`}
              alt={`${project.name} cover`}
              fill
              priority
              className="object-cover object-top"
            />
          </ParallaxImage>
        </header>

        {/* Introduction + 3-image gallery */}
        <section className="flex flex-col gap-6">
          <ScrollReveal>
            <h2 className="font-solway font-bold text-[34px] sm:text-[42px] leading-[1.2] text-primaryText">
              Introduction
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-xl leading-[1.45em] text-gray">
              {project.intro}
            </p>
          </ScrollReveal>

          <div className="flex flex-col gap-4 pt-4">
            <ScrollReveal>
              <div className="relative w-full h-[240px] sm:h-[420px] rounded-2xl overflow-hidden border border-borderSubtle bg-white">
                <Image
                  src={`/images/${galleryWide}`}
                  alt={`${project.name} overview`}
                  fill
                  className="object-cover object-top"
                />
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ScrollReveal>
                <div className="relative w-full h-[220px] sm:h-[260px] rounded-2xl overflow-hidden border border-borderSubtle bg-white">
                  <Image
                    src={`/images/${galleryLeft}`}
                    alt={`${project.name} detail 1`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <div className="relative w-full h-[220px] sm:h-[260px] rounded-2xl overflow-hidden border border-borderSubtle bg-white">
                  <Image
                    src={`/images/${galleryRight}`}
                    alt={`${project.name} detail 2`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Challenge */}
        <section className="flex flex-col gap-6">
          <ScrollReveal>
            <h2 className="font-solway font-bold text-[34px] sm:text-[42px] leading-[1.2] text-primaryText">
              Challenge
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-xl leading-[1.45em] text-gray">
              {project.challenge}
            </p>
          </ScrollReveal>
        </section>

        {/* Solution + full-width image */}
        <section className="flex flex-col gap-6">
          <ScrollReveal>
            <h2 className="font-solway font-bold text-[34px] sm:text-[42px] leading-[1.2] text-primaryText">
              Solution
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-xl leading-[1.45em] text-gray">
              {project.solution}
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <div className="relative w-full h-[240px] sm:h-[420px] rounded-2xl overflow-hidden border border-borderSubtle bg-white mt-2">
              <Image
                src={`/images/${solutionImage}`}
                alt={`${project.name} solution`}
                fill
                className="object-cover object-top"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* Conclusion */}
        <section className="flex flex-col gap-6">
          <ScrollReveal>
            <h2 className="font-solway font-bold text-[34px] sm:text-[42px] leading-[1.2] text-primaryText">
              Conclusion
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-xl leading-[1.45em] text-gray">
              {project.conclusion}
            </p>
          </ScrollReveal>
        </section>

        <Footer />
      </div>
    </main>
  )
}
