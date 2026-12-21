import { SITE_DATA } from "@/data/siteData"
import { NextResponse } from "next/server"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string
      email?: string
      message?: string
    }

    const name = body.name?.trim() ?? ""
    const email = body.email?.trim() ?? ""
    const message = body.message?.trim() ?? ""

    if (!name || !email || !message || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and message." },
        { status: 400 }
      )
    }

    // Optional Resend integration if RESEND_API_KEY is configured in .env.local
    const resendApiKey = process.env.RESEND_API_KEY
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [SITE_DATA.email],
          reply_to: email,
          subject: `New portfolio message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      })

      if (!resendRes.ok) {
        return NextResponse.json(
          { error: "Something went wrong while sending your message." },
          { status: 502 }
        )
      }
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    )
  }
}
