"use client"

import { ArrowUpRight, Award, GraduationCap, Sparkles } from "lucide-react"

import { ACHIEVEMENTS, STACK_GROUPS } from "@/data/profile"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  RailDivider,
} from "@/components/rail-shell"
import { useAppSound } from "@/components/sound-provider"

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
  const { play } = useAppSound()

  return (
    <>
      <Panel id="stack">
        <PanelHeader>
          <PanelTitle>Stack</PanelTitle>
        </PanelHeader>

        <div className="divide-y divide-line">
          {STACK_GROUPS.map((group, index) => (
            <div
              key={group.label}
              className="grid grid-cols-1 sm:grid-cols-[200px_1fr]"
            >
              <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-sm font-medium text-foreground sm:border-e sm:border-b-0 sm:border-dashed sm:px-6 sm:py-4">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{group.label}</span>
              </div>

              <ul className="flex flex-wrap items-center gap-1.5 px-4 py-3 sm:px-6 sm:py-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="bg-surface px-2 py-0.5 font-mono text-[13px] text-foreground inset-ring-1 inset-ring-border"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Panel>

      <RailDivider />

      <Panel id="recognition">
        <PanelHeader>
          <PanelTitle>Recognition &amp; Education</PanelTitle>
        </PanelHeader>

        <div className="divide-y divide-line">
          {ACHIEVEMENTS.map((item) => {
            const Icon = getAchievementIcon(item.category)
            return (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 px-4 py-4 transition-colors hover:bg-surface/60 sm:px-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-line bg-surface">
                    <Icon className="size-4 text-foreground" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[15px] font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground">
                      {item.issuer} · {item.period}
                    </p>
                    <p className="text-sm leading-relaxed text-foreground/80">
                      {item.detail}
                    </p>
                  </div>
                </div>

                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => play("click")}
                    className="link-underline inline-flex shrink-0 items-center gap-0.5 pt-0.5 text-sm font-medium text-foreground"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                ) : null}
              </div>
            )
          })}
        </div>
      </Panel>
    </>
  )
}

export { StackAndAchievementsSection }
