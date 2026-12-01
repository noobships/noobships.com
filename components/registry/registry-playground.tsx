"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import { cn } from "cn"
import { morphChanges } from "lunato"
import { Check, Copy, GripVertical } from "lucide-react"
import { Group, Panel as MotionPanel, Separator } from "motion-panels/react"

import type { RegistryItemEntry } from "@/lib/registry"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"
import { DotmSquare3 } from "@/components/ui/dotm-square-3"

const MiniEChartPreview = dynamic(
  () =>
    import("@/components/ui/shadcn-echarts").then((mod) => {
      const { ShadcnECharts } = mod
      return function MiniCurve() {
        return (
          <ShadcnECharts
            className="h-44 w-full"
            option={{
              grid: { top: 18, right: 16, bottom: 24, left: 16 },
              xAxis: {
                type: "category",
                boundaryGap: false,
                data: ["v1", "v2", "v3", "v4", "v5"],
                axisTick: { show: false },
                axisLine: { lineStyle: { color: "rgba(128,128,128,0.25)" } },
                axisLabel: { color: "#737373", fontSize: 11 },
              },
              yAxis: { type: "value", show: false, min: 0, max: 110 },
              series: [
                {
                  type: "line",
                  smooth: 0.4,
                  data: [18, 34, 58, 79, 98],
                  lineStyle: { width: 2, color: "#737373" },
                  itemStyle: { color: "#737373" },
                  areaStyle: { color: "rgba(128,128,128,0.12)" },
                },
              ],
            }}
          />
        )
      }
    }),
  {
    ssr: false,
    loading: () => <div className="h-44 w-full animate-pulse bg-surface" />,
  }
)

const MINI_MATRIX: Array<0 | 1 | 2 | 3 | 4> = [
  0, 1, 2, 1, 0, 2, 3, 1, 2, 4, 3, 2, 1, 0, 1, 2, 3, 4, 2, 1, 0, 1, 3, 4, 2,
  1, 2, 3, 4, 3, 2, 1, 2, 4, 3,
]

function LiveComponentPreview({ name }: { name: string }) {
  const { play } = useAppSound()
  const [hoveredCount, setHoveredCount] = React.useState(1230)
  const [statusIdx, setStatusIdx] = React.useState(0)
  const statuses = ["Thinking", "Reading portfolio", "Writing reply"]

  if (name === "rail-shell") {
    return (
      <div className="w-full max-w-sm border-x border-line bg-background">
        <div className="border-b border-line px-4 py-2.5 text-sm font-semibold text-foreground">
          Panel Header
        </div>
        <div className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          Edge-to-edge architectural content sitting directly on the 1px rail.
        </div>
        <div className="diagonal-stripes h-6 border-y border-line" />
        <div className="px-4 py-3 font-mono text-xs text-foreground">
          Next section
        </div>
      </div>
    )
  }

  if (name === "shadcn-echarts") {
    return (
      <div className="w-full border border-line bg-background p-3">
        <MiniEChartPreview />
      </div>
    )
  }

  if (name === "github-contributions-cover") {
    return (
      <div
        className="w-full max-w-sm space-y-3 border border-line bg-background p-4"
        onMouseLeave={() => setHoveredCount(1230)}
      >
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-muted-foreground">noobships</span>
          <span className="font-medium text-foreground tabular-nums">
            <RollingNumber value={hoveredCount} duration={260} /> commits
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {MINI_MATRIX.map((level, idx) => (
            <button
              key={idx}
              type="button"
              onMouseEnter={() => {
                setHoveredCount(level * 4 + (idx % 3))
                play("key")
              }}
              aria-label={`Contribution cell ${idx + 1}`}
              className={cn(
                "aspect-square rounded-[2px] transition-transform hover:scale-125",
                level === 0 && "bg-foreground/[0.06]",
                level === 1 && "bg-foreground/22",
                level === 2 && "bg-foreground/44",
                level === 3 && "bg-foreground/70",
                level === 4 && "bg-foreground"
              )}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm space-y-3 border border-line bg-background p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DotmSquare3 size={16} dotSize={2.4} speed={1.2} />
          <span
            ref={morphChanges}
            data-lunato="roll"
            data-lunato-feel="calm"
            className="font-mono text-xs text-foreground"
          >
            {statuses[statusIdx]}
          </span>
        </div>
        <Button
          variant="outline"
          size="xs"
          onClick={() => {
            play("toggle")
            setStatusIdx((prev) => (prev + 1) % statuses.length)
          }}
          className="font-mono text-[11px]"
        >
          Cycle state
        </Button>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Type in the floating composer at the bottom of the screen (or press ⌘K)
        to test the live UI SDK drawer + Eve agent.
      </p>
    </div>
  )
}

type PackageManager = "pnpm" | "npx" | "bunx"

function buildInstallCommand(
  pm: PackageManager,
  origin: string,
  itemName: string
) {
  const url = `${origin}/r/${itemName}.json`
  switch (pm) {
    case "pnpm":
      return `pnpm dlx shadcn@latest add ${url}`
    case "npx":
      return `npx shadcn@latest add ${url}`
    case "bunx":
      return `bunx --bun shadcn@latest add ${url}`
  }
}

function RegistryPlayground({
  items,
  siteOrigin,
}: {
  items: RegistryItemEntry[]
  siteOrigin: string
}) {
  const { play } = useAppSound()
  const [selectedName, setSelectedName] = React.useState(
    items[0]?.name ?? "rail-shell"
  )
  const [pm, setPm] = React.useState<PackageManager>("pnpm")
  const [previewWidth, setPreviewWidth] = React.useState<`${number}%`>("46%")
  const [mobileTab, setMobileTab] = React.useState<"preview" | "code">(
    "preview"
  )
  const [copiedCmd, setCopiedCmd] = React.useState(false)
  const [copiedCode, setCopiedCode] = React.useState(false)

  const active = items.find((i) => i.name === selectedName) ?? items[0]
  if (!active) return null

  const primaryFile = active.files[0]
  const installCmd = buildInstallCommand(pm, siteOrigin, active.name)

  const handleCopyCommand = async () => {
    play("toggle")
    try {
      await navigator.clipboard.writeText(installCmd)
      setCopiedCmd(true)
      window.setTimeout(() => setCopiedCmd(false), 1600)
    } catch {
      // Ignore clipboard failures
    }
  }

  const handleCopySource = async () => {
    if (!primaryFile) return
    play("toggle")
    try {
      await navigator.clipboard.writeText(primaryFile.content)
      setCopiedCode(true)
      window.setTimeout(() => setCopiedCode(false), 1600)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <div>
      {/* Component selector rail */}
      <div
        role="tablist"
        aria-label="Registry components"
        className="grid grid-cols-2 border-b border-line divide-x divide-y divide-line sm:grid-cols-4 sm:divide-y-0"
      >
        {items.map((item) => {
          const isSelected = item.name === active.name
          return (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                play("click")
                setSelectedName(item.name)
              }}
              className={cn(
                "truncate px-3 py-2.5 text-center font-mono text-xs transition-colors",
                isSelected
                  ? "bg-foreground font-medium text-background"
                  : "bg-background text-muted-foreground hover:bg-surface hover:text-foreground"
              )}
            >
              {item.name}
            </button>
          )
        })}
      </div>

      {/* Selected item meta & install bar */}
      <div className="space-y-4 border-b border-line px-4 py-5 sm:px-6">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {active.title}
          </h2>
          <p className="text-[15px] leading-[1.6] text-foreground/85">
            {active.description}
          </p>
        </div>

        <div className="border border-line bg-surface/60">
          <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
            <div className="flex items-center gap-1 font-mono text-[11px]">
              {(["pnpm", "npx", "bunx"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    play("click")
                    setPm(option)
                  }}
                  className={cn(
                    "px-2 py-0.5 transition-colors",
                    pm === option
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopyCommand}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {copiedCmd ? (
                <>
                  <Check className="size-3 text-foreground" />
                  <span className="text-foreground">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <pre className="overflow-x-auto px-3.5 py-2.5 font-mono text-xs text-foreground">
            <code>{installCmd}</code>
          </pre>
        </div>
      </div>

      {/* Desktop: Resizable motion-panels split (Preview <-> Source) */}
      <div className="hidden md:block">
        <Group
          orientation="horizontal"
          className="flex h-[420px] w-full overflow-hidden"
        >
          <MotionPanel
            size={previewWidth}
            minSize="32%"
            maxSize="68%"
            onSizeChange={setPreviewWidth}
            className="dot-grid flex h-full items-center justify-center overflow-auto p-6"
          >
            <LiveComponentPreview name={active.name} />
          </MotionPanel>

          <Separator
            aria-label="Resize preview and source panes"
            className="group relative flex w-3 shrink-0 cursor-col-resize items-center justify-center border-x border-line bg-surface/70 transition-colors hover:bg-accent"
          >
            <GripVertical className="size-3 text-muted-foreground transition-colors group-hover:text-foreground" />
          </Separator>

          <MotionPanel className="flex h-full min-w-0 flex-col bg-background">
            <div className="flex items-center justify-between border-b border-line px-3.5 py-2 font-mono text-[11px] text-muted-foreground">
              <span className="truncate">{primaryFile?.path}</span>
              <button
                type="button"
                onClick={handleCopySource}
                className="inline-flex shrink-0 items-center gap-1 transition-colors hover:text-foreground"
              >
                {copiedCode ? (
                  <>
                    <Check className="size-3 text-foreground" />
                    <span className="text-foreground">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3" />
                    <span>Copy code</span>
                  </>
                )}
              </button>
            </div>
            <pre className="flex-1 overflow-auto p-4 font-mono text-[12px] leading-relaxed text-foreground/90">
              <code>{primaryFile?.content ?? ""}</code>
            </pre>
          </MotionPanel>
        </Group>
      </div>

      {/* Mobile: Clean tab toggle between Preview and Source */}
      <div className="md:hidden">
        <div className="grid grid-cols-2 border-b border-line divide-x divide-line">
          {(["preview", "code"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                play("click")
                setMobileTab(tab)
              }}
              className={cn(
                "py-2 font-mono text-xs capitalize transition-colors",
                mobileTab === tab
                  ? "bg-surface font-medium text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {mobileTab === "preview" ? (
          <div className="dot-grid flex min-h-64 items-center justify-center p-5">
            <LiveComponentPreview name={active.name} />
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[11px] text-muted-foreground">
              <span className="truncate">{primaryFile?.path}</span>
              <button
                type="button"
                onClick={handleCopySource}
                className="inline-flex items-center gap-1 text-foreground"
              >
                {copiedCode ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="max-h-96 overflow-auto p-4 font-mono text-xs leading-relaxed text-foreground/90">
              <code>{primaryFile?.content ?? ""}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

export { RegistryPlayground }
