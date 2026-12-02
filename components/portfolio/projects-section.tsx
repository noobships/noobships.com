import { ArrowUpRight } from "lucide-react"

import { PROJECTS } from "@/data/profile"
import { ShadcnEChartsIcon } from "@/components/brand-icons"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

const PROJECT_LOGOS: Record<string, { src: string; alt: string }> = {
  reacherx: { src: "/logos/reacherx.jpg", alt: "ReacherX logo" },
  "astra-2": { src: "/logos/chatly.jpg", alt: "Chatly logo" },
  "ai-graphs": { src: "/logos/imagineart.jpg", alt: "ImagineArt logo" },
}

function ProjectMark({ id }: { id: string }) {
  const logo = PROJECT_LOGOS[id]
  if (logo) {
    return (
      <div className="mt-0.5 size-10 shrink-0 overflow-hidden rounded-lg border border-line bg-background">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logo.src}
          alt={logo.alt}
          width={40}
          height={40}
          className="size-full object-cover"
        />
      </div>
    )
  }

  return (
    <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-background">
      <ShadcnEChartsIcon className="size-5 text-foreground" />
    </div>
  )
}

function ProjectsSection() {
  return (
    <SectionBlock id="projects">
      <SectionHeader>
        <SectionTitle>Projects</SectionTitle>
        <span className="text-[13px] font-medium text-muted-foreground tabular-nums">
          {PROJECTS.length} shipped
        </span>
      </SectionHeader>

      <div className="divide-y divide-line">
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
            <article
              key={project.id}
              className="flex items-start gap-4 px-5 py-6 sm:px-7"
            >
              <ProjectMark id={project.id} />

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-foreground">
                      {project.name}
                    </h3>
                    <span className="text-[13px] font-medium text-muted-foreground tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  {project.links.length > 0 ? (
                    <div className="flex items-center gap-4 text-[13.5px]">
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

                <p className="text-[14.5px] font-medium leading-snug text-foreground/90">
                  {project.tagline}
                </p>

                <p className="text-[15px] leading-[1.68] text-foreground/75">
                  {project.description}
                </p>

                {proof.length > 0 ? (
                  <p className="pt-0.5 text-[12.5px] font-medium text-muted-foreground">
                    {proof.join(" · ")}
                  </p>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </SectionBlock>
  )
}

export { ProjectsSection }
