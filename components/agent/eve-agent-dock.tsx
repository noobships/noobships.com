"use client"

import * as React from "react"
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerHandle,
  DrawerTitle,
} from "@ui-sdk/react/drawer"
import { cn } from "cn"
import {
  type EveMessage,
  type EveToolPart,
  useEveAgent,
} from "eve/react"
import { morphChanges } from "lunato"
import {
  ArrowUp,
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  RotateCcw,
  Sparkles,
  Square,
  X,
} from "lucide-react"

import { SITE_CONFIG } from "@/config/site"
import { useAppSound } from "@/components/sound-provider"
import { DotmSquare3 } from "@/components/ui/dotm-square-3"
import { Kbd } from "@/components/ui/kbd"

interface StarterPrompt {
  prompt: string
  subtitle: string
  tag: string
  icon: "fit" | "oss" | "ai" | "curve"
}

const STARTER_PROMPTS: readonly StarterPrompt[] = [
  {
    prompt: "Why hire Salman as a Design Engineer?",
    subtitle: "4+ yrs across Figma systems, Next.js & production AI",
    tag: "Fit & craft",
    icon: "fit",
  },
  {
    prompt: "Walk me through ReacherX & Convex OSS",
    subtitle: "Open-source GTM stack with persistent agent memory",
    tag: "Open source",
    icon: "oss",
  },
  {
    prompt: "What AI products has he shipped?",
    subtitle: "Astra 2.0, AI Graphs, Vercel Eve & Azure AI",
    tag: "AI systems",
    icon: "ai",
  },
  {
    prompt: "Take me to his upward curve principle",
    subtitle: "Interactive trajectory & core craft philosophy",
    tag: "Navigate",
    icon: "curve",
  },
] as const

const TOOL_LABELS: Record<string, string> = {
  get_portfolio_data: "Reading portfolio",
  focus_section: "Navigating page",
}

function StarterIcon({ kind }: { kind: StarterPrompt["icon"] }) {
  switch (kind) {
    case "fit":
      return <Sparkles className="size-3.5 shrink-0" strokeWidth={1.75} />
    case "oss":
      return <Layers className="size-3.5 shrink-0" strokeWidth={1.75} />
    case "ai":
      return <Cpu className="size-3.5 shrink-0" strokeWidth={1.75} />
    case "curve":
      return <Compass className="size-3.5 shrink-0" strokeWidth={1.75} />
  }
}

function getLiveStatusText(
  messages: readonly EveMessage[],
  busy: boolean
): string {
  if (!busy) return ""

  const lastMessage = messages[messages.length - 1]
  if (lastMessage?.role === "assistant") {
    for (let i = lastMessage.parts.length - 1; i >= 0; i -= 1) {
      const part = lastMessage.parts[i]
      if (part.type === "tool") {
        return TOOL_LABELS[part.name] ?? `Running ${part.name}`
      }
      if (part.type === "text" && part.text.trim().length > 0) {
        return "Writing"
      }
      if (part.type === "reasoning") {
        return "Thinking"
      }
    }
  }

  return "Thinking"
}

function extractFocusTarget(
  part: EveToolPart
): { section: string; reason?: string } | null {
  if (part.name !== "focus_section") return null
  if (part.state === "streaming") return null
  const output = part.output as
    | { section?: string; reason?: string }
    | undefined
  if (output && typeof output.section === "string") {
    return { section: output.section, reason: output.reason }
  }
  return null
}

function EveAgentDock() {
  const { play } = useAppSound()
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const drawerInputRef = React.useRef<HTMLInputElement | null>(null)
  const dockInputRef = React.useRef<HTMLInputElement | null>(null)
  const scrollRef = React.useRef<HTMLDivElement | null>(null)
  const lastKeySoundRef = React.useRef(0)
  const handledFocusCallsRef = React.useRef<Set<string>>(new Set())

  const agent = useEveAgent({
    onFinish: () => {
      play("receive")
    },
  })

  const isBusy = agent.status === "busy"
  const isResuming = agent.status === "resuming"
  const hasMessages = agent.messages.length > 0
  const statusText = getLiveStatusText(agent.messages, isBusy)

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((prev) => {
          play(prev ? "click" : "open")
          return !prev
        })
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [play])

  React.useEffect(() => {
    if (!open) return
    const frame = window.requestAnimationFrame(() => {
      const input = drawerInputRef.current
      if (!input) return
      input.focus()
      const len = input.value.length
      input.setSelectionRange(len, len)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [open])

  React.useEffect(() => {
    if (!open || !scrollRef.current) return
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [open, agent.messages, isBusy])

  React.useEffect(() => {
    for (const message of agent.messages) {
      if (message.role !== "assistant") continue
      for (const part of message.parts) {
        if (part.type !== "tool") continue
        if (handledFocusCallsRef.current.has(part.callId)) continue
        const target = extractFocusTarget(part)
        if (!target) continue
        handledFocusCallsRef.current.add(part.callId)
        const el = document.getElementById(target.section)
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }
    }
  }, [agent.messages])

  const playKeystroke = React.useCallback(() => {
    const now = performance.now()
    if (now - lastKeySoundRef.current > 35) {
      lastKeySoundRef.current = now
      play("key")
    }
  }, [play])

  const sendText = React.useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || isResuming) return
      if (!open) {
        setOpen(true)
      }
      setDraft("")
      play("send")
      try {
        await agent.send(trimmed)
      } catch {
        // Error surfaced cleanly via agent.error
      }
    },
    [agent, isResuming, open, play]
  )

  const handleDockChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value
    setDraft(nextValue)
    playKeystroke()
    if (nextValue.length > 0 && !open) {
      play("open")
      setOpen(true)
    }
  }

  const handleDrawerInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDraft(event.target.value)
    playKeystroke()
  }

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    void sendText(draft)
  }

  const handleReset = () => {
    play("click")
    handledFocusCallsRef.current.clear()
    agent.newSession()
    setDraft("")
    drawerInputRef.current?.focus()
  }

  const handleCancel = () => {
    play("click")
    void agent.cancel()
  }

  return (
    <>
      {/* Dead-center floating bottom composer (visible while drawer is closed) */}
      {!open ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 px-4">
          <form
            onSubmit={handleFormSubmit}
            className="pointer-events-auto mx-auto flex w-full max-w-[440px] items-center gap-2.5 rounded-full bg-background/92 ps-2 pe-1.5 py-1.5 ring-1 ring-foreground/14 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-[box-shadow,ring-color] focus-within:ring-foreground/40 dark:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.75)]"
          >
            <div
              aria-hidden="true"
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground text-background"
            >
              <DotmSquare3 size={14} dotSize={2.1} speed={1.75} />
            </div>

            <input
              ref={dockInputRef}
              type="text"
              value={draft}
              onChange={handleDockChange}
              placeholder="Ask Salman's AI agent..."
              aria-label={`Ask AI agent about ${SITE_CONFIG.name}`}
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-foreground outline-none placeholder:text-muted-foreground"
            />

            {hasMessages ? (
              <button
                type="button"
                data-sound="custom"
                onClick={() => {
                  play("open")
                  setOpen(true)
                }}
                className="shrink-0 rounded-full border border-line bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-foreground/40"
              >
                {agent.messages.length}
              </button>
            ) : (
              <span className="hidden shrink-0 items-center gap-0.5 pe-0.5 sm:inline-flex">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </span>
            )}

            <button
              type="submit"
              data-sound="custom"
              aria-label="Open AI agent or send message"
              onClick={() => {
                if (!draft.trim()) {
                  play("open")
                  setOpen(true)
                }
              }}
              className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85"
            >
              <ArrowUp className="size-3.5" />
            </button>
          </form>
        </div>
      ) : null}

      {/* Responsive UI SDK Drawer: dead-center floating sheet on desktop, full-viewport on mobile */}
      <Drawer
        side="bottom"
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen)
          if (!nextOpen) {
            play("click")
          }
        }}
      >
        <DrawerBackdrop className="fixed inset-0 z-50 bg-background/55 backdrop-blur-[3px] transition-opacity duration-200 data-[closed]:opacity-0" />

        <DrawerContent
          aria-label={`Eve AI Agent for ${SITE_CONFIG.name}`}
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 flex flex-col bg-background/96 text-foreground backdrop-blur-xl outline-none",
            // Mobile: full width & full viewport height
            "h-dvh w-full",
            // Desktop: dead-centered floating monochrome sheet
            "sm:bottom-5 sm:mx-auto sm:h-auto sm:max-h-[min(78vh,600px)] sm:w-[min(calc(100%-2rem),580px)] sm:rounded-2xl sm:ring-1 sm:ring-foreground/14 sm:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.24)] dark:sm:shadow-[0_24px_90px_-12px_rgba(0,0,0,0.85)]"
          )}
        >
          {/* Mobile swipe handle */}
          <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
            <DrawerHandle
              aria-label="Drag to dismiss"
              className="h-1 w-9 rounded-full bg-border"
            />
          </div>

          {/* Unmistakably AI Agent Header */}
          <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-foreground">
                <DotmSquare3
                  size={16}
                  dotSize={2.3}
                  speed={isBusy ? 1.1 : 2.1}
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <DrawerTitle className="text-[14px] font-semibold tracking-[-0.015em] text-foreground">
                    Eve
                  </DrawerTitle>
                  <span className="inline-flex items-center rounded border border-line px-1.5 py-px font-mono text-[10px] font-medium tracking-wider uppercase text-muted-foreground">
                    AI Agent
                  </span>
                  {isBusy ? (
                    <span
                      ref={morphChanges}
                      data-lunato="roll"
                      data-lunato-feel="calm"
                      className="font-mono text-[11.5px] text-muted-foreground"
                    >
                      {statusText}
                    </span>
                  ) : null}
                </div>
                <p className="truncate text-[12px] text-muted-foreground">
                  Trained on {SITE_CONFIG.name}&apos;s verified work &amp;
                  essays
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {hasMessages ? (
                <button
                  type="button"
                  data-sound="custom"
                  onClick={handleReset}
                  aria-label="New conversation"
                  className="inline-flex size-7.5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              ) : null}

              <DrawerClose
                data-sound="custom"
                aria-label="Close"
                className="inline-flex size-7.5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="size-4" />
              </DrawerClose>
            </div>
          </div>

          {/* Body: bespoke monochrome dossier & command prompt list when empty, transcript once active */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 sm:px-5"
          >
            {!hasMessages ? (
              <div className="flex min-h-full flex-col justify-between gap-4">
                <div className="space-y-4">
                  {/* Agent Provenance Dossier */}
                  <div className="flex items-start gap-3.5 rounded-xl border border-line bg-background p-3.5">
                    <div className="flex shrink-0 items-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={SITE_CONFIG.githubAvatarUrl}
                        alt={SITE_CONFIG.name}
                        width={32}
                        height={32}
                        className="size-8 rounded-full border border-line object-cover grayscale"
                      />
                      <span
                        aria-hidden="true"
                        className="-ms-2 flex size-5 items-center justify-center rounded-full border border-line bg-foreground text-[9px] font-bold tracking-tight text-background"
                      >
                        AI
                      </span>
                    </div>

                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground">
                        Personal AI representative for {SITE_CONFIG.shortName}
                      </p>
                      <p className="text-[12.5px] leading-[1.55] text-muted-foreground">
                        Answers questions strictly from his portfolio index,
                        shipping history, and essays — and can jump directly to
                        any section on the page.
                      </p>
                    </div>
                  </div>

                  {/* Structured Command Prompts */}
                  <div className="space-y-2">
                    <p className="px-0.5 text-[11px] font-medium tracking-[0.06em] uppercase text-muted-foreground/80">
                      Suggested prompts
                    </p>

                    <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-background">
                      {STARTER_PROMPTS.map((item) => (
                        <button
                          key={item.prompt}
                          type="button"
                          data-sound="custom"
                          onClick={() => void sendText(item.prompt)}
                          className="group flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-start transition-colors hover:bg-accent/55"
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span className="mt-0.5 text-muted-foreground transition-colors group-hover:text-foreground">
                              <StarterIcon kind={item.icon} />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13.5px] font-medium text-foreground">
                                {item.prompt}
                              </p>
                              <p className="truncate text-[12px] text-muted-foreground">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                            <span className="hidden sm:inline">{item.tag}</span>
                            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Grounding Footer */}
                <div className="flex items-center justify-between px-0.5 text-[11.5px] text-muted-foreground">
                  <span>Live portfolio index · Section jump tools</span>
                  <span className="hidden font-mono text-[11px] sm:inline">
                    Esc to close
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {agent.messages.map((message) => {
                  const isUser = message.role === "user"
                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex",
                        isUser ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "space-y-2 text-[14.5px] leading-[1.65]",
                          isUser
                            ? "max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3.5 py-2 text-background"
                            : "max-w-full text-foreground"
                        )}
                      >
                        {message.parts.map((part, idx) => {
                          if (part.type === "text") {
                            return (
                              <div
                                key={part.id ?? idx}
                                ref={isUser ? undefined : morphChanges}
                                data-lunato-feel={isUser ? undefined : "calm"}
                                className="whitespace-pre-wrap"
                              >
                                {part.text}
                              </div>
                            )
                          }

                          if (part.type === "tool") {
                            const label = TOOL_LABELS[part.name] ?? part.name
                            const focusTarget = extractFocusTarget(part)
                            const isToolStreaming = part.state === "streaming"

                            return (
                              <div
                                key={part.callId}
                                className="flex items-center justify-between gap-3 border-s border-line ps-2.5 font-mono text-xs text-muted-foreground"
                              >
                                <span className="inline-flex items-center gap-2">
                                  {isToolStreaming ? (
                                    <DotmSquare3 size={12} dotSize={2} />
                                  ) : null}
                                  <span>
                                    {label}
                                    {focusTarget?.reason
                                      ? ` · ${focusTarget.reason}`
                                      : ""}
                                  </span>
                                </span>

                                {focusTarget ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpen(false)
                                      document
                                        .getElementById(focusTarget.section)
                                        ?.scrollIntoView({ behavior: "smooth" })
                                    }}
                                    className="link-underline text-foreground"
                                  >
                                    Jump
                                  </button>
                                ) : null}
                              </div>
                            )
                          }

                          return null
                        })}
                      </div>
                    </div>
                  )
                })}

                {isBusy ? (
                  <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                    <DotmSquare3 size={14} dotSize={2.2} speed={1.25} />
                    <span
                      ref={morphChanges}
                      data-lunato="roll"
                      data-lunato-feel="calm"
                      className="font-mono"
                    >
                      {statusText}
                    </span>
                  </div>
                ) : null}

                {agent.error ? (
                  <div className="rounded-xl border border-line bg-background p-3 text-xs leading-relaxed text-foreground">
                    <p className="font-medium">Agent unavailable locally.</p>
                    <p className="mt-1 font-mono text-muted-foreground">
                      {agent.error.message} — add{" "}
                      <code>AI_GATEWAY_API_KEY</code> to <code>.env.local</code>{" "}
                      or deploy on Vercel.
                    </p>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Sleek bottom composer inside sheet */}
          <form
            onSubmit={handleFormSubmit}
            className="border-t border-line p-3 sm:p-3.5"
          >
            <div className="flex items-center gap-2 rounded-full border border-line bg-background ps-4 pe-1.5 py-1.5 transition-colors focus-within:border-foreground/40">
              <input
                ref={drawerInputRef}
                type="text"
                value={draft}
                onChange={handleDrawerInputChange}
                disabled={isResuming}
                placeholder="Ask Eve anything about Salman..."
                aria-label="Message"
                className="min-w-0 flex-1 bg-transparent text-[13.5px] text-foreground outline-none placeholder:text-muted-foreground"
              />

              {isBusy ? (
                <button
                  type="button"
                  data-sound="custom"
                  onClick={handleCancel}
                  aria-label="Stop"
                  className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-background text-foreground ring-1 ring-border transition-colors hover:bg-accent"
                >
                  <Square className="size-3 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  data-sound="custom"
                  disabled={!draft.trim() || isResuming}
                  aria-label="Send"
                  className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85 disabled:opacity-25"
                >
                  <ArrowUp className="size-3.5" />
                </button>
              )}
            </div>
          </form>
        </DrawerContent>
      </Drawer>
    </>
  )
}

export { EveAgentDock }
