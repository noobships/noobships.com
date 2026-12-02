"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { useTheme } from "next-themes"

import { CURVE_MILESTONES } from "@/data/profile"
import { useAppSound } from "@/components/sound-provider"
import {
  ShadcnECharts,
  type ShadcnEChartsOption,
} from "@/components/ui/shadcn-echarts"

function UpwardCurveChart() {
  const { resolvedTheme } = useTheme()
  const { play } = useAppSound()
  const [activeIndex, setActiveIndex] = React.useState(
    CURVE_MILESTONES.length - 2
  )
  const lastHoverRef = React.useRef(-1)

  const isDark = resolvedTheme === "dark"

  const option = React.useMemo<ShadcnEChartsOption>(() => {
    const stroke = isDark ? "#fafafa" : "#111111"
    const muted = isDark ? "#a3a3a3" : "#525252"
    const gridLine = isDark ? "rgba(255,255,255,0.07)" : "rgba(17,17,17,0.06)"
    const areaTop = isDark ? "rgba(250,250,250,0.16)" : "rgba(17,17,17,0.1)"
    const areaBottom = isDark ? "rgba(250,250,250,0.0)" : "rgba(17,17,17,0.0)"
    const pointBg = isDark ? "#111111" : "#ffffff"

    return {
      animationDuration: 700,
      animationEasing: "cubicOut",
      grid: {
        top: 28,
        right: 22,
        bottom: 28,
        left: 14,
        containLabel: false,
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: isDark ? "#171717" : "#ffffff",
        borderColor: isDark ? "rgba(255,255,255,0.14)" : "#e5e5e5",
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          color: stroke,
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 12,
        },
        axisPointer: {
          type: "line",
          lineStyle: {
            color: muted,
            type: "dashed",
            width: 1,
          },
        },
        formatter: (params: unknown) => {
          const list = Array.isArray(params) ? params : [params]
          const first = list[0] as { dataIndex?: number } | undefined
          const idx = first?.dataIndex ?? 0
          const milestone = CURVE_MILESTONES[idx]
          if (!milestone) return ""
          return `<div style="line-height:1.4">
            <div style="opacity:0.65;font-size:11px;font-family:var(--font-mono),monospace">${milestone.period}</div>
            <div style="font-weight:600;margin-top:2px">${milestone.title}</div>
          </div>`
        },
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: CURVE_MILESTONES.map((m) =>
          m.id === "next" ? "Next ↗" : m.period
        ),
        axisLine: { lineStyle: { color: gridLine } },
        axisTick: { show: false },
        axisLabel: {
          color: muted,
          fontFamily: "var(--font-mono), monospace",
          fontSize: 11,
          margin: 12,
        },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 114,
        splitNumber: 3,
        axisLabel: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          show: true,
          lineStyle: { color: gridLine, type: "dashed" },
        },
      },
      series: [
        {
          type: "line",
          smooth: 0.35,
          symbol: (_val: unknown, params: { dataIndex: number }) =>
            params.dataIndex === CURVE_MILESTONES.length - 1
              ? "triangle"
              : "circle",
          symbolRotate: (_val: unknown, params: { dataIndex: number }) =>
            params.dataIndex === CURVE_MILESTONES.length - 1 ? -56 : 0,
          symbolSize: (_val: unknown, params: { dataIndex: number }) => {
            if (params.dataIndex === CURVE_MILESTONES.length - 1) return 11
            return params.dataIndex === activeIndex ? 10 : 6
          },
          showSymbol: true,
          lineStyle: {
            width: 2.25,
            color: stroke,
          },
          itemStyle: {
            color: (params: { dataIndex: number }) =>
              params.dataIndex === activeIndex ||
              params.dataIndex === CURVE_MILESTONES.length - 1
                ? stroke
                : pointBg,
            borderColor: stroke,
            borderWidth: 2,
          },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: areaTop },
                { offset: 1, color: areaBottom },
              ],
            },
          },
          data: CURVE_MILESTONES.map((m) => m.score),
        },
      ],
    }
  }, [activeIndex, isDark])

  const handleSelect = React.useCallback(
    (index: number) => {
      setActiveIndex(index)
      play("tick")
    },
    [play]
  )

  const handleHover = React.useCallback(
    (index: number) => {
      if (lastHoverRef.current !== index) {
        lastHoverRef.current = index
        setActiveIndex(index)
        play("tick")
      }
    },
    [play]
  )

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-surface/60 px-2 pt-3 pb-2 ring-1 ring-border/70 sm:px-4">
        <ShadcnECharts
          option={option}
          className="h-52 w-full sm:h-60"
          onPointSelect={handleSelect}
          onPointHover={handleHover}
        />
      </div>

      {/* Sleek sliding segmented scrubber — zero layout jump */}
      <div
        role="tablist"
        aria-label="Career trajectory"
        className="inline-flex w-full rounded-lg bg-surface p-1 ring-1 ring-border/70"
      >
        {CURVE_MILESTONES.map((milestone, idx) => {
          const isSelected = idx === activeIndex
          return (
            <button
              key={milestone.id}
              type="button"
              role="tab"
              data-sound="custom"
              aria-selected={isSelected}
              onClick={() => handleSelect(idx)}
              className={cn(
                "relative flex-1 rounded-md py-1.5 font-mono text-xs transition-colors",
                isSelected
                  ? "text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isSelected ? (
                <motion.span
                  layoutId="curve-active-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 36 }}
                  className="absolute inset-0 rounded-md bg-foreground"
                />
              ) : null}
              <span className="relative z-10">{milestone.period}</span>
            </button>
          )
        })}
      </div>

      {/* Zero-CLS stacked grid: all milestones occupy [grid-area:1/1] so height NEVER jumps */}
      <div className="grid grid-cols-1 grid-rows-1">
        {CURVE_MILESTONES.map((milestone, idx) => {
          const isSelected = idx === activeIndex
          return (
            <div
              key={milestone.id}
              aria-hidden={!isSelected}
              className={cn(
                "col-start-1 row-start-1 space-y-2 transition-opacity duration-200",
                isSelected
                  ? "opacity-100"
                  : "pointer-events-none invisible opacity-0 select-none"
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {milestone.title}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {milestone.org}
                </span>
              </div>
              <p className="text-[15px] leading-[1.68] text-foreground/80">
                {milestone.summary}
              </p>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between pt-1 text-sm">
        <Link
          href="/writing/always-better-than-the-last"
          className="link-underline inline-flex items-center gap-1.5 font-medium text-foreground"
        >
          <span>Read the essay</span>
          <ArrowRight className="size-3.5" />
        </Link>

        <a
          href="https://github.com/devs-tool/shadcn-echarts"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          shadcn-echarts
        </a>
      </div>
    </div>
  )
}

export { UpwardCurveChart }
