import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import nodemailer from "nodemailer"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Save to database
    await query("INSERT INTO contact_messages (name, email, message) VALUES ($1, $2, $3)", [name, email, message])

    // Get SMTP settings
    const settingsResult = await query(
      "SELECT key, value FROM settings WHERE key IN ('smtp_host', 'smtp_port', 'smtp_user', 'smtp_password', 'smtp_from_email', 'contact_email')",
    )

    const settings: Record<string, string> = {}
    settingsResult.forEach((row: { key: string; value: string }) => {
      settings[row.key] = row.value
    })

    // Send email if SMTP is configured
    if (settings.smtp_host && settings.smtp_user && settings.smtp_password) {
      try {
        const transporter = nodemailer.createTransport({
          host: settings.smtp_host,
          port: Number.parseInt(settings.smtp_port || "587"),
          secure: Number.parseInt(settings.smtp_port || "587") === 465,
          auth: {
            user: settings.smtp_user,
            pass: settings.smtp_password,
          },
        })

        await transporter.sendMail({
          from: settings.smtp_from_email || settings.smtp_user,
          to: settings.contact_email,
          subject: `New Contact Form Submission from ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, "<br>")}</p>
          `,
        })
      } catch (emailError) {
        console.error("[v0] Error sending email:", emailError)
        // Don't fail the request if email fails, message is still saved
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error processing contact form:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
