"use client"

import * as React from "react"
import Link from "next/link"
import { Moon, Sun, Volume2, VolumeX } from "lucide-react"
import { useTheme } from "next-themes"

import { SITE_CONFIG } from "@/config/site"
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/brand-icons"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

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
          className="text-[15px] font-medium tracking-[-0.02em] text-foreground transition-opacity hover:opacity-75"
        >
          {SITE_CONFIG.handle}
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

          <span aria-hidden="true" className="mx-1 h-4 w-px bg-line" />

          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={SITE_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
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
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex size-7 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
                />
              }
            >
              <LinkedInIcon className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent>LinkedIn</TooltipContent>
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
            <TooltipContent>GitHub</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
