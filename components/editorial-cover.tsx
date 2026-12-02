import * as React from "react"
import { cn } from "cn"

interface EditorialCoverProps {
  lines: readonly string[]
  className?: string
}

function EditorialCover({ lines, className }: EditorialCoverProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-[16/10] w-full shrink-0 select-none items-center justify-center overflow-hidden rounded-lg border border-line bg-background py-5 sm:w-[210px]",
        className
      )}
    >
      <div className="flex w-full items-center justify-center border-y border-dashed border-line px-3.5 py-4 text-center">
        <p className="text-[19px] font-medium tracking-[-0.042em] leading-[1.08] text-foreground sm:text-[20px]">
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
