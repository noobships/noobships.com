import { ArrowUpRight } from "lucide-react"

import { PROJECTS } from "@/data/profile"
import {
  AstraIcon,
  ReacherXIcon,
  ShadcnEChartsIcon,
} from "@/components/brand-icons"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

function ProjectMark({ id }: { id: string }) {
  if (id === "reacherx") {
    return (
      <div className="mt-0.5 size-9 shrink-0 overflow-hidden rounded-lg">
        <ReacherXIcon className="size-full" />
      </div>
    )
  }

  if (id === "astra-2") {
    return (
      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground">
        <AstraIcon className="size-5" />
      </div>
    )
  }

  if (id === "ai-graphs") {
    return (
      <div className="mt-0.5 size-9 shrink-0 overflow-hidden rounded-lg border border-line bg-background">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/chatly.jpg"
          alt="Chatly logo"
          width={36}
          height={36}
          className="size-full object-cover grayscale transition-[filter] duration-300 group-hover/project:grayscale-0"
        />
      </div>
    )
  }

  return (
    <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground">
      <ShadcnEChartsIcon className="size-4.5" />
    </div>
  )
}

function ProjectsSection() {
  return (
    <SectionBlock id="projects">
      <SectionHeader>
        <SectionTitle>Projects</SectionTitle>
      </SectionHeader>

      <div className="divide-y divide-line">
        {PROJECTS.map((project) => {
          const metaParts = [
            project.year,
            project.highlight,
            ...project.metrics,
          ]
            .filter(
              (item): item is string =>
                Boolean(item) &&
                item !== "Production Feature" &&
                item !== "Internal AI Tooling" &&
                item !== "Powers this site" &&
                item !== "Convex OSS"
            )
            .slice(0, 3)

          return (
            <article
              key={project.id}
              className="group/project flex items-start gap-4 px-5 py-6 sm:px-7"
            >
              <ProjectMark id={project.id} />

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="space-y-0.5">
                    <h3 className="text-[16px] font-medium tracking-[-0.015em] text-foreground">
                      {project.name}
                    </h3>
                    <p className="text-[13px] text-muted-foreground tabular-nums">
                      {metaParts.join(" · ")}
                    </p>
                  </div>

                  {project.links.length > 0 ? (
                    <div className="flex items-center gap-4 text-[13px]">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline inline-flex items-center gap-0.5 font-medium text-foreground"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="size-3.5 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <p className="text-[14.5px] leading-[1.68] text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </SectionBlock>
  )
}

export { ProjectsSection }
