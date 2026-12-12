import { Resend } from "resend"
import { NextResponse } from "next/server"
import {
  escapeHtml,
  getClientIp,
  rateLimited,
  tripwireHit,
  spamScore,
  BLOCK_THRESHOLD,
  verifyTurnstile,
  TURNSTILE_FIELD,
} from "@/lib/anti-spam"

const TO = ["anirudh@cbytechains.com", "durga@cbytechains.com", "aswin@cbytechains.com"]
const FROM = process.env.CONTACT_FROM_EMAIL || "Cerulea Contact <onboarding@resend.dev>"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, company, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const ip = getClientIp(req)

    // Per-IP flood guard.
    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      )
    }

    // Honeypot + timing trap: silently accept, but drop (bot learns nothing).
    const tripwire = tripwireHit(body)
    if (tripwire) {
      console.warn(`[contact] dropped (${tripwire}) ip=${ip}`)
      return NextResponse.json({ ok: true })
    }

    // Content heuristics: silent drop above the threshold.
    const { score, reasons } = spamScore({ name, email, company, texts: [message] })
    if (score >= BLOCK_THRESHOLD) {
      console.warn(`[contact] dropped (spam score ${score}: ${reasons.join(",")}) ip=${ip}`)
      return NextResponse.json({ ok: true })
    }

    // Cloudflare Turnstile (enforced only when TURNSTILE_SECRET_KEY is set).
    if ((await verifyTurnstile(body[TURNSTILE_FIELD], ip)) === "failed") {
      return NextResponse.json(
        { error: "Verification failed. Please try again." },
        { status: 400 }
      )
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 503 }
      )
    }

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeCompany = escapeHtml(company)
    const safeMessage = escapeHtml(message)

    const resend = new Resend(process.env.RESEND_API_KEY)

    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject: `New enquiry from ${safeName}${safeCompany ? `, ${safeCompany}` : ""}`,
      html: `
        <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#f8fafc;border-radius:12px">
          <div style="background:#0A192F;borderRadius:8px;padding:24px 32px;margin-bottom:24px;border-radius:8px">
            <h1 style="color:#ffffff;margin:0;font-size:20px;font-weight:800;letter-spacing:-0.5px">
              New contact from cerulea.io
            </h1>
          </div>

          <div style="background:#ffffff;border:1px solid #E2E8F0;border-radius:8px;padding:28px;margin-bottom:16px">
            <table style="width:100%;border-collapse:collapse">
              <tr style="border-bottom:1px solid #F1F5F9">
                <td style="padding:10px 0;font-size:12px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:0.08em;width:120px">Name</td>
                <td style="padding:10px 0;font-size:15px;color:#0A192F;font-weight:600">${safeName}</td>
              </tr>
              <tr style="border-bottom:1px solid #F1F5F9">
                <td style="padding:10px 0;font-size:12px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:0.08em">Email</td>
                <td style="padding:10px 0;font-size:15px;color:#2563eb"><a href="mailto:${safeEmail}" style="color:#2563eb">${safeEmail}</a></td>
              </tr>
              ${safeCompany ? `<tr style="border-bottom:1px solid #F1F5F9">
                <td style="padding:10px 0;font-size:12px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:0.08em">Company</td>
                <td style="padding:10px 0;font-size:15px;color:#0A192F">${safeCompany}</td>
              </tr>` : ""}
              <tr>
                <td style="padding:16px 0 0;font-size:12px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:0.08em;vertical-align:top">Message</td>
                <td style="padding:16px 0 0;font-size:15px;color:#475569;line-height:1.7;white-space:pre-wrap">${safeMessage}</td>
              </tr>
            </table>
          </div>

          <p style="font-size:12px;color:#94A3B8;text-align:center;margin:0">
            Sent from cerulea.io · Reply directly to this email to respond to ${safeName}
          </p>
        </div>
      `,
    })

    if (error) {
      console.error("Resend error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Contact API error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
