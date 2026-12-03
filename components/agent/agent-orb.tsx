"use client"

import * as React from "react"
import { cn } from "cn"
import { SkeletonBox } from "skullet/react"

import type { OrbState } from "@/components/orbs/canvas"
import { Orb29 } from "@/components/orbs/orb-29"

interface AgentOrbProps {
  size?: number
  state?: OrbState
  paused?: boolean
  className?: string
}

const subscribeNoop = () => () => {}
const getWebGpuClientSnapshot = () =>
  typeof navigator !== "undefined" && "gpu" in navigator
    ? "supported"
    : "unsupported"
const getWebGpuServerSnapshot = () => "pending" as const

function StaticOrbFallback({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className="size-full"
    >
      <circle cx="12" cy="12" r="11" className="fill-foreground/90" />
      <g className="fill-background/85">
        <rect x="8" y="8" width="2" height="2" rx="0.4" />
        <rect x="11" y="8" width="2" height="2" rx="0.4" />
        <rect x="14" y="11" width="2" height="2" rx="0.4" />
        <rect x="11" y="11" width="2" height="2" rx="0.4" />
        <rect x="8" y="14" width="2" height="2" rx="0.4" />
        <rect x="11" y="14" width="2" height="2" rx="0.4" />
      </g>
    </svg>
  )
}

function AgentOrb({
  size = 24,
  state = "idle",
  paused = false,
  className,
}: AgentOrbProps) {
  const gpuStatus = React.useSyncExternalStore(
    subscribeNoop,
    getWebGpuClientSnapshot,
    getWebGpuServerSnapshot
  )
  const [ready, setReady] = React.useState(false)

  const params = React.useMemo(
    () => ({
      cells: size <= 20 ? 18 : size <= 32 ? 24 : 44,
    }),
    [size]
  )

  const handleFirstFrame = React.useCallback(() => {
    setReady(true)
  }, [])

  const showSkeleton = gpuStatus === "pending" || (gpuStatus === "supported" && !ready)

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        className
      )}
    >
      {showSkeleton ? (
        <SkeletonBox
          width="100%"
          height="100%"
          radius="9999px"
          className="absolute inset-0 block"
        />
      ) : null}

      {gpuStatus === "unsupported" ? (
        <StaticOrbFallback size={size} />
      ) : null}

      {gpuStatus === "supported" ? (
        <Orb29
          size={size}
          state={state}
          params={params}
          paused={paused}
          onFirstFrame={handleFirstFrame}
          className="relative z-10"
        />
      ) : null}
    </span>
  )
}

export { AgentOrb }
export type { OrbState }
