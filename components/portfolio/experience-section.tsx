import { EXPERIENCES } from "@/data/profile"
import {
  DndevIcon,
  GybCommerceIcon,
  ImagineArtIcon,
  ReacherXIcon,
} from "@/components/brand-icons"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

function CompanyLogo({ company }: { company: string }) {
  return (
    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground">
      {company === "ReacherX" ? (
        <ReacherXIcon className="size-6" />
      ) : company === "ImagineArt" ? (
        <ImagineArtIcon className="size-5.5" />
      ) : company === "GYB Commerce" ? (
        <GybCommerceIcon className="size-7" />
      ) : (
        <DndevIcon className="size-7" />
      )}
    </div>
  )
}

function ExperienceSection() {
  return (
    <SectionBlock id="experience">
      <SectionHeader>
        <SectionTitle>Experience</SectionTitle>
      </SectionHeader>

      <div className="divide-y divide-line">
        {EXPERIENCES.map((company) => (
          <div
            key={company.company}
            className="group/company px-5 py-6 sm:px-7"
          >
            <div className="flex items-start gap-3.5">
              <CompanyLogo company={company.company} />
              <div className="min-w-0 space-y-0.5">
                <h3 className="text-[17px] font-medium tracking-[-0.02em] leading-snug text-foreground">
                  {company.company}
                </h3>
                <p className="text-[13px] text-muted-foreground">
                  {company.location}
                </p>
              </div>
            </div>

            <div className="relative mt-5 space-y-6">
              {company.roles.map((role, roleIdx) => {
                const hasNext = roleIdx < company.roles.length - 1
                return (
                  <div
                    key={`${company.company}-${role.title}`}
                    className="relative flex items-start gap-3.5"
                  >
                    {hasNext ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-3 -bottom-8 start-[15.5px] w-px bg-line"
                      />
                    ) : null}

                    {/* Clean minimal timeline point aligned directly under the 32px company mark */}
                    <div
                      aria-hidden="true"
                      className="relative z-10 flex w-8 shrink-0 justify-center pt-[7px]"
                    >
                      <span className="size-[7px] rounded-full bg-foreground/75 ring-4 ring-background" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div className="space-y-0.5">
                        <h4 className="text-[15px] font-medium tracking-[-0.01em] leading-snug text-foreground">
                          {role.title}
                        </h4>
                        <p className="text-[13px] text-muted-foreground tabular-nums">
                          {role.period} · {role.type}
                        </p>
                      </div>

                      <ul className="space-y-1.5 text-[14.5px] leading-[1.68] text-muted-foreground">
                        {role.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground/60"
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
