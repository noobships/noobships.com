"use client"

import * as React from "react"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
} from "lucide-react"
import { TextMorph } from "torph/react"

import { SITE_CONFIG } from "@/config/site"
import { BIO_PARAGRAPHS, TAGLINES } from "@/data/profile"
import {
  GitHubIcon,
  LinkedInIcon,
  ShadcnEChartsIcon,
  VerifiedBadgeIcon,
  XIcon,
} from "@/components/brand-icons"
import { SectionBlock } from "@/components/rail-shell"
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
      <span className="font-mono text-[13px] text-foreground tabular-nums">
        PKT (UTC+5)
      </span>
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
      <div className="flex flex-col gap-4 border-b border-line px-5 pb-6 sm:flex-row sm:items-end sm:gap-5 sm:px-7">
        <div className="-mt-12 shrink-0 sm:-mt-14">
          <div className="size-24 overflow-hidden rounded-full border border-line bg-background p-1 sm:size-28">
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

        <div className="min-w-0 flex-1 space-y-1.5 pt-1">
          <div className="flex items-center gap-2">
            <h1 className="text-[26px] font-semibold tracking-[-0.03em] leading-[1.1] text-foreground sm:text-[32px]">
              {SITE_CONFIG.name}
            </h1>
            <VerifiedBadgeIcon className="size-5 shrink-0" />
          </div>

          <button
            type="button"
            onClick={handleCycleTagline}
            title="Click to cycle"
            className="block text-start text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <TextMorph>{TAGLINES[taglineIndex]}</TextMorph>
          </button>
        </div>
      </div>

      {/* Structured 2x2 icon-backed info grid (pure bg-background, zero grey fills) */}
      <div className="grid grid-cols-1 divide-y divide-line border-b border-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="divide-y divide-line">
          <div className="flex items-center gap-3 px-5 py-3.5 text-[14px] sm:px-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/reacherx.jpg"
              alt="ReacherX"
              width={18}
              height={18}
              className="size-4.5 shrink-0 rounded-[4px] border border-line object-cover"
            />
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

          <div className="flex items-center justify-between gap-2 px-5 py-3.5 text-[14px] sm:px-7">
            <div className="flex min-w-0 items-center gap-3">
              <Mail
                className="size-4 shrink-0 text-foreground/65"
                strokeWidth={1.75}
              />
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
          <div className="flex items-center gap-3 px-5 py-3.5 text-[14px] sm:px-7">
            <MapPin
              className="size-4 shrink-0 text-foreground/65"
              strokeWidth={1.75}
            />
            <span className="text-foreground">{SITE_CONFIG.location}</span>
          </div>

          <div className="flex items-center gap-3 px-5 py-3.5 text-[14px] sm:px-7">
            <Clock
              className="size-4 shrink-0 text-foreground/65"
              strokeWidth={1.75}
            />
            <LiveKarachiTime />
          </div>
        </div>
      </div>

      {/* Bio + Authentic brand-icon social strip */}
      <div className="space-y-6 px-5 py-6 sm:px-7 sm:py-7">
        <div className="space-y-3.5 text-[15.5px] leading-[1.72] text-foreground/80">
          {BIO_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0 ? "font-normal text-foreground" : undefined
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8.5 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <XIcon className="size-3.5 shrink-0 text-foreground" />
            <span>X</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8.5 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <LinkedInIcon className="size-3.5 shrink-0" />
            <span>LinkedIn</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8.5 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <GitHubIcon className="size-3.5 shrink-0 text-foreground" />
            <span>GitHub</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href="https://reacherx.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8.5 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/reacherx.jpg"
              alt=""
              aria-hidden="true"
              width={14}
              height={14}
              className="size-3.5 shrink-0 rounded-[3px] object-cover"
            />
            <span>ReacherX</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href="https://github.com/devs-tool/shadcn-echarts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8.5 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <ShadcnEChartsIcon className="size-3.5 shrink-0" />
            <span>shadcn-echarts</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>
        </div>
      </div>
    </SectionBlock>
  )
}

export { ProfileHeader }
