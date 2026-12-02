import { Bot, Briefcase, Code2, Compass, PenTool, Rocket } from "lucide-react"

import { EXPERIENCES } from "@/data/profile"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

function getRoleIcon(title: string) {
  const lower = title.toLowerCase()
  if (lower.includes("founder")) return Rocket
  if (lower.includes("tooling")) return Bot
  if (lower.includes("product manager")) return Compass
  if (lower.includes("lead")) return Code2
  if (lower.includes("ui/ux")) return PenTool
  return Briefcase
}

function ExperienceSection() {
  return (
    <SectionBlock id="experience">
      <SectionHeader>
        <SectionTitle>Experience</SectionTitle>
      </SectionHeader>

      <div className="divide-y divide-line">
        {EXPERIENCES.map((company) => (
          <div key={company.company} className="px-5 py-6 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex size-7 shrink-0 items-center justify-center border border-line bg-background font-mono text-xs font-semibold text-foreground">
                  {company.company.slice(0, 1)}
                </div>
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {company.company}
                </h3>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {company.location}
              </span>
            </div>

            <div className="relative mt-4 space-y-6">
              {company.roles.map((role, roleIdx) => {
                const RoleIcon = getRoleIcon(role.title)
                const hasNext = roleIdx < company.roles.length - 1
                return (
                  <div
                    key={`${company.company}-${role.title}`}
                    className="relative flex items-start gap-3.5"
                  >
                    {/* Vertical timeline connector aligned dead-center under the role icon */}
                    {hasNext ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-7 -bottom-6 start-[13.5px] w-px bg-line"
                      />
                    ) : null}

                    <div className="relative z-10 flex size-7 shrink-0 items-center justify-center border border-line bg-background">
                      <RoleIcon className="size-3.5 text-muted-foreground" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2 pt-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-[15px] font-medium text-foreground">
                          {role.title}
                        </h4>
                        <span className="font-mono text-xs text-muted-foreground">
                          {role.period}
                        </span>
                      </div>

                      <ul className="space-y-1.5 text-[15px] leading-[1.68] text-foreground/85">
                        {role.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 size-1 shrink-0 rounded-full bg-foreground/50"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </SectionBlock>
  )
}

export { ExperienceSection }
