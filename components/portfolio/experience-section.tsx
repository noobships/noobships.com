import { EXPERIENCES } from "@/data/profile"
import { EditorialSection, SectionHeading } from "@/components/rail-shell"

function ExperienceSection() {
  return (
    <EditorialSection id="experience" className="space-y-8">
      <SectionHeading>Experience</SectionHeading>

      <div className="space-y-10">
        {EXPERIENCES.map((company) => (
          <div
            key={company.company}
            className="grid grid-cols-1 gap-y-2 sm:grid-cols-[152px_1fr] sm:items-baseline sm:gap-x-6"
          >
            <div className="font-mono text-xs text-muted-foreground">
              {company.period}
            </div>

            <div className="space-y-5">
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                {company.company}
              </h3>

              {company.roles.map((role) => (
                <div
                  key={`${company.company}-${role.title}`}
                  className="space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-[15px] font-medium text-foreground">
                      {role.title}
                    </h4>
                    {company.roles.length > 1 ? (
                      <span className="font-mono text-xs text-muted-foreground">
                        {role.period}
                      </span>
                    ) : null}
                  </div>

                  <ul className="space-y-2 text-[15px] leading-[1.68] text-foreground/80">
                    {role.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </EditorialSection>
  )
}

export { ExperienceSection }
