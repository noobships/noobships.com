"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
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
  const active = CURVE_MILESTONES[activeIndex] ?? CURVE_MILESTONES[0]

  const option = React.useMemo<ShadcnEChartsOption>(() => {
    const stroke = isDark ? "#fafafa" : "#0a0a0a"
    const muted = isDark ? "#a3a3a3" : "#525252"
    const gridLine = isDark ? "rgba(255,255,255,0.09)" : "rgba(10,10,10,0.08)"
    const areaTop = isDark ? "rgba(250,250,250,0.18)" : "rgba(10,10,10,0.11)"
    const areaBottom = isDark ? "rgba(250,250,250,0.0)" : "rgba(10,10,10,0.0)"
    const pointBg = isDark ? "#111111" : "#ffffff"

    return {
      animationDuration: 650,
      animationEasing: "cubicOut",
      grid: {
        top: 26,
        right: 24,
        bottom: 30,
        left: 24,
        containLabel: false,
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: isDark ? "#171717" : "#ffffff",
        borderColor: isDark ? "rgba(255,255,255,0.16)" : "#d4d4d4",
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
        data: CURVE_MILESTONES.map((m) => m.period),
        axisLine: { lineStyle: { color: gridLine } },
        axisTick: { show: false },
        axisLabel: {
          color: muted,
          fontFamily: "var(--font-mono), monospace",
          fontSize: 12,
          margin: 12,
        },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 112,
        show: false,
        splitLine: { show: false },
      },
      series: [
        {
          type: "line",
          smooth: 0.4,
          symbol: "circle",
          symbolSize: (_val: unknown, params: { dataIndex: number }) =>
            params.dataIndex === activeIndex ? 11 : 7,
          showSymbol: true,
          lineStyle: {
            width: 2,
            color: stroke,
          },
          itemStyle: {
            color: (params: { dataIndex: number }) =>
              params.dataIndex === activeIndex ? stroke : pointBg,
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
      play("click")
    },
    [play]
  )

  const handleHover = React.useCallback(
    (index: number) => {
      if (lastHoverRef.current !== index) {
        lastHoverRef.current = index
        setActiveIndex(index)
        play("key")
      }
    },
    [play]
  )

  return (
    <div>
      {/* Full-bleed chart canvas inside the rail */}
      <div className="px-2 pt-3 pb-1 sm:px-4">
        <ShadcnECharts
          option={option}
          onPointSelect={handleSelect}
          onPointHover={handleHover}
        />
      </div>

      {/* Edge-to-edge year selector bar */}
      <div
        role="tablist"
        aria-label="Career milestones"
        className="grid grid-cols-6 border-y border-line divide-x divide-line"
      >
        {CURVE_MILESTONES.map((milestone, idx) => {
          const isSelected = idx === activeIndex
          return (
            <button
              key={milestone.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelect(idx)}
              className={
                isSelected
                  ? "bg-foreground py-2 text-center font-mono text-xs font-medium text-background transition-colors"
                  : "bg-background py-2 text-center font-mono text-xs text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
              }
            >
              {milestone.period}
            </button>
          )
        })}
      </div>

      {/* Edge-to-edge milestone detail band */}
      <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr]">
        <div className="border-b border-line px-4 py-4 sm:border-e sm:border-b-0 sm:border-dashed sm:px-6 sm:py-5">
          <div className="font-mono text-xs text-muted-foreground">
            {active.period}
          </div>
          <div className="mt-1 text-sm font-medium text-foreground">
            {active.org}
          </div>
        </div>

        <div className="space-y-2.5 px-4 py-4 sm:px-6 sm:py-5">
          <h3 className="text-base font-semibold tracking-tight text-foreground">
            {active.title}
          </h3>
          <p className="text-[15px] leading-[1.65] text-foreground/85">
            {active.summary}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="font-mono text-xs text-muted-foreground">
              {active.proof.join(" · ")}
            </p>
            <Link
              href="/writing/always-better-than-the-last"
              onClick={() => play("click")}
              className="link-underline inline-flex items-center gap-1 text-sm font-medium text-foreground"
            >
              <span>Read the essay</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export { UpwardCurveChart }
