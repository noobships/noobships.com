import { EXPERIENCES } from "@/data/profile"
import { ReacherXIcon } from "@/components/brand-icons"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

const COMPANY_LOGOS: Record<string, { src: string; alt: string }> = {
  ImagineArt: { src: "/logos/imagineart.jpg", alt: "ImagineArt" },
  "GYB Commerce": { src: "/logos/gyb.jpg", alt: "GYB Commerce" },
  DNDEV: { src: "/logos/dndev.jpg", alt: "DNDEV" },
}

function CompanyLogo({ company }: { company: string }) {
  if (company === "ReacherX") {
    return (
      <div className="mt-0.5 size-7 shrink-0 overflow-hidden rounded-md">
        <ReacherXIcon className="size-full" />
      </div>
    )
  }

  const logo = COMPANY_LOGOS[company]
  if (!logo) return null

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={logo.src}
      alt={logo.alt}
      width={28}
      height={28}
      className="mt-0.5 size-7 shrink-0 rounded-md border border-line object-cover grayscale transition-[filter] duration-300 group-hover/company:grayscale-0"
    />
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
            <div className="flex items-start gap-3">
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
                    className="relative flex items-start gap-3"
                  >
                    {hasNext ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-3 -bottom-8 start-[13.5px] w-px bg-line"
                      />
                    ) : null}

                    {/* Clean minimal timeline point aligned directly under the 28px company logo */}
                    <div
                      aria-hidden="true"
                      className="relative z-10 flex w-7 shrink-0 justify-center pt-[7px]"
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
