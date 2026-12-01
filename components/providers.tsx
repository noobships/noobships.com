"use client"

import * as React from "react"

import { SoundProvider } from "@/components/sound-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { DirectionProvider } from "@/components/ui/direction"
import { TooltipProvider } from "@/components/ui/tooltip"

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DirectionProvider direction="ltr">
      <ThemeProvider>
        <SoundProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </SoundProvider>
      </ThemeProvider>
    </DirectionProvider>
  )
}

export { Providers }
