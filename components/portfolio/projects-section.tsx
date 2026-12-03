import { ViewTransition } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { PROJECTS } from "@/data/profile"
import { ProjectMark } from "@/components/portfolio/project-mark"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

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
              className="group/project relative flex items-start gap-4 px-5 py-6 transition-colors hover:bg-accent/40 sm:px-7"
            >
              <ViewTransition
                name={`project-mark-${project.id}`}
                share="morph"
                default="none"
              >
                <ProjectMark id={project.id} className="mt-0.5" />
              </ViewTransition>

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="space-y-0.5">
                    <h3 className="text-[16px] font-medium tracking-[-0.015em] text-foreground">
                      <Link
                        href={`/projects/${project.id}`}
                        transitionTypes={["nav-forward"]}
                        className="after:absolute after:inset-0 group-hover/project:underline group-hover/project:decoration-foreground/40 group-hover/project:underline-offset-4"
                      >
                        {project.name}
                      </Link>
                    </h3>
                    <p className="text-[13px] text-muted-foreground tabular-nums">
                      {metaParts.join(" · ")}
                    </p>
                  </div>

                  {project.links.length > 0 ? (
                    <div className="relative z-10 flex items-center gap-4 text-[13px]">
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
