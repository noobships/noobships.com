import * as React from "react"
import { cn } from "cn"

interface EditorialCoverProps {
  lines: readonly string[]
  variant?: "thumbnail" | "hero"
  className?: string
}

function EditorialCover({
  lines,
  variant = "thumbnail",
  className,
}: EditorialCoverProps) {
  const isHero = variant === "hero"

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex select-none items-center justify-center overflow-hidden bg-background",
        isHero
          ? "w-full border-b border-line py-10 sm:py-14"
          : "aspect-[16/10] w-full shrink-0 rounded-lg border border-line py-5 sm:w-[210px]",
        className
      )}
    >
      <div
        className={cn(
          "flex w-full items-center justify-center border-y border-dashed border-line text-center",
          isHero ? "px-6 py-8 sm:px-10 sm:py-10" : "px-3.5 py-4"
        )}
      >
        <p
          className={cn(
            "font-medium text-foreground",
            isHero
              ? "text-[clamp(2rem,5.8vw,3.35rem)] tracking-[-0.048em] leading-[1.03]"
              : "text-[19px] tracking-[-0.042em] leading-[1.08] sm:text-[20px]"
          )}
        >
          {lines.map((line, index) => (
            <React.Fragment key={index}>
              {index > 0 ? <br /> : null}
              {line}
            </React.Fragment>
          ))}
        </p>
      </div>
    </div>
  )
}

export { EditorialCover }
