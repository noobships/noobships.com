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
  CornerDownLeft,
  RotateCcw,
  Square,
  X,
} from "lucide-react"

import { SITE_CONFIG } from "@/config/site"
import { useAppSound } from "@/components/sound-provider"
import { Button } from "@/components/ui/button"
import { DotmSquare3 } from "@/components/ui/dotm-square-3"
import { Kbd } from "@/components/ui/kbd"

const STARTER_PROMPTS = [
  "Why should a team hire Salman?",
  "Tell me about ReacherX and Convex OSS",
  "How does he combine design and engineering?",
] as const

const TOOL_LABELS: Record<string, string> = {
  get_portfolio_data: "Reading portfolio record",
  focus_section: "Focusing page section",
}

function getLiveStatusText(messages: readonly EveMessage[], busy: boolean): string {
  if (!busy) return "Ready"

  const lastMessage = messages[messages.length - 1]
  if (lastMessage?.role === "assistant") {
    for (let i = lastMessage.parts.length - 1; i >= 0; i -= 1) {
      const part = lastMessage.parts[i]
      if (part.type === "tool") {
        return TOOL_LABELS[part.name] ?? `Running ${part.name}`
      }
      if (part.type === "text" && part.text.trim().length > 0) {
        return "Writing reply"
      }
      if (part.type === "reasoning") {
        return "Thinking"
      }
    }
  }

  return "Thinking"
}

function extractFocusTarget(part: EveToolPart): { section: string; reason?: string } | null {
  if (part.name !== "focus_section") return null
  if (part.state === "streaming") return null
  const output = part.output as { section?: string; reason?: string } | undefined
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

  // Global Cmd/Ctrl + K shortcut to open/focus the agent drawer
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        play("toggle")
        setOpen((prev) => !prev)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [play])

  // Focus drawer composer whenever it opens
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

  // Keep transcript pinned to latest message
  React.useEffect(() => {
    if (!open || !scrollRef.current) return
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [open, agent.messages, isBusy])

  // Execute side-effect scrolling when Eve calls focus_section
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
      setOpen(true)
      setDraft("")
      play("send")
      try {
        await agent.send(trimmed)
      } catch {
        // Error state is surfaced cleanly via agent.error
      }
    },
    [agent, isResuming, play]
  )

  const handleDockChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value
    setDraft(nextValue)
    playKeystroke()
    if (nextValue.length > 0 && !open) {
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
      {/* Minimal floating bottom-center composer (visible while drawer is closed) */}
      {!open ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-5">
          <form
            onSubmit={handleFormSubmit}
            className="pointer-events-auto flex w-full max-w-lg items-center gap-2 rounded-full border border-border bg-background/95 ps-4 pe-1.5 py-1.5 shadow-lg backdrop-blur-md transition-[border-color,box-shadow] focus-within:border-foreground/50"
          >
            <input
              ref={dockInputRef}
              type="text"
              value={draft}
              onChange={handleDockChange}
              placeholder={`Ask about ${SITE_CONFIG.shortName}...`}
              aria-label={`Ask Eve about ${SITE_CONFIG.name}`}
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />

            {hasMessages ? (
              <button
                type="button"
                onClick={() => {
                  play("click")
                  setOpen(true)
                }}
                className="shrink-0 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:bg-accent"
              >
                {agent.messages.length} msgs
              </button>
            ) : (
              <span className="hidden shrink-0 items-center gap-0.5 pe-1 sm:inline-flex">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </span>
            )}

            <button
              type="submit"
              aria-label="Send message"
              onClick={() => {
                if (!draft.trim()) {
                  play("click")
                  setOpen(true)
                }
              }}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-90"
            >
              <ArrowUp className="size-4" />
            </button>
          </form>
        </div>
      ) : null}

      {/* Responsive UI SDK Drawer: centered bottom sheet on desktop, full viewport on mobile */}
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
        <DrawerBackdrop className="fixed inset-0 z-50 bg-background/60 backdrop-blur-[2px] transition-opacity duration-200 data-[closed]:opacity-0" />

        <DrawerContent
          aria-label="Ask Eve about Muhammad Salman Farooq"
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 flex flex-col bg-background text-foreground outline-none",
            // Mobile: full available width and height
            "h-dvh w-full",
            // Desktop: centered floating bottom architectural drawer
            "sm:inset-x-auto sm:left-1/2 sm:bottom-4 sm:h-[min(70vh,600px)] sm:w-full sm:max-w-2xl sm:-translate-x-1/2 sm:rounded-xl sm:border sm:border-border sm:shadow-2xl"
          )}
        >
          {/* Mobile swipe handle */}
          <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
            <DrawerHandle
              aria-label="Drag to dismiss"
              className="h-1 w-10 rounded-full bg-border"
            />
          </div>

          {/* Drawer header */}
          <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <div className="flex size-6 items-center justify-center border border-line bg-surface">
                {isBusy ? (
                  <DotmSquare3 size={14} dotSize={2.2} speed={1.2} />
                ) : (
                  <span className="size-1.5 rounded-full bg-foreground" />
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <DrawerTitle className="text-sm font-semibold tracking-tight text-foreground">
                  Ask Eve
                </DrawerTitle>
                <span
                  ref={morphChanges}
                  data-lunato="roll"
                  data-lunato-feel="calm"
                  className="font-mono text-xs text-muted-foreground"
                >
                  {statusText}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {hasMessages ? (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={handleReset}
                  aria-label="New conversation"
                  title="New conversation"
                >
                  <RotateCcw className="size-3.5" />
                </Button>
              ) : null}

              <DrawerClose
                aria-label="Close chat"
                className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="size-4" />
              </DrawerClose>
            </div>
          </div>

          {/* Conversation body */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-5 sm:px-5"
          >
            {!hasMessages ? (
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-1.5">
                  <p className="text-[15px] font-medium text-foreground">
                    Ask anything about {SITE_CONFIG.shortName}.
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Powered by Vercel Eve and grounded directly in his work,
                    design-engineering experience, and open-source projects.
                  </p>
                </div>

                <div className="space-y-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendText(prompt)}
                      className="flex w-full items-center justify-between border border-line bg-surface/50 px-3.5 py-2.5 text-start text-sm text-foreground transition-colors hover:border-foreground/30 hover:bg-surface"
                    >
                      <span>{prompt}</span>
                      <CornerDownLeft className="size-3.5 shrink-0 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {agent.messages.map((message) => {
                  const isUser = message.role === "user"
                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex flex-col gap-1.5",
                        isUser ? "items-end" : "items-start"
                      )}
                    >
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {isUser ? "You" : "Eve"}
                      </span>

                      <div
                        className={cn(
                          "max-w-[90%] space-y-2 text-[15px] leading-[1.65]",
                          isUser
                            ? "rounded-lg bg-foreground px-3.5 py-2 text-background"
                            : "w-full text-foreground"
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
                            const label =
                              TOOL_LABELS[part.name] ?? part.name
                            const focusTarget = extractFocusTarget(part)
                            const isToolStreaming = part.state === "streaming"

                            return (
                              <div
                                key={part.callId}
                                className="flex items-center justify-between gap-2 border-s-2 border-line ps-3 py-0.5 font-mono text-xs text-muted-foreground"
                              >
                                <span className="inline-flex items-center gap-2">
                                  {isToolStreaming ? (
                                    <DotmSquare3 size={12} dotSize={2} />
                                  ) : (
                                    <span className="size-1.5 rounded-full bg-foreground/60" />
                                  )}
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
                                      play("click")
                                      setOpen(false)
                                      document
                                        .getElementById(focusTarget.section)
                                        ?.scrollIntoView({ behavior: "smooth" })
                                    }}
                                    className="link-underline text-foreground"
                                  >
                                    View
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
                  <div className="flex items-center gap-2.5 pt-1 text-xs text-muted-foreground">
                    <DotmSquare3 size={16} dotSize={2.5} speed={1.25} />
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
                  <div className="border border-line bg-surface p-3 text-xs leading-relaxed text-foreground">
                    <p className="font-medium">Could not reach Eve.</p>
                    <p className="mt-1 font-mono text-muted-foreground">
                      {agent.error.message} — configure{" "}
                      <code>AI_GATEWAY_API_KEY</code> in{" "}
                      <code>.env.local</code> or run <code>npx eve dev</code>.
                    </p>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Drawer composer */}
          <form
            onSubmit={handleFormSubmit}
            className="border-t border-line bg-background p-3 sm:px-4 sm:py-3"
          >
            <div className="flex items-center gap-2 rounded-lg border border-border bg-surface/60 ps-3.5 pe-1.5 py-1.5 focus-within:border-foreground/50">
              <input
                ref={drawerInputRef}
                type="text"
                value={draft}
                onChange={handleDrawerInputChange}
                disabled={isResuming}
                placeholder={`Ask about ${SITE_CONFIG.shortName}...`}
                aria-label="Message Eve"
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />

              {isBusy ? (
                <button
                  type="button"
                  onClick={handleCancel}
                  aria-label="Stop generating"
                  className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-accent"
                >
                  <Square className="size-3 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!draft.trim() || isResuming}
                  aria-label="Send message"
                  className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground text-background transition-opacity hover:opacity-90 disabled:opacity-30"
                >
                  <ArrowUp className="size-4" />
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
