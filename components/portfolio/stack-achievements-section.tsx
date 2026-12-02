import {
  ArrowUpRight,
  Award,
  Bot,
  Code2,
  Database,
  GraduationCap,
  PenTool,
  Sparkles,
} from "lucide-react"

import { ACHIEVEMENTS, STACK_GROUPS } from "@/data/profile"
import {
  SectionBlock,
  SectionHeader,
  SectionTitle,
} from "@/components/rail-shell"

function getStackIcon(label: string) {
  if (label.includes("Design")) return PenTool
  if (label.includes("Frontend")) return Code2
  if (label.includes("Backend")) return Database
  return Bot
}

function getAchievementIcon(
  category: (typeof ACHIEVEMENTS)[number]["category"]
) {
  switch (category) {
    case "Certification":
      return Award
    case "Open Source":
      return Sparkles
    case "Education":
      return GraduationCap
  }
}

function StackAndAchievementsSection() {
  return (
    <>
      <SectionBlock id="stack">
        <SectionHeader>
          <SectionTitle>Stack</SectionTitle>
        </SectionHeader>

        <div className="divide-y divide-line">
          {STACK_GROUPS.map((group) => {
            const Icon = getStackIcon(group.label)
            return (
              <div
                key={group.label}
                className="grid grid-cols-1 sm:grid-cols-[200px_1fr]"
              >
                <div className="flex items-start gap-2.5 border-b border-line px-5 py-4 text-sm font-medium text-foreground sm:border-e sm:border-b-0 sm:px-7">
                  <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <span>{group.label}</span>
                </div>

                <ul className="flex flex-wrap items-center gap-1.5 px-5 py-3.5 sm:px-7">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-line bg-background px-2.5 py-0.5 font-mono text-xs text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </SectionBlock>

      <SectionBlock id="recognition">
        <SectionHeader>
          <SectionTitle>Recognition &amp; Education</SectionTitle>
        </SectionHeader>

        <div className="divide-y divide-line">
          {ACHIEVEMENTS.map((item) => {
            const Icon = getAchievementIcon(item.category)
            return (
              <div
                key={item.id}
                className="flex items-start gap-4 px-5 py-5 sm:px-7"
              >
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center border border-line bg-background">
                  <Icon className="size-4 text-foreground" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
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
                        <span>Verify</span>
                        <ArrowUpRight className="size-3.5 text-muted-foreground" />
                      </a>
                    ) : null}
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.period === "Verified Credential"
                      ? item.issuer
                      : `${item.issuer} · ${item.period}`}
                  </p>
                  <p className="text-[15px] leading-[1.65] text-foreground/85">
                    {item.detail}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </SectionBlock>
    </>
  )
}

export { StackAndAchievementsSection }
