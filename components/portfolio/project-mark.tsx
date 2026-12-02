import { cn } from "cn"

import {
  AstraIcon,
  ChatlyIcon,
  ReacherXIcon,
  ShadcnEChartsIcon,
} from "@/components/brand-icons"

function ProjectMark({
  id,
  className,
}: {
  id: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground",
        className
      )}
    >
      {id === "reacherx" ? (
        <ReacherXIcon className="size-6.5" />
      ) : id === "astra-2" ? (
        <AstraIcon className="size-5.5" />
      ) : id === "ai-graphs" ? (
        <ChatlyIcon className="size-5.5" />
      ) : (
        <ShadcnEChartsIcon className="size-4.5" />
      )}
    </div>
  )
}

export { ProjectMark }
