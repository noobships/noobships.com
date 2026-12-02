"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { SkulletProvider } from "skullet/react"

import { SoundProvider } from "@/components/sound-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { DirectionProvider } from "@/components/ui/direction"
import { TooltipProvider } from "@/components/ui/tooltip"

const SKULLET_THEME = {
  light: {
    base: "rgb(0 0 0 / 0.06)",
    highlight: "rgb(255 255 255 / 0.72)",
  },
  dark: {
    base: "rgb(255 255 255 / 0.07)",
    highlight: "rgb(255 255 255 / 0.14)",
  },
  animation: "shimmer" as const,
  speed: "slow" as const,
  radius: "6px",
}

function SkulletThemeBridge({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme()
  const mode = resolvedTheme === "dark" ? "dark" : "light"

  return (
    <SkulletProvider mode={mode} theme={SKULLET_THEME} reveal="smart">
      {children}
    </SkulletProvider>
  )
}

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DirectionProvider direction="ltr">
      <ThemeProvider>
        <SkulletThemeBridge>
          <SoundProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </SoundProvider>
        </SkulletThemeBridge>
      </ThemeProvider>
    </DirectionProvider>
  )
}

export { Providers }
