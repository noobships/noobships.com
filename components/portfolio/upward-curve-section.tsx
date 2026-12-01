"use client"

import dynamic from "next/dynamic"
import { ArrowUpRight } from "lucide-react"

import { Panel, PanelHeader, PanelTitle } from "@/components/rail-shell"
import { useAppSound } from "@/components/sound-provider"

const UpwardCurveChart = dynamic(
  () =>
    import("@/components/portfolio/upward-curve-chart").then(
      (mod) => mod.UpwardCurveChart
    ),
  {
    ssr: false,
    loading: () => (
      <div>
        <div className="h-60 w-full animate-pulse bg-surface/60 sm:h-68" />
        <div className="h-9 border-y border-line bg-surface/30" />
        <div className="h-32 bg-background" />
      </div>
    ),
  }
)

function UpwardCurveSection() {
  const { play } = useAppSound()

  return (
    <Panel id="curve">
      <PanelHeader>
        <PanelTitle>Always Better Than the Last</PanelTitle>
        <a
          href="https://github.com/devs-tool/shadcn-echarts"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => play("click")}
          className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>shadcn-echarts</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </PanelHeader>

      <UpwardCurveChart />
    </Panel>
  )
}

export { UpwardCurveSection }
