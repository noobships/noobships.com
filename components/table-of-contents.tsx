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

function TableOfContents({
  items,
  size = "home",
  className,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = React.useState(items[0]?.id ?? "")

  React.useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const updateActive = () => {
      const scrollTop = window.scrollY
      const offset = 140
      let current = elements[0].id

      for (const el of elements) {
        const top = el.getBoundingClientRect().top + scrollTop
        if (scrollTop + offset >= top) {
          current = el.id
        }
      }

      // Snap to last section when scrolled to bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = elements[elements.length - 1].id
      }

      setActiveId(current)
    }

    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    window.addEventListener("resize", updateActive, { passive: true })
    return () => {
      window.removeEventListener("scroll", updateActive)
      window.removeEventListener("resize", updateActive)
    }
  }, [items])

  return (
    <nav
      aria-label="Table of contents"
      className={cn("sticky top-[calc(var(--header-height)+2rem)]", className)}
    >
      <ul className="relative border-s border-line">
        {items.map((item) => {
          const isActive = activeId === item.id
          return (
            <li key={item.id} className="relative">
              {isActive ? (
                <motion.span
                  layoutId={`toc-indicator-${size}`}
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  aria-hidden="true"
                  className="absolute inset-y-1 -start-px w-[2px] bg-foreground"
                />
              ) : null}

              <a
                href={`#${item.id}`}
                onClick={(event) => {
                  const target = document.getElementById(item.id)
                  if (!target) return
                  event.preventDefault()
                  setActiveId(item.id)
                  target.scrollIntoView({ behavior: "smooth", block: "start" })
                  window.history.replaceState(null, "", `#${item.id}`)
                }}
                className={cn(
                  "block ps-4 transition-colors",
                  size === "home"
                    ? "py-2 text-[15px] tracking-[-0.01em]"
                    : "py-1.5 text-[13px]",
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
  return (
    <nav
      aria-label="Sections"
      className="no-scrollbar flex items-center gap-4 overflow-x-auto border-b border-line px-5 py-2.5 text-xs text-muted-foreground min-[920px]:hidden"
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="shrink-0 whitespace-nowrap transition-colors hover:text-foreground"
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export { TableOfContents, MobileTocBar }
