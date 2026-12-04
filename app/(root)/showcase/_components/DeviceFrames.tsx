import Image, { type StaticImageData } from "next/image"
import React from "react"

type Shot = { src: StaticImageData; alt: string; caption?: string }

// Desktop / web-app screenshot shown inside a subtle browser chrome.
export function BrowserFrame({
  src,
  alt,
  caption,
  url,
  priority = false,
  className = "",
}: Shot & { url?: string; priority?: boolean; className?: string }) {
  return (
    <figure
      className={`overflow-hidden rounded-xl border border-border bg-card shadow-[0_12px_44px_rgba(12,30,69,0.10)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-border bg-background/70 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-muted-foreground/25" />
          <span className="size-2.5 rounded-full bg-muted-foreground/25" />
          <span className="size-2.5 rounded-full bg-muted-foreground/25" />
        </span>
        {url ? (
          <span className="truncate rounded-md bg-muted/60 px-3 py-1 font-mono text-[11px] text-muted-foreground">
            {url}
          </span>
        ) : null}
      </div>
      <Image
        src={src}
        alt={alt}
        placeholder="blur"
        priority={priority}
        sizes="(max-width: 768px) 100vw, 900px"
        className="h-auto w-full"
      />
      {caption ? (
        <figcaption className="border-t border-border bg-card px-4 py-3 text-sm font-medium text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

// Portrait native-app screenshot shown inside a phone-shaped bezel.
export function PhoneFrame({
  src,
  alt,
  caption,
  className = "",
}: Shot & { className?: string }) {
  return (
    <figure className={`flex flex-col items-center ${className}`}>
      <div className="mx-auto w-full max-w-[248px] rounded-[2.2rem] bg-foreground p-2.5 shadow-[0_18px_50px_rgba(12,30,69,0.20)] ring-1 ring-black/5">
        <div className="flex justify-center pt-1 pb-2">
          <span className="h-1.5 w-12 rounded-full bg-background/25" />
        </div>
        <div className="overflow-hidden rounded-[1.5rem] bg-background">
          <Image
            src={src}
            alt={alt}
            placeholder="blur"
            sizes="248px"
            className="h-auto w-full"
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
