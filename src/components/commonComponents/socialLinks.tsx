"use client"

import ScrollReveal from "@/components/commonComponents/scrollReveal"
import LinkItemWrapper from "@/components/home/aboutSection/linkItemWrapper"
import GithubIcon from "@/components/icons/githubIcon"
import LinkedIcon from "@/components/icons/linkedIcon"
import MailIcon from "@/components/icons/mailIcon"
import { SITE_DATA } from "@/data/siteData"
import React from "react"

/** Renders configured social links individually staggered on scroll (0.1s increments). */
function SocialLinks({ className = "" }: { className?: string }) {
  const { socialLinks } = SITE_DATA

  const items: Array<{ key: string; href: string; icon: React.ReactNode }> = []

  if (socialLinks.linkedin) {
    items.push({
      key: "linkedin",
      href: socialLinks.linkedin,
      icon: <LinkedIcon className="w-6 h-6 text-primaryText" />,
    })
  }
  if (socialLinks.email) {
    items.push({
      key: "email",
      href: socialLinks.email,
      icon: <MailIcon className="w-6 h-6 text-primaryText" />,
    })
  }
  if (socialLinks.github) {
    items.push({
      key: "github",
      href: socialLinks.github,
      icon: <GithubIcon className="w-6 h-6 text-primaryText" />,
    })
  }

  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      {items.map((item, idx) => (
        <ScrollReveal key={item.key} delay={100 + idx * 100}>
          <LinkItemWrapper href={item.href}>{item.icon}</LinkItemWrapper>
        </ScrollReveal>
      ))}
    </div>
  )
}

export default SocialLinks
