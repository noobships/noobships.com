import { EXPERIENCES } from "@/data/profile"
import { Panel, PanelHeader, PanelTitle } from "@/components/rail-shell"

function ExperienceSection() {
  return (
    <Panel id="experience">
      <PanelHeader>
        <PanelTitle>Experience</PanelTitle>
      </PanelHeader>

      <div className="divide-y divide-line">
        {EXPERIENCES.map((company) => (
          <div key={company.company} className="px-4 py-5 sm:px-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-[17px]">
                {company.company}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {company.period}
              </span>
            </div>

            <div className="mt-4 space-y-5">
              {company.roles.map((role) => (
                <div
                  key={`${company.company}-${role.title}`}
                  className="relative border-s border-line ps-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -start-[4px] size-1.75 rounded-full bg-foreground"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-[15px] font-medium text-foreground">
                      {role.title}
                    </h4>
                    <span className="font-mono text-xs text-muted-foreground">
                      {role.period} · {role.type}
                    </span>
                  </div>

                  <ul className="mt-2 space-y-1.5 text-[15px] leading-[1.65] text-foreground/85">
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
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

export { ExperienceSection }
