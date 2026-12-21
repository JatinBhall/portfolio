import { SITE_DATA } from "@/data/siteData"
import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim()
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

async function sendViaSmtp({
  name,
  email,
  message,
  recipient,
  user,
  pass,
}: {
  name: string
  email: string
  message: string
  recipient: string
  user: string
  pass: string
}) {
  const host = process.env.SMTP_HOST || "smtp.gmail.com"
  const port = Number(process.env.SMTP_PORT || 465)

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  const safeHtmlMessage = escapeHtml(message).replace(/\r?\n/g, "<br />")

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to: recipient,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #222;">
        <h2 style="margin: 0 0 12px;">New Portfolio Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${safeHtmlMessage}</p>
      </div>
    `,
  })
}

async function sendViaResend({
  name,
  email,
  message,
  recipient,
  apiKey,
}: {
  name: string
  email: string
  message: string
  recipient: string
  apiKey: string
}): Promise<boolean> {
  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [recipient],
      reply_to: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    }),
  })

  return resendRes.ok
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string
      email?: string
      message?: string
    }

    const name = stripLineBreaks(body.name ?? "")
    const email = stripLineBreaks(body.email ?? "")
    const message = (body.message ?? "").trim()

    if (!name || !email || !message || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and message." },
        { status: 400 }
      )
    }

    const recipient = (process.env.CONTACT_TO_EMAIL || SITE_DATA.email).trim()
    const smtpUser = (
      process.env.SMTP_USER ||
      process.env.GMAIL_USER ||
      ""
    ).trim()
    const rawSmtpPass =
      process.env.SMTP_PASS ||
      process.env.GMAIL_APP_PASSWORD ||
      process.env.GMAIL_PASS ||
      ""
    const smtpPass = rawSmtpPass.replace(/\s+/g, "")
    const resendApiKey = (process.env.RESEND_API_KEY || "").trim()

    if (smtpUser && smtpPass) {
      await sendViaSmtp({
        name,
        email,
        message,
        recipient,
        user: smtpUser,
        pass: smtpPass,
      })
      return NextResponse.json({ ok: true })
    }

    if (resendApiKey) {
      const sent = await sendViaResend({
        name,
        email,
        message,
        recipient,
        apiKey: resendApiKey,
      })
      if (!sent) {
        return NextResponse.json(
          { error: "Something went wrong while sending your message." },
          { status: 502 }
        )
      }
      return NextResponse.json({ ok: true })
    }

    return NextResponse.json(
      {
        error: `Email delivery is not configured yet. Please email ${SITE_DATA.email} directly.`,
      },
      { status: 503 }
    )
  } catch (error) {
    console.error("Contact form email error:", error)
    return NextResponse.json(
      { error: "Something went wrong while sending your message." },
      { status: 500 }
    )
  }
}
