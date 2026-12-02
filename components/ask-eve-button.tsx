"use client"

import * as React from "react"
import { cn } from "cn"

import { DotmSquare3 } from "@/components/ui/dotm-square-3"

function AskEveButton({
  prompt,
  children = "Ask Agent",
  variant = "default",
  className,
}: {
  prompt: string
  children?: React.ReactNode
  variant?: "default" | "ghost"
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("noobships:ask-eve", { detail: { prompt } })
        )
      }}
      className={cn(
        "inline-flex cursor-pointer items-center font-medium transition-colors",
        variant === "ghost"
          ? "-ms-2 h-7 gap-1.5 rounded-md px-2 text-[12.5px] text-muted-foreground hover:bg-accent hover:text-foreground"
          : "h-8 gap-2 rounded-full bg-foreground px-3.5 text-[12.5px] text-background transition-opacity hover:opacity-85",
        className
      )}
    >
      <DotmSquare3 size={12} dotSize={1.8} animated={false} />
      <span>{children}</span>
    </button>
  )
}

export { AskEveButton }
