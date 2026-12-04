"use client"

import * as React from "react"
import { cn } from "cn"
import { Briefcase, Check, Copy, Mail, MapPin } from "lucide-react"
import { SkeletonBox } from "skullet/react"
import { TextMorph, useTextMorph } from "torph/react"

import { SITE_CONFIG } from "@/config/site"
import { BIO_PARAGRAPHS, TAGLINES } from "@/data/profile"
import { VerifiedBadgeIcon } from "@/components/brand-icons"
import { InlineScript } from "@/components/inline-script"
import { SectionBlock } from "@/components/rail-shell"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"

type KarachiClockIds = {
  hour: string
  minute: string
  period: string
  hands: string
}

type KarachiClockState = {
  hour: string
  minute: string
  period: string
}

const EMPTY_HTML = { __html: "" }

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

// Self-contained functions serialized into the pre-hydration inline script.
// Must use only globals and arguments (no module-scope references).
function clockHandsPath(hour: number, minute: number) {
  const h = hour % 12
  const round = (n: number) => Math.round(n * 1000) / 1000

  const minuteAngle = (minute / 60) * 2 * Math.PI
  const hourAngle = ((h + minute / 60) / 12) * 2 * Math.PI

  const hx = round(12 + 4.25 * Math.sin(hourAngle))
  const hy = round(12 - 4.25 * Math.cos(hourAngle))
  const mx = round(12 + 6.25 * Math.sin(minuteAngle))
  const my = round(12 - 6.25 * Math.cos(minuteAngle))

  return `M12 12 L${hx} ${hy} M12 12 L${mx} ${my}`
}

function computeKarachiClock(timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date())

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? ""

  const hour = part("hour")
  const minute = part("minute")
  const period = part("dayPeriod")

  return {
    hour,
    minute,
    period,
    hourNum: Number.parseInt(hour, 10) || 12,
    minuteNum: Number.parseInt(minute, 10) || 0,
  }
}

function runKarachiClockScript(
  timeZone: string,
  ids: KarachiClockIds,
  compute: typeof computeKarachiClock,
  handsPath: typeof clockHandsPath
) {
  try {
    const { hour, minute, period, hourNum, minuteNum } = compute(timeZone)
    const setText = (id: string, text: string) => {
      const el = document.getElementById(id)
      if (el) el.textContent = text
    }

    setText(ids.hour, hour)
    setText(ids.minute, minute)
    setText(ids.period, period)

    const handsEl = document.getElementById(ids.hands)
    if (handsEl) {
      handsEl.setAttribute("d", handsPath(hourNum, minuteNum))
    }
  } catch {
    // Ignore pre-hydration DOM errors in restricted contexts.
  }
}

function getKarachiClockScript(timeZone: string, ids: KarachiClockIds) {
  return `(${runKarachiClockScript.toString()})(${JSON.stringify(timeZone)},${JSON.stringify(ids)},${computeKarachiClock.toString()},${clockHandsPath.toString()})`
}

const DEFAULT_HANDS_PATH = clockHandsPath(12, 0)

function LiveClockIcon({
  handsId,
  handsPath,
}: {
  handsId: string
  handsPath: string
}) {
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
      <path id={handsId} d={handsPath} suppressHydrationWarning />
    </svg>
  )
}

function MorphText({
  id,
  value,
  className,
}: {
  id: string
  value: string
  className?: string
}) {
  const { ref, update } = useTextMorph({ duration: 600 })

  // First non-empty value adopts the text painted by the inline script unanimated;
  // subsequent minute rollovers smoothly morph only the changing digits.
  React.useEffect(() => {
    update(value)
  }, [value, update])

  return (
    <span
      ref={ref}
      id={id}
      className={className}
      dangerouslySetInnerHTML={EMPTY_HTML}
      suppressHydrationWarning
    />
  )
}

const LiveKarachiTime = React.memo(function LiveKarachiTime() {
  const uid = React.useId()
  const ids = React.useMemo<KarachiClockIds>(
    () => ({
      hour: `pkt-hour-${uid}`,
      minute: `pkt-minute-${uid}`,
      period: `pkt-period-${uid}`,
      hands: `pkt-hands-${uid}`,
    }),
    [uid]
  )

  const [clock, setClock] = React.useState<KarachiClockState>({
    hour: "",
    minute: "",
    period: "",
  })
  const [handsPath, setHandsPath] = React.useState(DEFAULT_HANDS_PATH)

  // On client-side navigations (where InlineScript won't execute), paint the
  // exact time into the DOM before first paint so there is zero blank flash.
  useIsomorphicLayoutEffect(() => {
    const hourEl = document.getElementById(ids.hour)
    if (hourEl && !hourEl.textContent) {
      runKarachiClockScript(
        SITE_CONFIG.timezone,
        ids,
        computeKarachiClock,
        clockHandsPath
      )
    }
  }, [ids])

  React.useEffect(() => {
    let timeoutId: number | undefined

    const update = () => {
      const next = computeKarachiClock(SITE_CONFIG.timezone)
      setClock((prev) =>
        prev.hour === next.hour &&
        prev.minute === next.minute &&
        prev.period === next.period
          ? prev
          : { hour: next.hour, minute: next.minute, period: next.period }
      )
      setHandsPath(clockHandsPath(next.hourNum, next.minuteNum))

      // Align next tick to the wall-clock minute boundary (+50ms buffer so it
      // never fires a millisecond early before the minute actually turns over).
      const delay = 60_000 - (Date.now() % 60_000) + 50
      timeoutId = window.setTimeout(update, delay)
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        if (timeoutId !== undefined) window.clearTimeout(timeoutId)
        update()
      }
    }

    update()
    document.addEventListener("visibilitychange", onVisibilityChange)

    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
      document.removeEventListener("visibilitychange", onVisibilityChange)
    }
  }, [])

  const inlineScript = React.useMemo(
    () => getKarachiClockScript(SITE_CONFIG.timezone, ids),
    [ids]
  )

  return (
    <div className="flex items-center gap-3">
      <LiveClockIcon handsId={ids.hands} handsPath={handsPath} />
      <span className="inline-flex items-baseline font-mono text-[13px] text-foreground tabular-nums">
        <MorphText
          id={ids.hour}
          value={clock.hour}
          className="inline-block min-w-[2ch]"
        />
        <span className="text-muted-foreground">:</span>
        <MorphText
          id={ids.minute}
          value={clock.minute}
          className="inline-block min-w-[2ch]"
        />
        <MorphText
          id={ids.period}
          value={clock.period}
          className="ms-1.5 inline-block min-w-[2ch] text-muted-foreground"
        />
        {SITE_CONFIG.timezoneLabel ? (
          <span className="ms-1 text-muted-foreground">
            {SITE_CONFIG.timezoneLabel}
          </span>
        ) : null}
      </span>
      <InlineScript html={inlineScript} />
    </div>
  )
})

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

  const nameWords = SITE_CONFIG.name.trim().split(" ")
  const trailingWord = nameWords.pop() ?? SITE_CONFIG.name
  const leadingWords = nameWords.join(" ")

  return (
    <SectionBlock>
      {/* Clean identity lockup directly below cover */}
      <div className="flex flex-col gap-4 border-b border-line px-5 py-6 sm:flex-row sm:items-center sm:gap-5 sm:px-7 sm:py-7">
        <ProfileAvatar />

        <div className="min-w-0 flex-1 space-y-1.5">
          <h1 className="text-[26px] font-medium tracking-[-0.03em] leading-[1.12] text-foreground sm:text-[31px]">
            {leadingWords ? `${leadingWords} ` : null}
            <span className="whitespace-nowrap">
              {trailingWord}
              <VerifiedBadgeIcon
                aria-hidden="true"
                className="ms-[0.22em] inline-block size-[0.6em] shrink-0 align-[-0.04em] text-foreground select-none"
              />
            </span>
          </h1>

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
