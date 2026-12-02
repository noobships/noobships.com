import { ArrowUpRight, GraduationCap } from "lucide-react"

import { ACHIEVEMENTS, STACK_GROUPS } from "@/data/profile"
import {
  ConvexIcon,
  MicrosoftIcon,
  getStackItemIcon,
} from "@/components/brand-icons"
import {
  SectionBlock,
  SectionDivider,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

function AchievementMark({ id }: { id: string }) {
  if (id === "azure-ai") {
    return (
      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground">
        <MicrosoftIcon className="size-4.5" />
      </div>
    )
  }

  if (id === "convex-oss") {
    return (
      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground">
        <ConvexIcon className="size-5" />
      </div>
    )
  }

  return (
    <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground">
      <GraduationCap className="size-4.5" strokeWidth={1.65} />
    </div>
  )
}

function StackAndAchievementsSection() {
  return (
    <>
      <SectionBlock id="stack">
        <SectionHeader>
          <SectionTitle>Stack</SectionTitle>
        </SectionHeader>

        <div className="divide-y divide-line">
          {STACK_GROUPS.map((group, groupIdx) => (
            <div
              key={group.label}
              className="grid grid-cols-1 sm:grid-cols-[210px_1fr]"
            >
              <div className="flex items-center gap-2.5 border-b border-line px-5 py-4 text-[14px] font-medium text-foreground sm:border-e sm:border-b-0 sm:px-7">
                <span className="font-mono text-[12px] text-muted-foreground tabular-nums">
                  {String(groupIdx + 1).padStart(2, "0")}
                </span>
                <span>{group.label}</span>
              </div>

              <ul className="flex flex-wrap items-center gap-1.5 px-5 py-4 sm:px-7">
                {group.items.map((item) => {
                  const Icon = getStackItemIcon(item)
                  return (
                    <li
                      key={item}
                      className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-background px-2.5 text-[13px] text-foreground transition-colors hover:border-foreground/35"
                    >
                      {Icon ? (
                        <Icon className="size-3.5 shrink-0 text-muted-foreground" />
                      ) : null}
                      <span>{item}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </SectionBlock>

      <SectionDivider />

      <SectionBlock id="recognition">
        <SectionHeader>
          <SectionTitle>Recognition &amp; Education</SectionTitle>
        </SectionHeader>

        <div className="divide-y divide-line">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4 px-5 py-6 sm:px-7"
            >
              <AchievementMark id={item.id} />

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="space-y-0.5">
                    <h3 className="text-[15.5px] font-medium tracking-[-0.015em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-muted-foreground">
                      {item.period === "Verified Credential"
                        ? item.issuer
                        : `${item.issuer} · ${item.period}`}
                    </p>
                  </div>

                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-0.5 text-[13px] font-medium text-foreground"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" />
                    </a>
                  ) : null}
                </div>

                <p className="text-[14.5px] leading-[1.68] text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>
    </>
  )
}

export { StackAndAchievementsSection }
