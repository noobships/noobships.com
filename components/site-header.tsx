"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight, Moon, Sun, Volume2, VolumeX } from "lucide-react"
import { useTheme } from "next-themes"

import { SITE_CONFIG } from "@/config/site"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function BrandMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="18"
        height="18"
        rx="3.5"
        className="stroke-border"
        strokeWidth="1.25"
      />
      <path
        d="M4.75 13.5L8.75 9.5L11.25 11.25L15.25 6.25"
        className="stroke-foreground"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15.25" cy="6.25" r="1.25" className="fill-foreground" />
    </svg>
  )
}

function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme()
  const { enabled: soundEnabled, toggleEnabled, play } = useAppSound()

  const handleToggleTheme = () => {
    play("toggle")
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header className="sticky top-0 z-40 h-(--header-height) w-full bg-background/90 backdrop-blur-md">
      <div className="screen-line-bottom mx-auto flex h-full w-full max-w-3xl items-center justify-between border-x border-line px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            onClick={() => play("click")}
            className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-80"
          >
            <BrandMark />
            <span className="font-mono text-[13px] font-medium tracking-tight">
              {SITE_CONFIG.handle}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 sm:flex"
          >
            {SITE_CONFIG.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => play("click")}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={toggleEnabled}
                  aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
                  aria-pressed={soundEnabled}
                />
              }
            >
              {soundEnabled ? (
                <Volume2 className="size-4" />
              ) : (
                <VolumeX className="size-4 text-muted-foreground" />
              )}
            </TooltipTrigger>
            <TooltipContent>
              {soundEnabled ? "Sound on" : "Sound muted"}
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={handleToggleTheme}
                  aria-label="Toggle color theme"
                />
              }
            >
              <Sun className="size-4 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute size-4 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
            </TooltipTrigger>
            <TooltipContent>
              <span>Theme</span>
              <Kbd>D</Kbd>
            </TooltipContent>
          </Tooltip>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play("click")}
            className="ms-1 inline-flex h-7 items-center gap-1 rounded-md border border-border px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            <span>GitHub</span>
            <ArrowUpRight className="size-3.5 text-muted-foreground" />
          </a>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
