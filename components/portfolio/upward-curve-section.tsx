"use client"

import dynamic from "next/dynamic"

import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

const UpwardCurveChart = dynamic(
  () =>
    import("@/components/portfolio/upward-curve-chart").then(
      (mod) => mod.UpwardCurveChart
    ),
  {
    ssr: false,
    loading: () => (
      <div>
        <div className="px-4 pt-5 pb-3 sm:px-6">
          <div className="h-56 w-full animate-pulse bg-foreground/[0.03] sm:h-64" />
        </div>
        <div className="h-[41px] border-y border-line" />
        <div className="h-[146px]" />
      </div>
    ),
  }
)

function UpwardCurveSection() {
  return (
    <SectionBlock id="curve">
      <SectionHeader>
        <SectionTitle>Always Better Than the Last</SectionTitle>
        <span className="hidden text-[13px] font-medium text-muted-foreground sm:inline">
          Operating principle
        </span>
      </SectionHeader>
      <UpwardCurveChart />
    </SectionBlock>
  )
}

export { UpwardCurveSection }
