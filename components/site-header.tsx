"use client"

import * as React from "react"
import Link from "next/link"
import { Moon, Sun, Volume2, VolumeX } from "lucide-react"
import { useTheme } from "next-themes"

import { SITE_CONFIG } from "@/config/site"
import { GitHubIcon, XIcon } from "@/components/brand-icons"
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
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4.5 shrink-0"
    >
      <path
        d="M2.5 14.5C7 14.2 11.5 11.5 14.5 3.5"
        className="stroke-foreground"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="14.5" cy="3.5" r="1.4" className="fill-foreground" />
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
    <header className="sticky top-0 z-30 h-(--header-height) w-full border-b border-line bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[768px] items-center justify-between gap-4 border-x border-line px-5 sm:px-7">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-foreground transition-opacity hover:opacity-75"
        >
          <BrandMark />
          <span>{SITE_CONFIG.handle}</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 pe-2 text-[13.5px] font-medium text-muted-foreground sm:flex"
          >
            {SITE_CONFIG.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span
            aria-hidden="true"
            className="mx-1 hidden h-4 w-px bg-line sm:block"
          />

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  data-sound="custom"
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
                  data-sound="custom"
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

          <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-line" />

          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={SITE_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="inline-flex size-7 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
                />
              }
            >
              <XIcon className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent>{SITE_CONFIG.xHandle}</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex size-7 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
                />
              }
            >
              <GitHubIcon className="size-4" />
            </TooltipTrigger>
            <TooltipContent>GitHub (@{SITE_CONFIG.handle})</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
