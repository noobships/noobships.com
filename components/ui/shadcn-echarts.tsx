"use client"

import * as React from "react"
import { cn } from "cn"
import * as echarts from "echarts/core"
import { LineChart, type LineSeriesOption } from "echarts/charts"
import {
  GridComponent,
  type GridComponentOption,
  MarkPointComponent,
  type MarkPointComponentOption,
  TooltipComponent,
  type TooltipComponentOption,
} from "echarts/components"
import { CanvasRenderer } from "echarts/renderers"

echarts.use([
  LineChart,
  GridComponent,
  TooltipComponent,
  MarkPointComponent,
  CanvasRenderer,
])

export type ShadcnEChartsOption = echarts.ComposeOption<
  | LineSeriesOption
  | GridComponentOption
  | TooltipComponentOption
  | MarkPointComponentOption
>

interface ShadcnEChartsProps {
  option: ShadcnEChartsOption
  className?: string
  onPointSelect?: (dataIndex: number) => void
  onPointHover?: (dataIndex: number) => void
}

function ShadcnECharts({
  option,
  className,
  onPointSelect,
  onPointHover,
}: ShadcnEChartsProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const instanceRef = React.useRef<echarts.ECharts | null>(null)
  const onSelectRef = React.useRef(onPointSelect)
  const onHoverRef = React.useRef(onPointHover)

  React.useEffect(() => {
    onSelectRef.current = onPointSelect
    onHoverRef.current = onPointHover
  }, [onPointSelect, onPointHover])

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const chart = echarts.init(el, undefined, { renderer: "canvas" })
    instanceRef.current = chart

    const handleClick = (params: { dataIndex?: number }) => {
      if (typeof params.dataIndex === "number") {
        onSelectRef.current?.(params.dataIndex)
      }
    }

    const handleMouseOver = (params: { dataIndex?: number }) => {
      if (typeof params.dataIndex === "number") {
        onHoverRef.current?.(params.dataIndex)
      }
    }

    chart.on("click", handleClick)
    chart.on("mouseover", handleMouseOver)

    const resizeObserver = new ResizeObserver(() => {
      chart.resize()
    })
    resizeObserver.observe(el)

    return () => {
      resizeObserver.disconnect()
      chart.off("click", handleClick)
      chart.off("mouseover", handleMouseOver)
      chart.dispose()
      instanceRef.current = null
    }
  }, [])

  React.useEffect(() => {
    instanceRef.current?.setOption(option, { notMerge: true })
  }, [option])

  return (
    <div
      ref={containerRef}
      data-slot="shadcn-echarts"
      className={cn("h-56 w-full sm:h-64", className)}
    />
  )
}

export { ShadcnECharts }
