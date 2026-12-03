"use client"

import * as React from "react"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import { cn } from "cn"
import { Briefcase, Check, Copy, Mail, MapPin } from "lucide-react"
import { SkeletonBox } from "skullet/react"
import { TextMorph } from "torph/react"

import { SITE_CONFIG } from "@/config/site"
import { BIO_PARAGRAPHS, TAGLINES } from "@/data/profile"
import { VerifiedBadgeIcon } from "@/components/brand-icons"
import { SectionBlock } from "@/components/rail-shell"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"

function LiveClockIcon({
  hours,
  minutes,
}: {
  hours: number
  minutes: number
}) {
  const hourAngle = ((hours % 12) + minutes / 60) * 30
  const minuteAngle = minutes * 6

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0 text-muted-foreground"
    >
      <circle cx="12" cy="12" r="10" />
      {/* Hour hand */}
      <line
        x1="12"
        y1="12"
        x2="12"
        y2="7.75"
        style={{
          transform: `rotate(${hourAngle}deg)`,
          transformOrigin: "12px 12px",
          transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      {/* Minute hand */}
      <line
        x1="12"
        y1="12"
        x2="12"
        y2="5.75"
        style={{
          transform: `rotate(${minuteAngle}deg)`,
          transformOrigin: "12px 12px",
          transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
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
    const timer = window.setInterval(update, 10_000)
    return () => window.clearInterval(timer)
  }, [])

  const hours = now ? now.hours : 0
  const minutes = now ? now.minutes : 0

  return (
    <div className="flex items-center gap-3">
      <LiveClockIcon hours={hours} minutes={minutes} />
      <span className="inline-flex items-baseline gap-0.5 font-mono text-[13px] text-foreground tabular-nums">
        <RollingNumber value={hours} format={{ minimumIntegerDigits: 2 }} />
        <span className="text-muted-foreground">:</span>
        <RollingNumber value={minutes} format={{ minimumIntegerDigits: 2 }} />
        <span className="ms-1.5 inline-block w-[2ch] text-muted-foreground">
          {now ? now.period : "--"}
        </span>
        <span className="ms-1 text-muted-foreground">PKT</span>
      </span>
    </div>
  )
}

function ProfileAvatar() {
  const imgRef = React.useRef<HTMLImageElement | null>(null)
  const [loaded, setLoaded] = React.useState(false)

  React.useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [])

  return (
    <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-line bg-background p-0.5 sm:size-22">
      <div className="relative size-full overflow-hidden rounded-full">
        {!loaded ? (
          <SkeletonBox
            width="100%"
            height="100%"
            radius="9999px"
            className="absolute inset-0 block"
          />
        ) : null}
        {/* Live GitHub avatar URL so updating photo on GitHub auto-updates the portfolio */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={SITE_CONFIG.githubAvatarUrl}
          alt={SITE_CONFIG.name}
          width={88}
          height={88}
          decoding="async"
          fetchPriority="high"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={cn(
            "relative z-10 size-full rounded-full object-cover grayscale transition-[opacity,filter] duration-300 hover:grayscale-0",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
    </div>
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
        <ProfileAvatar />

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
          <Briefcase
            className="size-4 shrink-0 text-muted-foreground"
            strokeWidth={1.65}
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

        <LiveKarachiTime />
      </div>

      {/* Bio */}
      <div className="space-y-3 px-5 py-6 text-[15px] leading-[1.7] text-muted-foreground sm:px-7">
        {BIO_PARAGRAPHS.map((paragraph, index) => (
          <p
            key={index}
            className={index === 0 ? "text-foreground/90" : undefined}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </SectionBlock>
  )
}

export { ProfileHeader }
