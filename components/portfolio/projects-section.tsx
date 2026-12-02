import { ArrowUpRight } from "lucide-react"

import { PROJECTS } from "@/data/profile"
import { EditorialSection, SectionHeading } from "@/components/rail-shell"

function ProjectsSection() {
  return (
    <EditorialSection id="projects" className="space-y-8">
      <SectionHeading>Projects</SectionHeading>

      <div className="space-y-9">
        {PROJECTS.map((project) => {
          const proof = [project.highlight, ...project.metrics]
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
            <article key={project.id} className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {project.name}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>

                {project.links.length > 0 ? (
                  <div className="flex items-center gap-4 text-sm">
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

              <p className="text-[15px] leading-[1.68] text-foreground/80">
                {project.description}
              </p>

              {proof.length > 0 ? (
                <p className="font-mono text-xs text-muted-foreground">
                  {proof.join(" · ")}
                </p>
              ) : null}
            </article>
          )
        })}
      </div>
    </EditorialSection>
  )
}

export { ProjectsSection }
