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
        strokeWidth="1.8"
        strokeLinecap="round"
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
    <header className="sticky top-0 z-30 h-(--header-height) w-full border-b border-line bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid h-full w-full max-w-[1020px] grid-cols-1 min-[920px]:grid-cols-[208px_1fr]">
        <div className="hidden items-center border-s border-line px-6 min-[920px]:flex">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-75"
          >
            <BrandMark />
            <span className="font-mono text-[13px]">{SITE_CONFIG.handle}</span>
          </Link>
        </div>

        <div className="flex h-full items-center justify-between border-x border-line px-5 sm:px-7">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium tracking-tight text-foreground min-[920px]:invisible"
          >
            <BrandMark />
            <span className="font-mono text-[13px]">{SITE_CONFIG.handle}</span>
          </Link>

          <div className="flex items-center gap-1">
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

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ms-1 inline-flex h-7 items-center gap-1 border border-line px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
