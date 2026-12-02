"use client"

import dynamic from "next/dynamic"

import { EditorialSection, SectionHeading } from "@/components/rail-shell"

const UpwardCurveChart = dynamic(
  () =>
    import("@/components/portfolio/upward-curve-chart").then(
      (mod) => mod.UpwardCurveChart
    ),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-6">
        <div className="h-56 w-full animate-pulse rounded-xl bg-surface/60 ring-1 ring-border/70 sm:h-64" />
        <div className="h-9 w-full animate-pulse rounded-lg bg-surface" />
        <div className="h-20 w-full" />
      </div>
    ),
  }
)

function UpwardCurveSection() {
  return (
    <EditorialSection id="curve" className="space-y-6">
      <div className="space-y-1.5">
        <SectionHeading>Principle</SectionHeading>
        <p className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
          Always Better Than the Last
        </p>
      </div>

      <UpwardCurveChart />
    </EditorialSection>
  )
}

export { UpwardCurveSection }
