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
  0: "bg-foreground/[0.05] dark:bg-foreground/[0.06]",
  1: "bg-foreground/20 dark:bg-foreground/20",
  2: "bg-foreground/42 dark:bg-foreground/42",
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

  return weeks.slice(-52)
}

function getMonthLabels(weeks: (ContributionDay | null)[][]) {
  const labels: { index: number; label: string }[] = []
  let lastMonth = -1

  weeks.forEach((week, index) => {
    const anchor = [...week].reverse().find(Boolean)
    if (!anchor) return
    const date = new Date(`${anchor.date}T00:00:00Z`)
    const month = date.getUTCMonth()
    if (month !== lastMonth) {
      if (
        index <= weeks.length - 3 &&
        (labels.length === 0 || index - labels[labels.length - 1].index >= 3)
      ) {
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
      if (now - lastTickRef.current > 50) {
        lastTickRef.current = now
        play("tick")
      }
    },
    [play]
  )

  const displayedCount = activeDay ? activeDay.count : data.total
  const displayedDetail = activeDay
    ? FULL_DATE_FORMATTER.format(new Date(`${activeDay.date}T00:00:00Z`))
    : "last 12 months"

  return (
    <div
      className="pt-4 pb-8"
      onMouseLeave={() => setActiveDay(null)}
    >
      <div className="rounded-xl bg-surface/80 p-3.5 ring-1 ring-border/70 sm:p-4">
        <div className="no-scrollbar overflow-x-auto">
          <div className="min-w-[590px]">
            <div
              className="mb-1.5 grid font-mono text-[10px] text-muted-foreground"
              style={{
                gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
              }}
            >
              {weeks.map((_, weekIndex) => {
                const label = monthLabels.find((m) => m.index === weekIndex)
                return (
                  <span
                    key={weekIndex}
                    className="overflow-visible whitespace-nowrap"
                  >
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
                        data-sound="none"
                        onMouseEnter={() => handleCellEnter(day)}
                        onFocus={() => handleCellEnter(day)}
                        onClick={() => {
                          setActiveDay(day)
                          play("tick")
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

        <div className="mt-2.5 flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted-foreground tabular-nums">
          <span className="font-medium text-foreground">
            <RollingNumber value={displayedCount} duration={300} />
          </span>
          <span>contributions</span>
          <span aria-hidden="true">·</span>
          <span>{displayedDetail}</span>
        </div>
      </div>
    </div>
  )
}

export { GitHubCover }
