"use client"

import * as React from "react"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import { cn } from "cn"

import type {
  ContributionDay,
  GitHubContributionsData,
} from "@/lib/github"
import { useAppSound } from "@/components/sound-provider"

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-foreground/[0.045] dark:bg-foreground/[0.06]",
  1: "bg-foreground/20 dark:bg-foreground/20",
  2: "bg-foreground/42 dark:bg-foreground/40",
  3: "bg-foreground/68 dark:bg-foreground/68",
  4: "bg-foreground dark:bg-foreground",
}

const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
})

const FULL_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

function groupIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) {
    // 52 empty weeks fallback so the monochrome architectural grid always holds shape
    return Array.from({ length: 52 }, () => Array.from({ length: 7 }, () => null))
  }

  const weeks: (ContributionDay | null)[][] = []
  const firstDate = new Date(`${days[0].date}T00:00:00Z`)
  const leadingEmpty = firstDate.getUTCDay()

  let currentWeek: (ContributionDay | null)[] = Array.from(
    { length: leadingEmpty },
    () => null
  )

  for (const day of days) {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null)
    }
    weeks.push(currentWeek)
  }

  // Keep the most recent 53 columns for a crisp cover proportion
  return weeks.slice(-53)
}

function getMonthLabels(weeks: (ContributionDay | null)[][]) {
  const labels: { index: number; label: string }[] = []
  let lastMonth = -1

  weeks.forEach((week, index) => {
    // Use the last valid day of the week so a 1-day tail (e.g. Nov 30) does not steal December's label
    const anchor = [...week].reverse().find(Boolean)
    if (!anchor) return
    const date = new Date(`${anchor.date}T00:00:00Z`)
    const month = date.getUTCMonth()
    if (month !== lastMonth) {
      if (labels.length === 0 || index - labels[labels.length - 1].index >= 3) {
        labels.push({
          index,
          label: MONTH_FORMATTER.format(date),
        })
      }
      lastMonth = month
    }
  })

  return labels
}

function GitHubCover({ data }: { data: GitHubContributionsData }) {
  const { play } = useAppSound()
  const [activeDay, setActiveDay] = React.useState<ContributionDay | null>(null)
  const lastTickRef = React.useRef(0)

  const weeks = React.useMemo(() => groupIntoWeeks(data.days), [data.days])
  const monthLabels = React.useMemo(() => getMonthLabels(weeks), [weeks])

  const handleCellEnter = React.useCallback(
    (day: ContributionDay) => {
      setActiveDay(day)
      const now = performance.now()
      if (now - lastTickRef.current > 55) {
        lastTickRef.current = now
        play("key")
      }
    },
    [play]
  )

  const displayedCount = activeDay ? activeDay.count : data.total
  const displayedSubtitle = activeDay
    ? FULL_DATE_FORMATTER.format(new Date(`${activeDay.date}T00:00:00Z`))
    : `${data.currentStreak}d streak · last 12 months`

  return (
    <div
      className="dot-grid screen-line-bottom relative overflow-hidden px-4 pt-4 pb-10 sm:px-6 sm:pt-5 sm:pb-12"
      onMouseLeave={() => setActiveDay(null)}
    >
      {/* Top telemetry strip */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
        <a
          href={`https://github.com/${data.username}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => play("click")}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <span className="inline-block size-1.5 rounded-full bg-foreground" />
          <span>github.com/{data.username}</span>
        </a>

        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground tabular-nums">
            <RollingNumber value={displayedCount} duration={360} />
          </span>
          <span>
            {activeDay
              ? activeDay.count === 1
                ? "contribution"
                : "contributions"
              : "contributions"}
          </span>
          <span className="text-border">/</span>
          <span className="truncate">{displayedSubtitle}</span>
        </div>
      </div>

      {/* Interactive 53-week monochrome contribution matrix */}
      <div className="no-scrollbar overflow-x-auto pb-1">
        <div className="min-w-[640px]">
          <div
            className="mb-1.5 grid font-mono text-[10px] text-muted-foreground/80"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {weeks.map((_, weekIndex) => {
              const label = monthLabels.find((m) => m.index === weekIndex)
              return (
                <span key={weekIndex} className="overflow-visible whitespace-nowrap">
                  {label ? label.label : ""}
                </span>
              )
            })}
          </div>

          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
            role="grid"
            aria-label={`GitHub contributions graph for ${data.username}`}
          >
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="grid grid-rows-7 gap-[3px]">
                {week.map((day, dayIndex) => {
                  if (!day) {
                    return (
                      <div
                        key={`empty-${weekIndex}-${dayIndex}`}
                        className="aspect-square w-full rounded-[2px] bg-transparent"
                      />
                    )
                  }

                  const isActive = activeDay?.date === day.date

                  return (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => handleCellEnter(day)}
                      onFocus={() => handleCellEnter(day)}
                      onClick={() => {
                        setActiveDay(day)
                        play("click")
                      }}
                      aria-label={`${day.count} contributions on ${day.date}`}
                      className={cn(
                        "aspect-square w-full rounded-[2px] transition-transform duration-150 outline-none focus-visible:ring-1 focus-visible:ring-foreground",
                        LEVEL_CLASSES[day.level],
                        isActive && "z-10 scale-125 ring-1 ring-foreground"
                      )}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom monochrome scale legend */}
      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[10px] text-muted-foreground">
        <span>Less</span>
        {([0, 1, 2, 3, 4] as const).map((level) => (
          <span
            key={level}
            className={cn("inline-block size-2.5 rounded-[2px]", LEVEL_CLASSES[level])}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

export { GitHubCover }
