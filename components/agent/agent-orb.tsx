"use client"

import * as React from "react"
import { cn } from "cn"

import type { OrbState } from "@/components/orbs/canvas"
import { Orb29 } from "@/components/orbs/orb-29"
import { DotmSquare3 } from "@/components/ui/dotm-square-3"

interface AgentOrbProps {
  size?: number
  state?: OrbState
  paused?: boolean
  className?: string
}

const subscribeNoop = () => () => {}
const getWebGpuClientSnapshot = () =>
  typeof navigator !== "undefined" && "gpu" in navigator
const getWebGpuServerSnapshot = () => false

function AgentOrb({
  size = 24,
  state = "idle",
  paused = false,
  className,
}: AgentOrbProps) {
  const webGpuSupported = React.useSyncExternalStore(
    subscribeNoop,
    getWebGpuClientSnapshot,
    getWebGpuServerSnapshot
  )

  const params = React.useMemo(
    () => ({
      cells: size <= 20 ? 18 : size <= 32 ? 24 : 44,
    }),
    [size]
  )

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        className
      )}
    >
      {/* Fallback glyph visible before first WebGPU frame or on browsers without WebGPU */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full border border-line bg-background text-foreground">
        <DotmSquare3
          size={Math.max(10, Math.round(size * 0.52))}
          dotSize={size <= 24 ? 1.8 : 2.2}
          animated={!paused && state !== "idle"}
        />
      </span>

      {webGpuSupported ? (
        <Orb29
          size={size}
          state={state}
          params={params}
          paused={paused}
          className="relative z-10"
        />
      ) : null}
    </span>
  )
}

export { AgentOrb }
export type { OrbState }
