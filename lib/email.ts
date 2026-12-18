import { Resend } from "resend"

import { renderEmail } from "@/emails/email-layout"
import { logoPng } from "@/emails/logo"

type SendEmailInput = {
  to: string
  subject: string
  text: string
  heading?: string
  action?: { label: string; url: string }
}

export async function sendEmail({
  to,
  subject,
  text,
  heading,
  action,
}: SendEmailInput) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.log(`\nEmail to ${to}\nSubject: ${subject}\n\n${text}\n`)
    return
  }

  const paragraphs = text
    .split("\n\n")
    .filter((paragraph) => paragraph !== action?.url)
  const html = await renderEmail({
    heading: heading ?? subject,
    paragraphs,
    action,
  })

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "TaskForge <onboarding@resend.dev>",
    to,
    subject,
    text,
    html,
    attachments: [
      {
        filename: "taskforge-logo.png",
        content: Buffer.from(logoPng, "base64"),
        contentId: "taskforge-logo",
      },
    ],
  })

  if (error) {
    throw new Error(`Could not send email to ${to}: ${error.message}`)
  }
}