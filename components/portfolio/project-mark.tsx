import { cn } from "cn"

import {
  AstraIcon,
  ReacherXIcon,
  ShadcnEChartsIcon,
} from "@/components/brand-icons"

function ProjectMark({
  id,
  className,
  grayscaleHover = true,
}: {
  id: string
  className?: string
  grayscaleHover?: boolean
}) {
  if (id === "reacherx") {
    return (
      <div
        className={cn(
          "size-9 shrink-0 overflow-hidden rounded-lg",
          className
        )}
      >
        <ReacherXIcon className="size-full" />
      </div>
    )
  }

  if (id === "astra-2") {
    return (
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground",
          className
        )}
      >
        <AstraIcon className="size-5" />
      </div>
    )
  }

  if (id === "ai-graphs") {
    return (
      <div
        className={cn(
          "size-9 shrink-0 overflow-hidden rounded-lg border border-line bg-background",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/chatly.jpg"
          alt="Chatly logo"
          width={36}
          height={36}
          className={cn(
            "size-full object-cover",
            grayscaleHover &&
              "grayscale transition-[filter] duration-300 group-hover/project:grayscale-0"
          )}
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground",
        className
      )}
    >
      <ShadcnEChartsIcon className="size-4.5" />
    </div>
  )
}

export { ProjectMark }
