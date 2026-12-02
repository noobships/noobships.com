import { EXPERIENCES } from "@/data/profile"
import {
  AgentNodeIcon,
  DesignSystemIcon,
  UpworkIcon,
} from "@/components/brand-icons"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

function CompanyLogos({ company }: { company: string }) {
  if (company.includes("ImagineArt")) {
    return (
      <div className="flex shrink-0 items-center gap-1.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/imagineart.jpg"
          alt="ImagineArt"
          width={28}
          height={28}
          className="size-7 rounded-md border border-line object-cover grayscale transition-[filter] duration-300 group-hover/company:grayscale-0"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/vyro.jpg"
          alt="Vyro"
          width={28}
          height={28}
          className="size-7 rounded-md border border-line object-cover grayscale transition-[filter] duration-300 group-hover/company:grayscale-0"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/chatly.jpg"
          alt="Chatly"
          width={28}
          height={28}
          className="size-7 rounded-md border border-line object-cover grayscale transition-[filter] duration-300 group-hover/company:grayscale-0"
        />
      </div>
    )
  }

  if (company.includes("DNDEV")) {
    return (
      <div className="flex shrink-0 items-center gap-1.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/dndev.jpg"
          alt="DNDEV"
          width={28}
          height={28}
          className="size-7 rounded-md border border-line object-cover grayscale transition-[filter] duration-300 group-hover/company:grayscale-0"
        />
        <div className="flex size-7 items-center justify-center rounded-md border border-line bg-background p-1.5 text-muted-foreground">
          <UpworkIcon className="size-full" />
        </div>
      </div>
    )
  }

  if (company.includes("GYB")) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/logos/gyb.jpg"
        alt="GYB Commerce"
        width={28}
        height={28}
        className="size-7 shrink-0 rounded-md border border-line object-cover grayscale transition-[filter] duration-300 group-hover/company:grayscale-0"
      />
    )
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/logos/reacherx.jpg"
      alt="ReacherX"
      width={28}
      height={28}
      className="size-7 shrink-0 rounded-md border border-line object-cover grayscale transition-[filter] duration-300 group-hover/company:grayscale-0"
    />
  )
}

function RoleMark({ title }: { title: string }) {
  const lower = title.toLowerCase()

  if (lower.includes("ui/ux")) {
    return (
      <div className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-md border border-line bg-background text-muted-foreground">
        <DesignSystemIcon className="size-3.5" />
      </div>
    )
  }

  if (lower.includes("tooling") || (lower.includes("founder") && !lower.includes("co-founder"))) {
    return (
      <div className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-md border border-line bg-background text-muted-foreground">
        <AgentNodeIcon className="size-3.5" />
      </div>
    )
  }

  if (lower.includes("product manager")) {
    return (
      <div className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-md border border-line bg-background text-muted-foreground">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-3.5"
        >
          <path
            d="M12 3 20 7.5 12 12 4 7.5 12 3ZM4 12.5 12 17l8-4.5M4 16.5 12 21l8-4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-md border border-line bg-background text-muted-foreground">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="size-3.5"
      >
        <path
          d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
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
            <div className="flex items-start gap-3">
              <CompanyLogos company={company.company} />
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
                        className="absolute top-6 -bottom-6 start-[11.5px] w-px bg-line"
                      />
                    ) : null}

                    <RoleMark title={role.title} />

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
