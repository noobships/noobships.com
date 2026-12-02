"use client"

import * as React from "react"
import { cn } from "cn"
import { motion } from "motion/react"

export interface TocItem {
  id: string
  label: string
}

interface TableOfContentsProps {
  items: readonly TocItem[]
  size?: "home" | "article"
  className?: string
}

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
  const [activeId, setActiveId] = React.useState(items[0]?.id ?? "")
  const activeIdRef = React.useRef(activeId)
  const lockRef = React.useRef<{
    id: string
    targetY: number
    timeoutId: number | null
  } | null>(null)
  const rafRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    activeIdRef.current = activeId
  }, [activeId])

  const clearLock = React.useCallback(() => {
    const lock = lockRef.current
    if (!lock) return
    if (lock.timeoutId !== null) {
      window.clearTimeout(lock.timeoutId)
    }
    lockRef.current = null
  }, [])

  React.useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const computeActive = () => {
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

      if (current !== activeIdRef.current) {
        activeIdRef.current = current
        setActiveId(current)
      }
    }

    const onScroll = () => {
      if (lockRef.current) return
      if (rafRef.current !== null) return
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null
        computeActive()
      })
    }

    const onScrollEnd = () => {
      if (!lockRef.current) return
      clearLock()
    }

    const onUserInterrupt = () => {
      if (!lockRef.current) return
      clearLock()
      computeActive()
    }

    computeActive()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("scrollend", onScrollEnd, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    window.addEventListener("wheel", onUserInterrupt, { passive: true })
    window.addEventListener("touchstart", onUserInterrupt, { passive: true })

    return () => {
      clearLock()
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("scrollend", onScrollEnd)
      window.removeEventListener("resize", onScroll)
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

      const targetY = getTargetScrollTop(target)
      const distance = Math.abs(window.scrollY - targetY)

      activeIdRef.current = itemId
      setActiveId(itemId)
      window.history.replaceState(null, "", `#${itemId}`)

      if (distance < 2) return

      const fallbackMs = Math.min(1100, Math.max(450, Math.round(distance * 0.45)))
      const timeoutId = window.setTimeout(() => {
        lockRef.current = null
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
    [clearLock]
  )

  return { activeId, scrollToItem }
}

function TableOfContents({
  items,
  size = "home",
  className,
}: TableOfContentsProps) {
  const { activeId, scrollToItem } = useTocScrollSpy(items)

  return (
    <nav
      aria-label="Table of contents"
      className={cn(
        "sticky top-[calc(var(--header-height)+2rem)] w-40 self-start xl:w-44",
        className
      )}
    >
      <p
        className={cn(
          "mb-2.5 ps-3.5 text-[11px] font-medium tracking-[0.06em] uppercase text-muted-foreground/75",
          size === "home" ? "block" : "hidden"
        )}
      >
        On this page
      </p>

      <ul className="relative space-y-0.5">
        {items.map((item) => {
          const isActive = activeId === item.id
          return (
            <li key={item.id} className="relative">
              {isActive ? (
                <motion.span
                  layoutId={`toc-indicator-${size}`}
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  aria-hidden="true"
                  className="absolute inset-y-1.5 start-0 w-[2px] rounded-full bg-foreground"
                />
              ) : null}

              <a
                href={`#${item.id}`}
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

function MobileTocBar({ items }: { items: readonly TocItem[] }) {
  const { activeId, scrollToItem } = useTocScrollSpy(items)

  return (
    <nav
      aria-label="Sections"
      className="no-scrollbar sticky top-(--header-height) z-20 flex items-center gap-4 overflow-x-auto border-b border-line bg-background/92 px-5 py-2.5 text-[13px] backdrop-blur-md min-[1160px]:hidden sm:px-7"
    >
      {items.map((item) => {
        const isActive = activeId === item.id
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? "location" : undefined}
            onClick={(event) => scrollToItem(event, item.id)}
            className={cn(
              "shrink-0 whitespace-nowrap transition-colors",
              isActive
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}

export { TableOfContents, MobileTocBar }
