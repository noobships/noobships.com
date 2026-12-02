"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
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
import { ArrowUp, RotateCcw, Square, X } from "lucide-react"
import { motion } from "motion/react"

import { AgentOrb, type OrbState } from "@/components/agent/agent-orb"
import { useAppSound } from "@/components/sound-provider"
import { DotmSquare3 } from "@/components/ui/dotm-square-3"
import { Kbd } from "@/components/ui/kbd"

function buildPageContext(pathname: string): Record<string, string> {
  const pageTitle = typeof document !== "undefined" ? document.title : ""
  const writingMatch = pathname.match(/^\/writing\/([^/]+)$/)
  if (writingMatch) {
    return {
      pathname,
      pageType: "blog-post",
      slug: writingMatch[1],
      pageTitle,
    }
  }

  const projectMatch = pathname.match(/^\/projects\/([^/]+)$/)
  if (projectMatch) {
    return {
      pathname,
      pageType: "project-breakdown",
      slug: projectMatch[1],
      pageTitle,
    }
  }

  if (pathname === "/writing") {
    return { pathname, pageType: "writing-index", pageTitle }
  }

  if (pathname === "/") {
    return { pathname, pageType: "home", pageTitle }
  }

  return { pathname, pageType: "page", pageTitle }
}

const TOOL_LABELS: Record<string, string> = {
  get_portfolio_data: "Reading portfolio",
  focus_section: "Navigating page",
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

function getOrbState(
  messages: readonly EveMessage[],
  busy: boolean
): OrbState {
  if (!busy) return "idle"
  const status = getLiveStatusText(messages, busy)
  return status === "Writing" ? "speaking" : "thinking"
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

/**
 * Context-aware dock visibility:
 * - Visible near the top of the page for effortless arrival orientation.
 * - Tucks away while scrolling down (reading mode) so prose is 100% unobstructed.
 * - Stays hidden in the footer zone so it never overlaps the noobships wordmark.
 * - Reappears on deliberate upward scroll (48px threshold) when re-orienting.
 * - Locked visible whenever focused, holding a draft, or running a turn.
 */
function useDockVisibility(pinnedVisible: boolean, pathname: string) {
  const [scrollState, setScrollState] = React.useState({
    pathname,
    visible: true,
  })

  React.useEffect(() => {
    let lastY = window.scrollY
    let upwardTravel = 0
    let rafId: number | null = null

    const setVisibleForPath = (nextVisible: boolean) => {
      setScrollState((prev) =>
        prev.pathname === pathname && prev.visible === nextVisible
          ? prev
          : { pathname, visible: nextVisible }
      )
    }

    const evaluate = () => {
      const y = window.scrollY
      const delta = y - lastY
      lastY = y

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const distanceFromBottom = scrollable - y
      const inFooterZone = scrollable > 220 && distanceFromBottom < 140

      if (inFooterZone) {
        upwardTravel = 0
        setVisibleForPath(false)
        return
      }

      if (y < 120) {
        upwardTravel = 0
        setVisibleForPath(true)
        return
      }

      if (delta > 6) {
        upwardTravel = 0
        setVisibleForPath(false)
      } else if (delta < 0) {
        upwardTravel += Math.abs(delta)
        if (upwardTravel >= 48) {
          setVisibleForPath(true)
        }
      }
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        evaluate()
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [pathname])

  const routeVisible =
    scrollState.pathname === pathname ? scrollState.visible : true

  return pinnedVisible || routeVisible
}

function EveAgentDock() {
  const pathname = usePathname() ?? "/"
  const { play } = useAppSound()
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [dockFocused, setDockFocused] = React.useState(false)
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
  const orbState = getOrbState(agent.messages, isBusy)
  const dockVisible = useDockVisibility(
    dockFocused || draft.trim().length > 0 || isBusy,
    pathname
  )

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
        await agent.send(trimmed, {
          clientContext: buildPageContext(pathname),
        })
      } catch {
        // Error surfaced cleanly via agent.error
      }
    },
    [agent, isResuming, open, pathname, play]
  )

  React.useEffect(() => {
    function onAskEve(event: Event) {
      const detail = (event as CustomEvent<{ prompt?: string }>).detail
      const prompt = detail?.prompt?.trim()
      if (!prompt) return
      void sendText(prompt)
    }

    function onOpenAgent() {
      play("open")
      setOpen(true)
    }

    window.addEventListener("noobships:ask-eve", onAskEve)
    window.addEventListener("noobships:open-agent", onOpenAgent)
    return () => {
      window.removeEventListener("noobships:ask-eve", onAskEve)
      window.removeEventListener("noobships:open-agent", onOpenAgent)
    }
  }, [play, sendText])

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
      {/* Context-aware floating bottom composer: visible on arrival & scroll-up, tucked away during reading & footer */}
      {!open ? (
        <motion.div
          aria-hidden={!dockVisible}
          initial={false}
          animate={{
            y: dockVisible ? 0 : 28,
            opacity: dockVisible ? 1 : 0,
            scale: dockVisible ? 1 : 0.96,
          }}
          transition={{ type: "spring", stiffness: 420, damping: 36 }}
          className="pointer-events-none fixed inset-x-0 bottom-5 z-40 px-4"
        >
          <form
            onSubmit={handleFormSubmit}
            className={cn(
              "mx-auto flex w-full max-w-[420px] items-center gap-2.5 rounded-full bg-background/92 ps-2 pe-1.5 py-1.5 ring-1 ring-foreground/14 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-[box-shadow,ring-color] focus-within:ring-foreground/35 dark:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.75)]",
              dockVisible ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <AgentOrb size={26} state={orbState} paused={!dockVisible} />

            <input
              ref={dockInputRef}
              type="text"
              value={draft}
              tabIndex={dockVisible ? 0 : -1}
              onFocus={() => setDockFocused(true)}
              onBlur={() => setDockFocused(false)}
              onChange={handleDockChange}
              placeholder="Ask Agent..."
              aria-label="Ask Agent"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-foreground outline-none placeholder:text-muted-foreground"
            />

            {hasMessages ? (
              <button
                type="button"
                tabIndex={dockVisible ? 0 : -1}
                data-sound="custom"
                onClick={() => {
                  play("open")
                  setOpen(true)
                }}
                className="shrink-0 rounded-full border border-line bg-background px-2 py-0.5 font-mono text-[11px] text-foreground transition-colors hover:border-foreground/40"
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
              tabIndex={dockVisible ? 0 : -1}
              data-sound="custom"
              aria-label="Open AI chat or send message"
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
        </motion.div>
      ) : null}

      {/* Responsive UI SDK Drawer: dead-centered floating sheet on desktop, full-viewport on mobile */}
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
          aria-label="Agent"
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 flex flex-col bg-background/96 text-foreground backdrop-blur-xl outline-none",
            "h-dvh w-full",
            "sm:bottom-5 sm:mx-auto sm:h-auto sm:max-h-[min(74vh,540px)] sm:w-[min(calc(100%-2rem),520px)] sm:rounded-2xl sm:ring-1 sm:ring-foreground/14 sm:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.24)] dark:sm:shadow-[0_24px_90px_-12px_rgba(0,0,0,0.85)]"
          )}
        >
          {/* Mobile swipe handle */}
          <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
            <DrawerHandle
              aria-label="Drag to dismiss"
              className="h-1 w-9 rounded-full bg-border"
            />
          </div>

          {/* Quiet monochrome header */}
          <div
            className={cn(
              "flex items-center justify-between px-4 py-3 sm:px-5",
              hasMessages && "border-b border-line"
            )}
          >
            <div className="flex items-center gap-2.5">
              {open ? <AgentOrb size={22} state={orbState} /> : null}

              <DrawerTitle className="text-[14px] font-medium tracking-tight text-foreground">
                Agent
              </DrawerTitle>

              {isBusy ? (
                <span
                  ref={morphChanges}
                  data-lunato="roll"
                  data-lunato-feel="calm"
                  className="text-[12.5px] text-muted-foreground"
                >
                  {statusText}
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-1">
              {hasMessages ? (
                <button
                  type="button"
                  data-sound="custom"
                  onClick={handleReset}
                  aria-label="New conversation"
                  className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              ) : null}

              <DrawerClose
                data-sound="custom"
                aria-label="Close"
                className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="size-4" />
              </DrawerClose>
            </div>
          </div>

          {/* Body: Orb29 + Vercel-style centered display headline when empty, transcript once active */}
          <div
            ref={scrollRef}
            className={cn(
              "flex-1 overflow-y-auto",
              hasMessages
                ? "px-4 py-5 sm:px-5"
                : "flex flex-col items-center justify-center gap-6 py-8 sm:py-10"
            )}
          >
            {!hasMessages ? (
              <>
                {open ? <AgentOrb size={72} state="idle" /> : null}
                <div className="w-full border-y border-dashed border-line px-5 py-6 sm:px-6 sm:py-8">
                  <p className="text-center text-[clamp(1.75rem,5.2vw,2.4rem)] font-medium tracking-[-0.045em] leading-[1.06] text-foreground">
                    Ask anything
                    <br />
                    about Salman.
                  </p>
                </div>
              </>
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
                                className="flex items-center justify-between gap-3 border-s border-line ps-2.5 text-xs text-muted-foreground"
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
                    >
                      {statusText}
                    </span>
                  </div>
                ) : null}

                {agent.error ? (
                  <div className="rounded-xl border border-line bg-background p-3 text-xs leading-relaxed text-foreground">
                    <p className="font-medium">Agent unavailable locally.</p>
                    <p className="mt-1 font-mono text-muted-foreground">
                      {agent.error.message}. Add{" "}
                      <code>AI_GATEWAY_API_KEY</code> to <code>.env.local</code>{" "}
                      or deploy on Vercel.
                    </p>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Bottom composer inside sheet */}
          <form
            onSubmit={handleFormSubmit}
            className={cn("p-3 sm:p-3.5", hasMessages && "border-t border-line")}
          >
            <div className="flex items-center gap-2 rounded-full border border-line bg-background ps-4 pe-1.5 py-1.5 transition-colors focus-within:border-foreground/40">
              <input
                ref={drawerInputRef}
                type="text"
                value={draft}
                onChange={handleDrawerInputChange}
                disabled={isResuming}
                placeholder="Ask anything..."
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
