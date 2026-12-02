"use client"

import * as React from "react"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { TextMorph } from "torph/react"

import { SITE_CONFIG } from "@/config/site"
import { BIO_PARAGRAPHS, TAGLINES } from "@/data/profile"
import { useAppSound } from "@/components/sound-provider"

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
    return <span className="font-mono text-xs text-muted-foreground">PKT</span>
  }

  return (
    <span className="inline-flex items-baseline gap-0.5 font-mono text-xs text-muted-foreground tabular-nums">
      <RollingNumber value={now.hours} format={{ minimumIntegerDigits: 2 }} />
      <span>:</span>
      <RollingNumber value={now.minutes} format={{ minimumIntegerDigits: 2 }} />
      <span className="ms-1">{now.period}</span>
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
    <section className="pb-12 sm:pb-14">
      <div className="flex items-center gap-4">
        {/* Live GitHub avatar URL so updating photo on GitHub auto-updates the portfolio */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_CONFIG.githubAvatarUrl}
          alt={SITE_CONFIG.name}
          width={64}
          height={64}
          decoding="async"
          fetchPriority="high"
          className="size-15 shrink-0 rounded-full object-cover ring-1 ring-border grayscale transition-[filter] duration-300 hover:grayscale-0 sm:size-16"
        />

        <div className="min-w-0 space-y-0.5">
          <h1 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
            {SITE_CONFIG.name}
          </h1>
          <button
            type="button"
            onClick={handleCycleTagline}
            className="block text-start text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <TextMorph>{TAGLINES[taglineIndex]}</TextMorph>
          </button>
        </div>
      </div>

      {/* Quiet single-line location, local time, and email */}
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
        <span>{SITE_CONFIG.location}</span>
        <span aria-hidden="true">·</span>
        <LiveKarachiTime />
        <span aria-hidden="true">·</span>
        <button
          type="button"
          data-sound="custom"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 font-mono text-foreground/85 transition-colors hover:text-foreground"
        >
          <span>{SITE_CONFIG.email}</span>
          {copied ? (
            <Check className="size-3 text-foreground" />
          ) : (
            <Copy className="size-3 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Editorial bio */}
      <div className="mt-6 space-y-3.5 text-[15.5px] leading-[1.72] text-foreground/85">
        {BIO_PARAGRAPHS.map((paragraph, index) => (
          <p key={index} className={index === 0 ? "text-foreground" : ""}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Clean inline links */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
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
            className="link-underline inline-flex items-center gap-0.5 font-medium text-foreground"
          >
            <span>{item.label}</span>
            <ArrowUpRight className="size-3.5 text-muted-foreground" />
          </a>
        ))}
      </div>
    </section>
  )
}

export { ProfileHeader }
