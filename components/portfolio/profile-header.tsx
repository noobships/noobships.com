"use client"

import * as React from "react"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
} from "lucide-react"
import { TextMorph } from "torph/react"

import { SITE_CONFIG } from "@/config/site"
import { BIO_PARAGRAPHS, TAGLINES } from "@/data/profile"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"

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
    <span className="inline-flex items-center gap-0.5 font-mono text-[13px] text-foreground tabular-nums">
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
    play("click")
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
    <section className="screen-line-bottom">
      {/* Avatar + Name row */}
      <div className="screen-line-bottom flex flex-col gap-4 px-4 pb-5 sm:flex-row sm:items-end sm:gap-5 sm:px-6">
        <div className="-mt-12 shrink-0 sm:-mt-14">
          <div className="relative size-24 overflow-hidden rounded-full border border-border bg-background p-1 sm:size-28">
            {/* Live GitHub avatar URL so updating photo on GitHub auto-updates the portfolio */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE_CONFIG.githubAvatarUrl}
              alt={SITE_CONFIG.name}
              width={112}
              height={112}
              decoding="async"
              fetchPriority="high"
              className="size-full rounded-full object-cover grayscale transition-[filter] duration-300 hover:grayscale-0"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-1 pt-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[28px]">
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

      {/* Edge-to-edge 2x2 info grid */}
      <div className="screen-line-bottom grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="divide-y divide-line">
          <div className="flex items-center gap-3 px-4 py-3 text-sm sm:px-6">
            <Briefcase className="size-4 shrink-0 text-muted-foreground" />
            <span className="text-foreground">
              Founder at{" "}
              <a
                href="https://reacherx.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => play("click")}
                className="link-underline font-medium"
              >
                ReacherX
              </a>
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 px-4 py-3 text-sm sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                onClick={() => play("click")}
                className="link-underline truncate font-mono text-[13px] text-foreground"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <Button
              variant="ghost"
              size="icon-xs"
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
          <div className="flex items-center gap-3 px-4 py-3 text-sm sm:px-6">
            <MapPin className="size-4 shrink-0 text-muted-foreground" />
            <span className="text-foreground">{SITE_CONFIG.location}</span>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 text-sm sm:px-6">
            <Clock className="size-4 shrink-0 text-muted-foreground" />
            <LiveKarachiTime />
          </div>
        </div>
      </div>

      {/* Editorial Bio */}
      <div className="space-y-4 px-4 py-6 sm:px-6">
        <div className="space-y-3 text-[15px] leading-[1.68] text-foreground/85">
          {BIO_PARAGRAPHS.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "text-foreground" : ""}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
          {[
            { label: "GitHub", href: SITE_CONFIG.githubUrl },
            { label: "LinkedIn", href: SITE_CONFIG.linkedinUrl },
            { label: "ReacherX", href: "https://reacherx.com" },
            {
              label: "shadcn-echarts",
              href: "https://github.com/devs-tool/shadcn-echarts",
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => play("click")}
              className="link-underline inline-flex items-center gap-0.5 font-medium text-foreground"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export { ProfileHeader }
