"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { ArrowRight, ArrowUpRight } from "lucide-react"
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
    const axisColor = isDark ? "rgba(255,255,255,0.55)" : "#262626"
    const muted = isDark ? "#a3a3a3" : "#525252"
    const pointBg = isDark ? "#111111" : "#ffffff"

    return {
      animationDuration: 700,
      animationEasing: "cubicOut",
      grid: {
        top: 24,
        right: 26,
        bottom: 40,
        left: 44,
        containLabel: false,
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: isDark ? "#141414" : "#ffffff",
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
          return `<div style="line-height:1.45">
            <div style="opacity:0.65;font-size:11px;font-weight:500">${milestone.period} · ${milestone.org}</div>
            <div style="font-weight:600;margin-top:2px">${milestone.title}</div>
          </div>`
        },
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        name: "Time",
        nameLocation: "middle",
        nameGap: 26,
        nameTextStyle: {
          color: muted,
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 11,
          fontWeight: 500,
        },
        data: CURVE_MILESTONES.map((m) => m.period),
        axisLine: {
          show: true,
          lineStyle: { color: axisColor, width: 1.5 },
        },
        axisTick: { show: false },
        axisLabel: {
          color: muted,
          fontFamily: "var(--font-mono), monospace",
          fontSize: 11,
          margin: 9,
        },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 108,
        name: "Craft & Impact",
        nameLocation: "middle",
        nameGap: 24,
        nameTextStyle: {
          color: muted,
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 11,
          fontWeight: 500,
        },
        axisLine: {
          show: true,
          lineStyle: { color: axisColor, width: 1.5 },
        },
        axisTick: { show: false },
        axisLabel: { show: false },
        splitLine: { show: false },
      },
      series: [
        {
          type: "line",
          smooth: 0.45,
          symbol: "circle",
          symbolSize: (_val: unknown, params: { dataIndex: number }) =>
            params.dataIndex === activeIndex ? 10 : 6,
          showSymbol: true,
          lineStyle: {
            width: 2.5,
            color: stroke,
          },
          itemStyle: {
            color: (params: { dataIndex: number }) =>
              params.dataIndex === activeIndex ? stroke : pointBg,
            borderColor: stroke,
            borderWidth: 2,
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
    <div>
      {/* Exponential J-curve directly on bg-background — zero grey card wrapper */}
      <div className="px-4 pt-5 pb-3 sm:px-6">
        <ShadcnECharts
          option={option}
          className="h-56 w-full sm:h-64"
          onPointSelect={handleSelect}
          onPointHover={handleHover}
        />
      </div>

      {/* Crisp hairline tab strip with sliding bottom indicator — zero grey fill */}
      <div
        role="tablist"
        aria-label="Career trajectory"
        className="grid grid-cols-6 border-y border-line"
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
                "relative py-2.5 text-center text-[13px] tabular-nums transition-colors",
                isSelected
                  ? "font-semibold text-foreground"
                  : "font-medium text-muted-foreground hover:text-foreground"
              )}
            >
              {milestone.period}
              {isSelected ? (
                <motion.span
                  layoutId="curve-underline"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  className="absolute inset-x-0 -bottom-px h-[2px] bg-foreground"
                />
              ) : null}
            </button>
          )
        })}
      </div>

      {/* Zero-CLS stacked grid: height is permanently locked across all 6 milestones */}
      <div className="px-5 py-5 sm:px-7 sm:py-6">
        <div className="grid grid-cols-1 grid-rows-1">
          {CURVE_MILESTONES.map((milestone, idx) => {
            const isSelected = idx === activeIndex
            return (
              <div
                key={milestone.id}
                aria-hidden={!isSelected}
                className={cn(
                  "col-start-1 row-start-1 space-y-2 transition-opacity duration-150",
                  isSelected
                    ? "opacity-100"
                    : "pointer-events-none invisible opacity-0 select-none"
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-foreground">
                    {milestone.title}
                  </h3>
                  <span className="text-[13px] font-medium text-muted-foreground">
                    {milestone.org}
                  </span>
                </div>
                <p className="text-[15px] leading-[1.7] text-foreground/85">
                  {milestone.summary}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-4 flex items-center justify-between pt-3 text-[13.5px]">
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
            className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Built with shadcn-echarts</span>
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>
    </div>
  )
}

export { UpwardCurveChart }
