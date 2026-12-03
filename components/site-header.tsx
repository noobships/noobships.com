"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Moon, Sun, Volume2, VolumeX } from "lucide-react"
import { motion, useScroll, useSpring } from "motion/react"
import { useTheme } from "next-themes"

import { SITE_CONFIG } from "@/config/site"
import { AgentOrb } from "@/components/agent/agent-orb"
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/brand-icons"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const DETAIL_PAGE_PATTERN = /^\/(writing|projects)\/[^/]+$/

function ReadingProgressBar() {
  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: progressScaleX }}
      className="pointer-events-none absolute inset-x-0 -bottom-px h-[1.5px] origin-left bg-foreground"
    />
  )
}

function SiteHeader() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const { enabled: soundEnabled, toggleEnabled, play } = useAppSound()
  const showReadingProgress = DETAIL_PAGE_PATTERN.test(pathname ?? "")

  const handleToggleTheme = () => {
    play("toggle")
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-30 h-(--header-height) w-full border-b border-line bg-background/90 backdrop-blur-md"
    >
      <div className="relative mx-auto flex h-full w-full max-w-[768px] items-center justify-between gap-4 border-x border-line px-5 sm:px-7">
        <Link
          href="/"
          transitionTypes={pathname === "/" ? undefined : ["nav-back"]}
          className="text-[16px] font-bold tracking-[-0.035em] text-foreground transition-opacity hover:opacity-75"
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
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("noobships:open-agent"))
                  }}
                  aria-label="Open Agent"
                />
              }
            >
              <AgentOrb size={18} />
            </TooltipTrigger>
            <TooltipContent>
              <span>Agent</span>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </TooltipContent>
          </Tooltip>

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

        {showReadingProgress ? <ReadingProgressBar key={pathname} /> : null}
      </div>
    </header>
  )
}

export { SiteHeader }
