"use client"

import Image, { type StaticImageData } from "next/image"
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from "lucide-react"

export type Shot = {
  src: StaticImageData
  alt: string
  caption?: string
  url?: string
  kind?: "browser" | "phone" | "plain"
}

type Ctx = { shots: Shot[]; open: (i: number) => void }
const GalleryCtx = createContext<Ctx | null>(null)

// ---------------------------------------------------------------------------
// Provider + lightbox
// ---------------------------------------------------------------------------
export function Gallery({
  shots,
  children,
}: {
  shots: Shot[]
  children: React.ReactNode
}) {
  const [idx, setIdx] = useState<number | null>(null)
  const [zoom, setZoom] = useState(false)

  const close = useCallback(() => {
    setIdx(null)
    setZoom(false)
  }, [])

  const go = useCallback(
    (d: number) => {
      setZoom(false)
      setIdx((i) => (i === null ? i : (i + d + shots.length) % shots.length))
    },
    [shots.length],
  )

  useEffect(() => {
    if (idx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      else if (e.key === "ArrowRight") go(1)
      else if (e.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [idx, go, close])

  const cur = idx === null ? null : shots[idx]

  return (
    <GalleryCtx.Provider value={{ shots, open: setIdx }}>
      {children}
      {cur ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={cur.alt}
          className="fixed inset-0 z-[120] flex flex-col bg-black/92 backdrop-blur-sm"
          onClick={close}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between gap-4 px-4 py-3 text-white/90 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase">
              {idx! + 1} / {shots.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => !z)}
                aria-label={zoom ? "Zoom out" : "Zoom in"}
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                {zoom ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div
            className={`relative flex flex-1 items-center justify-center ${
              zoom ? "overflow-auto" : "overflow-hidden"
            } px-2 sm:px-16`}
            onClick={(e) => e.stopPropagation()}
          >
            {shots.length > 1 ? (
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous"
                className="absolute left-2 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:bg-black/70 sm:left-4"
              >
                <ChevronLeft className="size-5" />
              </button>
            ) : null}

            <Image
              key={idx}
              src={cur.src}
              alt={cur.alt}
              quality={90}
              placeholder="blur"
              sizes="100vw"
              onClick={() => setZoom((z) => !z)}
              className={
                zoom
                  ? "h-auto w-auto max-w-none cursor-zoom-out rounded-md"
                  : "max-h-[82vh] w-auto max-w-[92vw] cursor-zoom-in rounded-md object-contain shadow-2xl"
              }
            />

            {shots.length > 1 ? (
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next"
                className="absolute right-2 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:bg-black/70 sm:right-4"
              >
                <ChevronRight className="size-5" />
              </button>
            ) : null}
          </div>

          {/* Caption */}
          {cur.caption ? (
            <div
              className="px-6 py-4 text-center text-sm text-white/80"
              onClick={(e) => e.stopPropagation()}
            >
              {cur.caption}
            </div>
          ) : null}
        </div>
      ) : null}
    </GalleryCtx.Provider>
  )
}

// ---------------------------------------------------------------------------
// Clickable thumbnails (uniform aspect per type)
// ---------------------------------------------------------------------------
function useShot(index: number) {
  const ctx = useContext(GalleryCtx)
  if (!ctx) throw new Error("GalleryShot must be used inside <Gallery>")
  return { shot: ctx.shots[index], open: () => ctx.open(index) }
}

// Desktop / web screenshot in a browser chrome. All instances share a 16:10
// top-cropped thumbnail so grids stay perfectly aligned.
export function BrowserShot({
  index,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 560px",
  className = "",
}: {
  index: number
  priority?: boolean
  sizes?: string
  className?: string
}) {
  const { shot, open } = useShot(index)
  return (
    <figure className={`flex flex-col ${className}`}>
      <button
        type="button"
        onClick={open}
        className="group block cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card text-left shadow-[0_12px_44px_rgba(12,30,69,0.10)] transition-shadow hover:shadow-[0_18px_54px_rgba(12,30,69,0.16)]"
      >
        <span className="flex items-center gap-3 border-b border-border bg-background/70 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
          </span>
          {shot.url ? (
            <span className="truncate rounded-md bg-muted/60 px-3 py-1 font-mono text-[11px] text-muted-foreground">
              {shot.url}
            </span>
          ) : null}
        </span>
        <span className="relative block aspect-[16/10] w-full overflow-hidden">
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            priority={priority}
            quality={90}
            placeholder="blur"
            sizes={sizes}
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </span>
      </button>
      {shot.caption ? (
        <figcaption className="px-1 pt-3 text-sm font-medium text-muted-foreground">
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

// Portrait native-app screenshot in a phone bezel. All phones share one ratio.
export function PhoneShot({
  index,
  className = "",
}: {
  index: number
  className?: string
}) {
  const { shot, open } = useShot(index)
  return (
    <figure className={`flex flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={open}
        className="group mx-auto block w-full max-w-[240px] cursor-zoom-in rounded-[2.2rem] bg-foreground p-2.5 shadow-[0_18px_50px_rgba(12,30,69,0.20)] ring-1 ring-black/5 transition-transform hover:-translate-y-1"
      >
        <span className="flex justify-center pt-1 pb-2">
          <span className="h-1.5 w-12 rounded-full bg-background/25" />
        </span>
        <span className="relative block aspect-[1170/2532] w-full overflow-hidden rounded-[1.5rem] bg-background">
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            quality={92}
            placeholder="blur"
            sizes="240px"
            className="object-cover object-top"
          />
        </span>
      </button>
      {shot.caption ? (
        <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

// Plain portrait screenshot (e.g. responsive mobile web, no hardware bezel).
export function PlainShot({
  index,
  className = "",
}: {
  index: number
  className?: string
}) {
  const { shot, open } = useShot(index)
  return (
    <figure className={`flex w-[160px] flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={open}
        className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border shadow-[0_12px_36px_rgba(12,30,69,0.12)] transition-transform hover:-translate-y-1"
      >
        <span className="relative block aspect-[1170/2532] w-full overflow-hidden bg-background">
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            quality={92}
            placeholder="blur"
            sizes="160px"
            className="object-cover object-top"
          />
        </span>
      </button>
      {shot.caption ? (
        <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
