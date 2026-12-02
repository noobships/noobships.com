import * as React from "react"
import { cn } from "cn"

function PageContainer({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-container"
      className={cn("mx-auto w-full max-w-[700px] px-5 sm:px-6", className)}
      {...props}
    />
  )
}

function EditorialSection({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="editorial-section"
      className={cn("border-t border-line py-12 sm:py-14", className)}
      {...props}
    />
  )
}

function SectionHeading({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="section-heading"
      className={cn(
        "text-[13px] font-medium tracking-[0.04em] text-muted-foreground uppercase",
        className
      )}
      {...props}
    />
  )
}

export { PageContainer, EditorialSection, SectionHeading }
