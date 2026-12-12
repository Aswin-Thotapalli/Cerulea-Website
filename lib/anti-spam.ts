// Shared anti-spam utilities for the public contact forms.
//
// Layers (cheapest-friction first):
//   1. Honeypot    - a hidden field real users never see; bots auto-fill it.
//   2. Timing trap - forms submitted implausibly fast are scripted.
//   3. Heuristics  - score obvious spam content (digit-only messages, the
//                    Gmail dot-trick, link floods, URLs in name/company...).
//   4. Turnstile   - Cloudflare's invisible CAPTCHA, enforced ONLY when
//                    TURNSTILE_SECRET_KEY is set (so the form keeps working
//                    until the keys are configured).
//   5. Rate limit  - a simple per-IP flood guard.
//
// Honeypot/timing/heuristic hits are "silent drops": the API returns a normal
// success so the bot does not learn it was filtered, but no email is sent.

export const HONEYPOT_FIELD = "company_url"
export const TIMING_FIELD = "formLoadedAt"
export const TURNSTILE_FIELD = "turnstileToken"

// Minimum time a human plausibly takes between the form rendering and submit.
const MIN_FILL_MS = 3000
// Timestamps older than this are stale (bot replaying a captured payload).
const MAX_FILL_MS = 1000 * 60 * 60 * 6 // 6 hours

// -- HTML escaping (emails interpolate user input into an HTML template) ------
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

// -- Client IP ----------------------------------------------------------------
export function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for")
  if (fwd) return fwd.split(",")[0]!.trim()
  return req.headers.get("x-real-ip") || "unknown"
}

// -- In-memory per-IP rate limiter --------------------------------------------
// Note: serverless instances each hold their own map, so this is a best-effort
// flood guard, not a global counter. Good enough to blunt bursts.
const RATE_MAX = 5
const RATE_WINDOW_MS = 1000 * 60 * 10 // 10 minutes
const hits = new Map<string, number[]>()

export function rateLimited(ip: string): boolean {
  if (ip === "unknown") return false
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  // Opportunistic cleanup so the map does not grow unbounded.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k)
    }
  }
  return recent.length > RATE_MAX
}

// -- Honeypot + timing (hard blocks) ------------------------------------------
export function tripwireHit(body: Record<string, unknown>): string | null {
  const honey = body[HONEYPOT_FIELD]
  if (typeof honey === "string" && honey.trim() !== "") return "honeypot"

  const loadedAt = Number(body[TIMING_FIELD])
  if (Number.isFinite(loadedAt) && loadedAt > 0) {
    const elapsed = Date.now() - loadedAt
    if (elapsed < MIN_FILL_MS) return "too-fast"
    if (elapsed > MAX_FILL_MS) return "stale"
  }
  return null
}

// -- Content heuristics (scored) ----------------------------------------------
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com",
  "temp-mail.org", "yopmail.com", "trashmail.com", "sharklasers.com",
  "getnada.com", "dispostable.com", "maildrop.cc", "throwawaymail.com",
])

function urlCount(text: string): number {
  const m = text.match(/https?:\/\/|www\.|\[url/gi)
  return m ? m.length : 0
}

function looksLikeLink(text: string): boolean {
  return /https?:\/\/|www\.|<a\s|href=|\[url/i.test(text)
}

/**
 * Returns a spam score and the reasons behind it. Tuned conservatively so a
 * normal enquiry scores 0; block at BLOCK_THRESHOLD and above.
 */
export const BLOCK_THRESHOLD = 4

export function spamScore(opts: {
  name?: string
  email?: string
  company?: string
  texts: string[] // free-text fields (message / description / requirements)
}): { score: number; reasons: string[] } {
  const reasons: string[] = []
  let score = 0

  const name = (opts.name || "").trim()
  const email = (opts.email || "").trim().toLowerCase()
  const company = (opts.company || "").trim()
  const texts = opts.texts.map((t) => (t || "").trim()).filter(Boolean)
  const allText = texts.join("\n")

  // A free-text field with no letters at all (e.g. just a phone number).
  if (texts.some((t) => !/[a-z]/i.test(t))) {
    score += 3
    reasons.push("message-has-no-letters")
  }

  // Gmail "dot trick": many dots in the local part route to one inbox.
  const local = email.split("@")[0] || ""
  if ((local.match(/\./g) || []).length >= 4) {
    score += 2
    reasons.push("email-dot-trick")
  }

  // Disposable / throwaway email domain.
  const domain = email.split("@")[1] || ""
  if (DISPOSABLE_DOMAINS.has(domain)) {
    score += 3
    reasons.push("disposable-email")
  }

  // Link floods in the message body.
  const links = urlCount(allText)
  if (links >= 5) {
    score += 3
    reasons.push("many-links")
  } else if (links >= 2) {
    score += 2
    reasons.push("multiple-links")
  }

  // A real person's name or company never contains a URL.
  if (looksLikeLink(name) || looksLikeLink(company)) {
    score += 3
    reasons.push("url-in-name-or-company")
  }

  // BBCode / anchor-tag injection attempts anywhere.
  if (/\[url=|<a\s|href\s*=/i.test(allText)) {
    score += 3
    reasons.push("markup-injection")
  }

  return { score, reasons }
}

// -- Cloudflare Turnstile verification ----------------------------------------
// Enforced only when TURNSTILE_SECRET_KEY is set. Returns:
//   "ok"       verified, or not configured (nothing to enforce)
//   "failed"   configured but the token is missing/invalid
export async function verifyTurnstile(
  token: unknown,
  ip: string,
): Promise<"ok" | "failed"> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return "ok" // not configured yet -> do not enforce

  if (typeof token !== "string" || token.trim() === "") return "failed"

  try {
    const form = new URLSearchParams()
    form.append("secret", secret)
    form.append("response", token)
    if (ip && ip !== "unknown") form.append("remoteip", ip)

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body: form },
    )
    const data = (await res.json()) as { success?: boolean }
    return data.success ? "ok" : "failed"
  } catch (err) {
    console.error("Turnstile verify error:", err)
    // Fail open on network/Cloudflare outage so real users are not blocked.
    return "ok"
  }
}
