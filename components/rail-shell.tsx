import * as React from "react"
import { cn } from "cn"

function RailContainer({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="rail-container"
      className={cn("mx-auto w-full max-w-3xl border-x border-line", className)}
      {...props}
    />
  )
}

function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="panel"
      className={cn("screen-line-bottom", className)}
      {...props}
    />
  )
}

function PanelHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="panel-header"
      className={cn(
        "screen-line-bottom flex items-baseline justify-between gap-4 px-4 py-3 sm:px-6",
        className
      )}
      {...props}
    />
  )
}

function PanelTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="panel-title"
      className={cn(
        "font-heading text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[26px]",
        className
      )}
      {...props}
    />
  )
}

function RailDivider({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="rail-divider"
      aria-hidden="true"
      className={cn("stripe-divider screen-line-bottom w-full", className)}
      {...props}
    />
  )
}

export { RailContainer, Panel, PanelHeader, PanelTitle, RailDivider }
