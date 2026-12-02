"use client"

import * as React from "react"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Check,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
} from "lucide-react"
import { TextMorph } from "torph/react"

import { SITE_CONFIG } from "@/config/site"
import { BIO_PARAGRAPHS, TAGLINES } from "@/data/profile"
import { SectionBlock } from "@/components/rail-shell"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

function LiveKarachiTime() {
  const [now, setNow] = React.useState<{
    hours: number
    minutes: number
    period: string
  } | null>(null)

  React.useEffect(() => {
    const update = () => {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: SITE_CONFIG.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).formatToParts(new Date())

      const hours = Number(parts.find((p) => p.type === "hour")?.value ?? 0)
      const minutes = Number(parts.find((p) => p.type === "minute")?.value ?? 0)
      const period = parts.find((p) => p.type === "dayPeriod")?.value ?? "PM"
      setNow({ hours, minutes, period })
    }

    update()
    const timer = window.setInterval(update, 15_000)
    return () => window.clearInterval(timer)
  }, [])

  if (!now) {
    return (
      <span className="font-mono text-[13px] text-foreground">PKT (UTC+5)</span>
    )
  }

  return (
    <span className="inline-flex items-baseline gap-0.5 font-mono text-[13px] text-foreground tabular-nums">
      <RollingNumber value={now.hours} format={{ minimumIntegerDigits: 2 }} />
      <span className="text-muted-foreground">:</span>
      <RollingNumber value={now.minutes} format={{ minimumIntegerDigits: 2 }} />
      <span className="ms-1.5 text-muted-foreground">{now.period} PKT</span>
    </span>
  )
}

function ProfileHeader() {
  const { play } = useAppSound()
  const [taglineIndex, setTaglineIndex] = React.useState(0)
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % TAGLINES.length)
    }, 3800)
    return () => window.clearInterval(interval)
  }, [])

  const handleCycleTagline = () => {
    setTaglineIndex((prev) => (prev + 1) % TAGLINES.length)
  }

  const handleCopyEmail = async () => {
    play("toggle")
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <SectionBlock>
      {/* Avatar + Name row overlapping cover hairline */}
      <div className="flex flex-col gap-4 border-b border-line px-5 pb-5 sm:flex-row sm:items-end sm:gap-5 sm:px-7">
        <div className="-mt-11 shrink-0 sm:-mt-12">
          <div className="size-22 overflow-hidden rounded-full border border-line bg-background p-1 sm:size-24">
            {/* Live GitHub avatar URL so updating photo on GitHub auto-updates the portfolio */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE_CONFIG.githubAvatarUrl}
              alt={SITE_CONFIG.name}
              width={96}
              height={96}
              decoding="async"
              fetchPriority="high"
              className="size-full rounded-full object-cover grayscale transition-[filter] duration-300 hover:grayscale-0"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-1 pt-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[26px]">
              {SITE_CONFIG.name}
            </h1>
            <BadgeCheck
              className="size-4.5 shrink-0 text-foreground"
              aria-label="Verified"
            />
          </div>

          <button
            type="button"
            onClick={handleCycleTagline}
            className="block text-start text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <TextMorph>{TAGLINES[taglineIndex]}</TextMorph>
          </button>
        </div>
      </div>

      {/* Structured 2x2 icon-backed info grid (pure bg-background, zero grey fills) */}
      <div className="grid grid-cols-1 divide-y divide-line border-b border-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="divide-y divide-line">
          <div className="flex items-center gap-3 px-5 py-3 text-sm sm:px-7">
            <Briefcase className="size-4 shrink-0 text-muted-foreground" />
            <span className="text-foreground">
              Founder at{" "}
              <a
                href="https://reacherx.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-medium"
              >
                ReacherX
              </a>
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 px-5 py-3 text-sm sm:px-7">
            <div className="flex min-w-0 items-center gap-3">
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="link-underline truncate font-mono text-[13px] text-foreground"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <Button
              variant="ghost"
              size="icon-xs"
              data-sound="custom"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? (
                <Check className="size-3.5 text-foreground" />
              ) : (
                <Copy className="size-3.5 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>

        <div className="divide-y divide-line">
          <div className="flex items-center gap-3 px-5 py-3 text-sm sm:px-7">
            <MapPin className="size-4 shrink-0 text-muted-foreground" />
            <span className="text-foreground">{SITE_CONFIG.location}</span>
          </div>

          <div className="flex items-center gap-3 px-5 py-3 text-sm sm:px-7">
            <Clock className="size-4 shrink-0 text-muted-foreground" />
            <LiveKarachiTime />
          </div>
        </div>
      </div>

      {/* Bio + Icon-led social row */}
      <div className="space-y-5 px-5 py-6 sm:px-7">
        <div className="space-y-3 text-[15px] leading-[1.7] text-foreground/85">
          {BIO_PARAGRAPHS.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "text-foreground" : ""}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
          {[
            { label: "GitHub", href: SITE_CONFIG.githubUrl, icon: GitHubIcon },
            {
              label: "LinkedIn",
              href: SITE_CONFIG.linkedinUrl,
              icon: LinkedInIcon,
            },
            { label: "ReacherX", href: "https://reacherx.com", icon: Globe },
            {
              label: "shadcn-echarts",
              href: "https://github.com/devs-tool/shadcn-echarts",
              icon: BarChart3,
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-2 border border-line bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-foreground/40"
              >
                <Icon className="size-3.5 text-muted-foreground" />
                <span>{item.label}</span>
                <ArrowUpRight className="size-3 text-muted-foreground" />
              </a>
            )
          })}
        </div>
      </div>
    </SectionBlock>
  )
}

export { ProfileHeader }
