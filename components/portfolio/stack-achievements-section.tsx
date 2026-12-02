import { ArrowUpRight } from "lucide-react"

import { ACHIEVEMENTS, STACK_GROUPS } from "@/data/profile"
import { EditorialSection, SectionHeading } from "@/components/rail-shell"

function StackAndAchievementsSection() {
  return (
    <>
      <EditorialSection id="stack" className="space-y-7">
        <SectionHeading>Stack</SectionHeading>

        <div className="space-y-4">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 gap-y-1 sm:grid-cols-[152px_1fr] sm:items-baseline sm:gap-x-6"
            >
              <h3 className="text-sm font-medium text-muted-foreground">
                {group.label}
              </h3>
              <p className="text-[15px] leading-[1.68] text-foreground">
                {group.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </EditorialSection>

      <EditorialSection id="recognition" className="space-y-7">
        <SectionHeading>Recognition &amp; Education</SectionHeading>

        <div className="space-y-7">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-y-1 sm:grid-cols-[152px_1fr] sm:items-baseline sm:gap-x-6"
            >
              <div className="font-mono text-xs text-muted-foreground">
                {item.period === "Verified Credential" ? item.issuer : item.period}
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-0.5 text-sm font-medium text-foreground"
                    >
                      <span>View</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" />
                    </a>
                  ) : null}
                </div>
                <p className="text-[15px] leading-[1.65] text-foreground/80">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </EditorialSection>
    </>
  )
}

export { StackAndAchievementsSection }
