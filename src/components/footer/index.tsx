import ScrollReveal from "@/components/commonComponents/scrollReveal"
import { SITE_DATA } from "@/data/siteData"
import Link from "next/link"
import React from "react"

function Footer() {
  const { footer } = SITE_DATA

  return (
    <footer className="w-full px-4 flex justify-center">
      <ScrollReveal className="max-width flex items-center justify-center text-2xl leading-[2em] text-primaryText">
        <div className="flex items-center gap-1.5">
          <span>&copy;{footer.copyrightYear}</span>
          <Link
            href="/about"
            className="text-accentPurple underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            {footer.copyrightLabel}
          </Link>
        </div>
      </ScrollReveal>
    </footer>
  )
}

export default Footer
