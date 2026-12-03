"use client"

import * as React from "react"
import { cn } from "cn"
import { motion } from "motion/react"

import { useAppSound } from "@/components/sound-provider"

export interface TocItem {
  id: string
  label: string
}

interface TableOfContentsProps {
  items: readonly TocItem[]
  size?: "home" | "article"
  className?: string
}

type SyncSource = "init" | "scroll" | "resize"

const DETENT_COOLDOWN_MS = 75
const MOUNT_SETTLE_MS = 260
const SCROLL_END_SETTLE_MS = 180

function getTargetScrollTop(target: HTMLElement): number {
  const scrollMarginTop = Number.parseFloat(
    window.getComputedStyle(target).scrollMarginTop || "0"
  )
  const offset = Number.isFinite(scrollMarginTop) ? scrollMarginTop : 84
  const rawTop = target.getBoundingClientRect().top + window.scrollY - offset
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  )
  return Math.max(0, Math.min(maxScroll, rawTop))
}

function useTocScrollSpy(items: readonly TocItem[]) {
  const { play } = useAppSound()
  const initialId = items[0]?.id ?? ""
  const [activeId, setActiveId] = React.useState(initialId)
  const activeIdRef = React.useRef(initialId)
  const hasInitializedRef = React.useRef(false)
  const suppressDetentUntilRef = React.useRef(0)
  const lastDetentAtRef = React.useRef(0)
  const lockRef = React.useRef<{
    id: string
    targetY: number
    timeoutId: number | null
  } | null>(null)
  const rafRef = React.useRef<number | null>(null)

  const clearLock = React.useCallback(() => {
    const lock = lockRef.current
    if (!lock) return
    if (lock.timeoutId !== null) {
      window.clearTimeout(lock.timeoutId)
    }
    lockRef.current = null
  }, [])

  const syncActiveId = React.useEffectEvent(
    (nextId: string, source: SyncSource) => {
      if (nextId === activeIdRef.current) return

      activeIdRef.current = nextId
      setActiveId(nextId)

      if (source !== "scroll" || !hasInitializedRef.current) return

      const now = performance.now()
      if (now < suppressDetentUntilRef.current) return
      if (now - lastDetentAtRef.current < DETENT_COOLDOWN_MS) return

      lastDetentAtRef.current = now
      play("detent")
    }
  )

  React.useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    hasInitializedRef.current = false
    suppressDetentUntilRef.current = performance.now() + MOUNT_SETTLE_MS

    const computeActive = (source: SyncSource) => {
      if (lockRef.current) return

      const scrollTop = window.scrollY
      const spyOffset = window.innerWidth >= 1160 ? 132 : 168
      let current = elements[0].id

      for (const el of elements) {
        const top = el.getBoundingClientRect().top + scrollTop
        if (scrollTop + spyOffset >= top) {
          current = el.id
        }
      }

      if (
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 28
      ) {
        current = elements[elements.length - 1].id
      }

      syncActiveId(current, source)
    }

    const scheduleCompute = (source: SyncSource) => {
      if (lockRef.current) return
      if (rafRef.current !== null) return
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null
        computeActive(source)
      })
    }

    const onScroll = () => scheduleCompute("scroll")
    const onResize = () => scheduleCompute("resize")

    const onScrollEnd = () => {
      if (!lockRef.current) return
      clearLock()
      suppressDetentUntilRef.current = performance.now() + SCROLL_END_SETTLE_MS
    }

    const onUserInterrupt = () => {
      if (!lockRef.current) return
      clearLock()
      suppressDetentUntilRef.current = 0
      computeActive("scroll")
    }

    computeActive("init")
    hasInitializedRef.current = true

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("scrollend", onScrollEnd, { passive: true })
    window.addEventListener("resize", onResize, { passive: true })
    window.addEventListener("wheel", onUserInterrupt, { passive: true })
    window.addEventListener("touchstart", onUserInterrupt, { passive: true })

    return () => {
      hasInitializedRef.current = false
      clearLock()
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("scrollend", onScrollEnd)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("wheel", onUserInterrupt)
      window.removeEventListener("touchstart", onUserInterrupt)
    }
  }, [clearLock, items])

  const scrollToItem = React.useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, itemId: string) => {
      const target = document.getElementById(itemId)
      if (!target) return

      event.preventDefault()
      clearLock()
      play("click")

      const targetY = getTargetScrollTop(target)
      const distance = Math.abs(window.scrollY - targetY)

      activeIdRef.current = itemId
      setActiveId(itemId)
      window.history.replaceState(null, "", `#${itemId}`)

      if (distance < 2) return

      const fallbackMs = Math.min(
        1400,
        Math.max(500, Math.round(distance * 0.55))
      )
      const timeoutId = window.setTimeout(() => {
        lockRef.current = null
        suppressDetentUntilRef.current =
          performance.now() + SCROLL_END_SETTLE_MS
      }, fallbackMs)

      lockRef.current = {
        id: itemId,
        targetY,
        timeoutId,
      }

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      })
    },
    [clearLock, play]
  )

  return { activeId, scrollToItem }
}

function TableOfContents({
  items,
  size = "home",
  className,
}: TableOfContentsProps) {
  const instanceId = React.useId()
  const { activeId, scrollToItem } = useTocScrollSpy(items)

  return (
    <nav
      aria-label="Table of contents"
      className={cn(
        "sticky top-[calc(var(--header-height)+2rem)] w-40 self-start xl:w-44",
        className
      )}
    >
      <ul className="relative space-y-0.5">
        {items.map((item) => {
          const isActive = activeId === item.id
          return (
            <li key={item.id} className="relative">
              {isActive ? (
                <motion.span
                  layoutId={`toc-indicator-${size}-${instanceId}`}
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  aria-hidden="true"
                  className="absolute inset-y-1.5 start-0 w-[2px] rounded-full bg-foreground"
                />
              ) : null}

              <a
                href={`#${item.id}`}
                data-sound="custom"
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => scrollToItem(event, item.id)}
                className={cn(
                  "block ps-3.5 leading-snug transition-colors",
                  size === "home"
                    ? "py-1.5 text-[14.5px] tracking-[-0.01em]"
                    : "py-1 text-[13px]",
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { TableOfContents }
