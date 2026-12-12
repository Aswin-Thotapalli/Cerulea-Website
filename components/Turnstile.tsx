"use client"

import Script from "next/script"
import { useEffect, useRef, useState } from "react"

// Cloudflare Turnstile is OPTIONAL: the widget only renders when
// NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. Until then this component renders
// nothing and the form submits without a token (the server also skips
// enforcement unless TURNSTILE_SECRET_KEY is set).

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

type RenderOptions = {
  sitekey: string
  callback: (token: string) => void
  "error-callback"?: () => void
  "expired-callback"?: () => void
  theme?: "light" | "dark" | "auto"
}

type TurnstileApi = {
  render: (el: HTMLElement, opts: RenderOptions) => string
  reset: (id?: string) => void
  remove: (id: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

export default function Turnstile({
  onToken,
  resetKey = 0,
}: {
  onToken: (token: string) => void
  resetKey?: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const onTokenRef = useRef(onToken)
  const [scriptReady, setScriptReady] = useState(false)

  // Keep the latest callback without re-running the render-widget effect.
  useEffect(() => {
    onTokenRef.current = onToken
  }, [onToken])

  useEffect(() => {
    if (!SITE_KEY || !scriptReady) return
    const el = containerRef.current
    if (!el || !window.turnstile || widgetId.current !== null) return

    widgetId.current = window.turnstile.render(el, {
      sitekey: SITE_KEY,
      theme: "light",
      callback: (token) => onTokenRef.current(token),
      "error-callback": () => onTokenRef.current(""),
      "expired-callback": () => onTokenRef.current(""),
    })

    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current)
        widgetId.current = null
      }
    }
  }, [scriptReady])

  // Reset the widget after a successful submit (tokens are single-use).
  useEffect(() => {
    if (resetKey > 0 && widgetId.current && window.turnstile) {
      window.turnstile.reset(widgetId.current)
      onTokenRef.current("")
    }
  }, [resetKey])

  if (!SITE_KEY) return null

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
      />
      <div ref={containerRef} />
    </>
  )
}
