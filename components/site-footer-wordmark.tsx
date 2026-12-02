"use client"

import * as React from "react"

import { SITE_CONFIG } from "@/config/site"

function SiteFooterWordmark() {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null)

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    })
  }

  return (
    <div className="select-none overflow-hidden px-5 pt-8 pb-24 sm:px-7 sm:pt-10">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPos(null)}
        className="relative flex justify-center"
      >
        {/* Base architectural outline wordmark */}
        <span
          aria-hidden="true"
          className="block w-full text-center text-[clamp(3.6rem,13.5vw,7.4rem)] font-medium tracking-[-0.055em] leading-[0.86] text-transparent [-webkit-text-stroke:1px_color-mix(in_oklab,var(--foreground)_16%,transparent)]"
        >
          {SITE_CONFIG.handle}
        </span>

        {/* Interactive monochrome spotlight fill */}
        <span
          aria-hidden="true"
          style={{
            opacity: pos ? 1 : 0,
            maskImage: pos
              ? `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, black 0%, transparent 100%)`
              : "none",
            WebkitMaskImage: pos
              ? `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, black 0%, transparent 100%)`
              : "none",
          }}
          className="pointer-events-none absolute inset-0 block w-full text-center text-[clamp(3.6rem,13.5vw,7.4rem)] font-medium tracking-[-0.055em] leading-[0.86] text-foreground transition-opacity duration-300"
        >
          {SITE_CONFIG.handle}
        </span>
      </div>
    </div>
  )
}

export { SiteFooterWordmark }
