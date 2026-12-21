"use client"

import ScrollReveal from "@/components/commonComponents/scrollReveal"
import SectionHeading from "@/components/commonComponents/sectionHeading"
import SocialLinks from "@/components/commonComponents/socialLinks"
import SubHeading from "@/components/commonComponents/subHeading"
import { SITE_DATA } from "@/data/siteData"
import Link from "next/link"
import React, { useState } from "react"

type FormStatus = "idle" | "loading" | "success" | "error"

function ContactSection({
  variant = "centered",
}: {
  variant?: "centered" | "left"
}) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errorText, setErrorText] = useState("Something went wrong")

  async function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "loading") return

    setStatus("loading")
    setErrorText("Something went wrong")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string
        } | null
        setErrorText(data?.error || "Something went wrong")
        setStatus("error")
        return
      }

      setStatus("success")
      setName("")
      setEmail("")
      setMessage("")
    } catch {
      setErrorText("Something went wrong")
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="w-full px-4 flex justify-center">
      <div
        className={`max-width flex flex-col gap-[56px] ${
          variant === "centered"
            ? "items-center gap-[80px] md:gap-[100px]"
            : "items-start"
        }`}
      >
        <ScrollReveal>
          {variant === "centered" ? (
            <SectionHeading heading="Let's talk" />
          ) : (
            <SubHeading subHeading="Let's talk" className="" />
          )}
        </ScrollReveal>

        {variant === "centered" ? (
          <div className="w-full flex flex-col justify-center items-center gap-4">
            <ScrollReveal>
              <Link
                href={SITE_DATA.socialLinks.email}
                className="text-[28px] sm:text-[38px] leading-[1.2] text-primaryText font-light no-underline hover:underline text-center break-all"
              >
                {SITE_DATA.email}
              </Link>
            </ScrollReveal>
            <SocialLinks className="justify-center" />
          </div>
        ) : (
          <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <ScrollReveal>
              <Link
                href={SITE_DATA.socialLinks.email}
                className="text-[28px] sm:text-[36px] leading-[1.2] text-primaryText font-light no-underline hover:underline break-all"
              >
                {SITE_DATA.email}
              </Link>
            </ScrollReveal>
            <SocialLinks />
          </div>
        )}

        <form
          onSubmit={handleFormSubmit}
          className="w-full grid grid-cols-2 gap-4"
        >
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            aria-label="Your Name"
            required
            disabled={status === "loading"}
            className="max-md:col-span-2 h-[50px] bg-white rounded-2xl border-2 border-primaryText focus:outline-none focus:border-accentPurple placeholder:text-linkLight text-primaryText leading-6 text-xl px-4 transition-colors duration-200 disabled:opacity-50"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
          />
          <input
            id="contact-email"
            name="email"
            autoComplete="email"
            aria-label="Email Address"
            required
            disabled={status === "loading"}
            className="max-md:col-span-2 h-[50px] bg-white rounded-2xl border-2 border-primaryText focus:outline-none focus:border-accentPurple placeholder:text-linkLight text-primaryText leading-6 text-xl px-4 transition-colors duration-200 disabled:opacity-50"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
          <textarea
            id="contact-message"
            name="message"
            aria-label="Message"
            required
            disabled={status === "loading"}
            className="col-span-2 min-h-[108px] bg-white rounded-2xl border-2 border-primaryText focus:outline-none focus:border-accentPurple placeholder:text-linkLight text-primaryText leading-6 text-xl p-4 transition-colors duration-200 disabled:opacity-50 resize-y"
            placeholder="Message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            disabled={status === "loading"}
            className="col-span-2 h-10 w-full bg-primaryText hover:bg-[#5e5e5e] active:bg-[#2e2e2e] text-white rounded-2xl text-xl leading-5 cursor-pointer transition-colors duration-200 flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            type="submit"
          >
            {status === "loading" ? (
              <span
                className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"
                aria-label="Sending"
              />
            ) : (
              "Send"
            )}
          </button>

          {status === "success" && (
            <div className="col-span-2 rounded-2xl bg-[#B8FFC6]/60 border-2 border-primaryText px-4 py-3 text-center text-lg font-bold text-primaryText">
              Thanks for reaching out! Your message has been received.
            </div>
          )}

          {status === "error" && (
            <div className="col-span-2 rounded-2xl bg-[rgba(255,34,68,0.15)] px-4 py-2.5 text-center text-lg font-bold text-errorPink">
              {errorText}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default ContactSection
