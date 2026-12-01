"use client"

import { ArrowUpRight } from "lucide-react"

import { PROJECTS } from "@/data/profile"
import { Panel, PanelHeader, PanelTitle } from "@/components/rail-shell"
import { useAppSound } from "@/components/sound-provider"

function ProjectsSection() {
  const { play } = useAppSound()

  return (
    <Panel id="projects">
      <PanelHeader>
        <PanelTitle>Projects</PanelTitle>
      </PanelHeader>

      <div className="divide-y divide-line">
        {PROJECTS.map((project, index) => {
          const metaParts = [
            project.year,
            project.highlight,
            ...project.metrics,
          ].filter(Boolean)

          return (
            <article
              key={project.id}
              className="grid grid-cols-1 transition-colors hover:bg-surface/60 sm:grid-cols-[72px_1fr]"
            >
              <div className="hidden items-start justify-center border-e border-dashed border-line pt-5.5 font-mono text-xs text-muted-foreground sm:flex">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="space-y-2.5 px-4 py-5 sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-[17px]">
                    {project.name}
                  </h3>

                  {project.links.length > 0 ? (
                    <div className="flex items-center gap-4 text-sm">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => play("click")}
                          className="link-underline inline-flex items-center gap-0.5 font-medium text-foreground"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="size-3.5 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <p className="font-mono text-xs text-muted-foreground">
                  {metaParts.join(" · ")}
                </p>

                <p className="text-[15px] leading-[1.65] text-foreground/85">
                  {project.description}
                </p>

                <p className="pt-0.5 font-mono text-xs text-muted-foreground">
                  {project.tags.join(" / ")}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </Panel>
  )
}

export { ProjectsSection }
