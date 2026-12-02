"use client"

import * as React from "react"
import { cn } from "cn"

import { DotmSquare3 } from "@/components/ui/dotm-square-3"

function AskEveButton({
  prompt,
  children = "Ask Agent",
  className,
}: {
  prompt: string
  children?: React.ReactNode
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
        "inline-flex h-8 cursor-pointer items-center gap-2 rounded-md border border-line bg-background px-3 text-[12.5px] font-medium text-foreground transition-colors hover:border-foreground/35 hover:bg-accent/60",
        className
      )}
    >
      <DotmSquare3 size={12} dotSize={1.8} animated={false} />
      <span>{children}</span>
    </button>
  )
}

export { AskEveButton }
