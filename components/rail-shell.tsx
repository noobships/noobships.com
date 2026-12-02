import * as React from "react"
import { cn } from "cn"

function StructuredFrame({
  sidebar,
  children,
  className,
}: {
  sidebar?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="structured-frame"
      className={cn(
        "mx-auto grid w-full max-w-[1020px] grid-cols-1 min-[920px]:grid-cols-[208px_1fr]",
        className
      )}
    >
      <aside className="hidden border-s border-line px-6 py-8 min-[920px]:block">
        {sidebar}
      </aside>
      <div className="min-w-0 border-x border-line">{children}</div>
    </div>
  )
}

function SectionBlock({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="section-block"
      className={cn("border-b border-line", className)}
      {...props}
    />
  )
}

function SectionHeader({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="section-header"
      className={cn(
        "flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-7",
        className
      )}
      {...props}
    />
  )
}

function SectionTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="section-title"
      className={cn(
        "text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-[22px]",
        className
      )}
      {...props}
    />
  )
}

export { StructuredFrame, SectionBlock, SectionHeader, SectionTitle }
