"use client"

import * as React from "react"
import { cn } from "cn"

function AskEveButton({
  prompt,
  children,
  className,
}: {
  prompt: string
  children: React.ReactNode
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
        "link-underline inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-opacity hover:opacity-80",
        className
      )}
    >
      {children}
    </button>
  )
}

export { AskEveButton }
