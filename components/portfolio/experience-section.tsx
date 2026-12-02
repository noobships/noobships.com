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
          width={32}
          height={32}
          className="size-8 rounded-lg border border-line object-cover"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/vyro.jpg"
          alt="Vyro"
          width={32}
          height={32}
          className="size-8 rounded-lg border border-line object-cover"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/chatly.jpg"
          alt="Chatly"
          width={32}
          height={32}
          className="size-8 rounded-lg border border-line object-cover"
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
          width={32}
          height={32}
          className="size-8 rounded-lg border border-line object-cover"
        />
        <div className="flex size-8 items-center justify-center rounded-lg border border-line bg-background p-1.5">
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
        width={32}
        height={32}
        className="size-8 shrink-0 rounded-lg border border-line object-cover"
      />
    )
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/logos/reacherx.jpg"
      alt="ReacherX"
      width={32}
      height={32}
      className="size-8 shrink-0 rounded-lg border border-line object-cover"
    />
  )
}

function RoleMark({ title }: { title: string }) {
  const lower = title.toLowerCase()

  if (lower.includes("chatly")) {
    return (
      <div className="relative z-10 size-8 shrink-0 overflow-hidden rounded-lg border border-line bg-background">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/chatly.jpg"
          alt="Chatly"
          width={32}
          height={32}
          className="size-full object-cover"
        />
      </div>
    )
  }

  if (lower.includes("imagineart")) {
    return (
      <div className="relative z-10 size-8 shrink-0 overflow-hidden rounded-lg border border-line bg-background">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/imagineart.jpg"
          alt="ImagineArt"
          width={32}
          height={32}
          className="size-full object-cover"
        />
      </div>
    )
  }

  if (lower.includes("ui/ux")) {
    return (
      <div className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-background">
        <DesignSystemIcon className="size-4 text-foreground" />
      </div>
    )
  }

  if (lower.includes("founder") && !lower.includes("co-founder")) {
    return (
      <div className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-background">
        <AgentNodeIcon className="size-4 text-foreground" />
      </div>
    )
  }

  return (
    <div className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-background">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="size-4 text-foreground"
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
        <span className="text-[13px] font-medium text-muted-foreground">
          4+ years shipping
        </span>
      </SectionHeader>

      <div className="divide-y divide-line">
        {EXPERIENCES.map((company) => (
          <div key={company.company} className="px-5 py-6 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CompanyLogos company={company.company} />
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-foreground">
                  {company.company}
                </h3>
                {company.current ? (
                  <span
                    aria-label="Current role"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 text-[11px] font-medium text-foreground"
                  >
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    Active
                  </span>
                ) : null}
              </div>
              <span className="text-[13px] font-medium text-muted-foreground">
                {company.location}
              </span>
            </div>

            <div className="relative mt-5 space-y-6">
              {company.roles.map((role, roleIdx) => {
                const hasNext = roleIdx < company.roles.length - 1
                return (
                  <div
                    key={`${company.company}-${role.title}`}
                    className="relative flex items-start gap-3.5"
                  >
                    {/* Vertical timeline connector aligned dead-center under the 32px role icon */}
                    {hasNext ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-8 -bottom-6 start-[15.5px] w-px bg-line"
                      />
                    ) : null}

                    <RoleMark title={role.title} />

                    <div className="min-w-0 flex-1 space-y-2 pt-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-[15.5px] font-semibold tracking-[-0.015em] text-foreground">
                          {role.title}
                        </h4>
                        <span className="text-[13px] font-medium text-muted-foreground tabular-nums">
                          {role.period}
                        </span>
                      </div>

                      <ul className="space-y-1.5 text-[15px] leading-[1.68] text-foreground/80">
                        {role.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 size-1 shrink-0 rounded-full bg-foreground/45"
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
