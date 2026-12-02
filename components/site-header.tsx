"use client"

import * as React from "react"
import Link from "next/link"
import { Moon, Sun, Volume2, VolumeX } from "lucide-react"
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
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4.5 shrink-0"
    >
      <path
        d="M2.5 14C6.5 13.5 10.5 10.5 14.5 3.5"
        className="stroke-foreground"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M10.5 3.5H14.5V7.5"
        className="stroke-foreground"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
    <header className="sticky top-0 z-30 h-(--header-height) w-full bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[700px] items-center justify-between px-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-75"
        >
          <BrandMark />
          <span className="font-mono text-[13px]">{SITE_CONFIG.handle}</span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-5">
          <nav aria-label="Primary" className="hidden items-center gap-5 sm:flex">
            {SITE_CONFIG.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-0.5">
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
          </div>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
