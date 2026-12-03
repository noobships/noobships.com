import * as React from "react"
import { ViewTransition } from "react"
import { cn } from "cn"

import { PageTransition } from "@/components/page-transition"

function StructuredFrame({
  sidebar,
  children,
  className,
  transitionKey,
}: {
  sidebar?: React.ReactNode
  children: React.ReactNode
  className?: string
  transitionKey?: string
}) {
  return (
    <div
      data-slot="structured-frame"
      className={cn(
        "mx-auto grid w-full flex-1 grid-cols-1 min-[1160px]:grid-cols-[1fr_768px_1fr]",
        className
      )}
    >
      <aside className="hidden min-[1160px]:flex min-[1160px]:items-start min-[1160px]:justify-end pe-7 pt-8 xl:pe-10">
        {sidebar ? (
          <ViewTransition
            key={transitionKey ? `sidebar-${transitionKey}` : undefined}
            enter={{
              "nav-forward": "vt-sidebar-in",
              "nav-back": "vt-sidebar-in",
              default: "none",
            }}
            exit={{
              "nav-forward": "vt-sidebar-out",
              "nav-back": "vt-sidebar-out",
              default: "none",
            }}
            default="none"
          >
            {sidebar}
          </ViewTransition>
        ) : null}
      </aside>
      <div className="mx-auto flex w-full max-w-[768px] min-w-0 flex-col border-x border-line min-[1160px]:mx-0">
        <PageTransition key={transitionKey}>
          <div className="flex flex-1 flex-col">{children}</div>
        </PageTransition>
      </div>
      <div className="hidden min-[1160px]:block" aria-hidden="true" />
    </div>
  )
}

function SectionDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-6 w-full border-b border-line dot-band", className)}
    />
  )
}

function SectionBlock({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="section-block"
      className={cn("border-b border-line last:border-b-0", className)}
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
        "flex items-baseline justify-between gap-4 border-b border-line px-5 py-4 sm:px-7",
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
        "text-[23px] font-medium tracking-[-0.03em] leading-[1.15] text-foreground sm:text-[26px]",
        className
      )}
      {...props}
    />
  )
}

export {
  StructuredFrame,
  SectionDivider,
  SectionBlock,
  SectionHeader,
  SectionTitle,
}
