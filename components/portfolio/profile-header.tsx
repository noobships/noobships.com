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
      {/* Clean identity lockup directly below cover */}
      <div className="flex flex-col gap-4 border-b border-line px-5 py-6 sm:flex-row sm:items-center sm:gap-5 sm:px-7 sm:py-7">
        <div className="size-20 shrink-0 overflow-hidden rounded-full border border-line bg-background p-0.5 sm:size-22">
          {/* Live GitHub avatar URL so updating photo on GitHub auto-updates the portfolio */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SITE_CONFIG.githubAvatarUrl}
            alt={SITE_CONFIG.name}
            width={88}
            height={88}
            decoding="async"
            fetchPriority="high"
            className="size-full rounded-full object-cover grayscale transition-[filter] duration-300 hover:grayscale-0"
          />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center gap-2">
            <h1 className="text-[26px] font-medium tracking-[-0.03em] leading-[1.12] text-foreground sm:text-[31px]">
              {SITE_CONFIG.name}
            </h1>
            <VerifiedBadgeIcon className="size-4.5 shrink-0 text-foreground" />
          </div>

          <button
            type="button"
            onClick={handleCycleTagline}
            title="Click to cycle"
            className="block text-start text-[15px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <TextMorph>{TAGLINES[taglineIndex]}</TextMorph>
          </button>
        </div>
      </div>

      {/* Breathable 2-column overview metadata */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-3 border-b border-line px-5 py-5 text-[14px] sm:grid-cols-2 sm:px-7">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/reacherx.jpg"
            alt="ReacherX"
            width={18}
            height={18}
            className="size-4.5 shrink-0 rounded-[4px] border border-line object-cover grayscale"
          />
          <span className="text-muted-foreground">
            Founder at{" "}
            <a
              href="https://reacherx.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium text-foreground"
            >
              ReacherX
            </a>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <MapPin
            className="size-4 shrink-0 text-muted-foreground"
            strokeWidth={1.65}
          />
          <span className="text-foreground">{SITE_CONFIG.location}</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <Mail
              className="size-4 shrink-0 text-muted-foreground"
              strokeWidth={1.65}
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

        <div className="flex items-center gap-3">
          <Clock
            className="size-4 shrink-0 text-muted-foreground"
            strokeWidth={1.65}
          />
          <LiveKarachiTime />
        </div>
      </div>

      {/* Bio + Monochrome social strip */}
      <div className="space-y-5 px-5 py-6 sm:px-7">
        <div className="space-y-3 text-[15px] leading-[1.7] text-muted-foreground">
          {BIO_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className={index === 0 ? "text-foreground/90" : undefined}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <XIcon className="size-3.5 shrink-0 text-muted-foreground" />
            <span>X</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <LinkedInIcon className="size-3.5 shrink-0 text-muted-foreground" />
            <span>LinkedIn</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <GitHubIcon className="size-3.5 shrink-0 text-muted-foreground" />
            <span>GitHub</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href="https://reacherx.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/reacherx.jpg"
              alt=""
              aria-hidden="true"
              width={14}
              height={14}
              className="size-3.5 shrink-0 rounded-[3px] object-cover grayscale"
            />
            <span>ReacherX</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>

          <a
            href="https://github.com/devs-tool/shadcn-echarts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-line bg-background px-3 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/45"
          >
            <ShadcnEChartsIcon className="size-3.5 shrink-0 text-muted-foreground" />
            <span>shadcn-echarts</span>
            <ArrowUpRight className="size-3 text-muted-foreground" />
          </a>
        </div>
      </div>
    </SectionBlock>
  )
}

export { ProfileHeader }
