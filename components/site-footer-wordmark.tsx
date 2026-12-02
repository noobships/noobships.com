"use client"

import * as React from "react"
import { cn } from "cn"

import { SITE_CONFIG } from "@/config/site"

function SiteFooterWordmark() {
  const [atBottom, setAtBottom] = React.useState(false)

  React.useEffect(() => {
    let rafId: number | null = null

    const checkBottom = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const reachedBottom =
        scrollable > 80 && window.scrollY >= scrollable - 24
      setAtBottom((prev) => (prev === reachedBottom ? prev : reachedBottom))
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        checkBottom()
      })
    }

    checkBottom()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div className="select-none overflow-hidden px-5 pt-8 pb-24 sm:px-7 sm:pt-10">
      <p
        aria-hidden="true"
        className={cn(
          "cursor-default text-center text-[clamp(3.6rem,13.5vw,7.4rem)] font-medium tracking-[-0.055em] leading-[0.86] transition-[color,-webkit-text-stroke-color] duration-500 ease-out",
          atBottom
            ? "text-foreground [-webkit-text-stroke:1.25px_var(--foreground)]"
            : "text-transparent [-webkit-text-stroke:1.25px_color-mix(in_oklab,var(--foreground)_26%,transparent)] hover:text-foreground hover:[-webkit-text-stroke:1.25px_var(--foreground)]"
        )}
      >
        {SITE_CONFIG.handle}
      </p>
    </div>
  )
}

export { SiteFooterWordmark }
