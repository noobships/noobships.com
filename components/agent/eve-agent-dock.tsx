"use client"

import * as React from "react"
import { Activity, useEffectEvent } from "react"
import { usePathname, useRouter } from "next/navigation"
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
  ArrowUpIcon,
  BookOpenIcon,
  CheckIcon,
  CompassIcon,
  CopyIcon,
  RotateCcwIcon,
  SquareIcon,
  XIcon,
} from "lucide-react"
import { motion } from "motion/react"

import { AgentOrb, type OrbState } from "@/components/agent/agent-orb"
import { Markdown } from "@/components/markdown"
import { useAppSound } from "@/components/sound-provider"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block"
import { Kbd } from "@/components/ui/kbd"
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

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
  navigate: "Navigating",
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

function extractNavigateTarget(
  part: EveToolPart
): { path: string; label: string } | null {
  if (part.name !== "navigate") return null
  if (part.state === "streaming") return null
  const output = part.output as
    | { navigated?: boolean; path?: string; label?: string }
    | undefined
  if (output?.navigated && typeof output.path === "string") {
    return {
      path: output.path,
      label: output.label || output.path,
    }
  }
  return null
}

function getMessagePlainText(message: EveMessage): string {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n\n")
    .trim()
}

function formatPortfolioToolTitle(part: EveToolPart, running: boolean): string {
  const input = part.input as { topic?: string; slug?: string } | undefined
  const topic = input?.slug || input?.topic
  if (running) {
    return topic ? `Reading ${topic}…` : "Reading portfolio…"
  }
  return topic ? `Read ${topic}` : "Read portfolio"
}

function CopyReplyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={copied ? "Copied" : "Copy response"}
            onClick={() => {
              void navigator.clipboard.writeText(text)
              setCopied(true)
            }}
          />
        }
      >
        {copied ? (
          <CheckIcon className="size-3.5" />
        ) : (
          <CopyIcon className="size-3.5" />
        )}
      </TooltipTrigger>
      <TooltipContent>{copied ? "Copied" : "Copy"}</TooltipContent>
    </Tooltip>
  )
}

function ToolTraceRow({
  part,
  onNavigate,
}: {
  part: EveToolPart
  onNavigate: (path: string) => void
}) {
  const running =
    part.state === "streaming" ||
    part.state === "running" ||
    part.state === "requested"
  const failed =
    part.state === "failed" ||
    part.state === "rejected" ||
    part.state === "cancelled"
  const navTarget = extractNavigateTarget(part)

  if (part.name === "navigate") {
    const title = running
      ? "Navigating…"
      : navTarget
        ? `Opened ${navTarget.label}`
        : failed
          ? "Navigation failed"
          : "Navigated"

    if (navTarget) {
      return (
        <button
          type="button"
          onClick={() => onNavigate(navTarget.path)}
          className="w-fit text-start"
        >
          <TraceLine status={failed ? "error" : undefined}>
            <TraceIcon>
              <CompassIcon />
            </TraceIcon>
            <TraceTitle>{title}</TraceTitle>
          </TraceLine>
        </button>
      )
    }

    return (
      <TraceLine status={running ? "running" : failed ? "error" : undefined}>
        <TraceIcon>
          <CompassIcon />
        </TraceIcon>
        <TraceTitle>{title}</TraceTitle>
      </TraceLine>
    )
  }

  const title =
    part.name === "get_portfolio_data"
      ? formatPortfolioToolTitle(part, running)
      : running
        ? `Running ${part.name}…`
        : `Ran ${part.name}`

  if (running) {
    return (
      <TraceLine status="running">
        <TraceIcon>
          <BookOpenIcon />
        </TraceIcon>
        <TraceTitle>{title}</TraceTitle>
      </TraceLine>
    )
  }

  const previewPayload =
    part.input && Object.keys(part.input as Record<string, unknown>).length > 0
      ? JSON.stringify(part.input, null, 2)
      : null

  if (!previewPayload) {
    return (
      <TraceLine status={failed ? "error" : undefined}>
        <TraceIcon>
          <BookOpenIcon />
        </TraceIcon>
        <TraceTitle>{title}</TraceTitle>
      </TraceLine>
    )
  }

  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status={failed ? "error" : undefined}>
          <TraceIcon>
            <BookOpenIcon />
          </TraceIcon>
          <TraceTitle>{title}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock size="sm" variant={failed ? "destructive" : "default"}>
          <CodeBlockContent className="max-h-36">
            {previewPayload}
          </CodeBlockContent>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function ReasoningTraceRow({
  text,
  running,
}: {
  text: string
  running: boolean
}) {
  const [open, setOpen] = React.useState(false)

  const line = (
    <TraceLine status={running ? "running" : undefined}>
      <TraceTitle>{running ? "Thinking…" : "Thought"}</TraceTitle>
    </TraceLine>
  )

  if (!text.trim()) {
    return line
  }

  return (
    <TraceCollapsible open={open} onOpenChange={setOpen}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="text-xs whitespace-pre-wrap">
        {text}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

/**
 * Predictive & scroll-aware dock visibility:
 * - Visible near the top of the page for effortless arrival orientation.
 * - Tucks away while actively scrolling down so prose stays unobstructed.
 * - Glides back automatically ~650ms after scrolling settles (above the footer zone),
 *   so visitors never have to scroll upward just to summon the Agent.
 * - Tracks mouse pointer velocity and projects trajectory 160ms ahead: moving your
 *   cursor toward the bottom-center summons the dock before the pointer even lands.
 * - Stays clear of the footer wordmark unless intentionally summoned via pointer/⌘K.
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
    let settleTimer: number | null = null
    let lastPointer: { x: number; y: number; t: number } | null = null

    const clearSettleTimer = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer)
        settleTimer = null
      }
    }

    const setVisibleForPath = (nextVisible: boolean) => {
      setScrollState((prev) =>
        prev.pathname === pathname && prev.visible === nextVisible
          ? prev
          : { pathname, visible: nextVisible }
      )
    }

    const isInFooterZone = (y: number) => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const distanceFromBottom = scrollable - y
      return scrollable > 220 && distanceFromBottom < 140
    }

    const evaluateScroll = () => {
      const y = window.scrollY
      const delta = y - lastY
      lastY = y

      clearSettleTimer()

      if (isInFooterZone(y)) {
        upwardTravel = 0
        setVisibleForPath(false)
        return
      }

      if (y < 100) {
        upwardTravel = 0
        setVisibleForPath(true)
        return
      }

      if (delta > 6) {
        upwardTravel = 0
        setVisibleForPath(false)
        settleTimer = window.setTimeout(() => {
          settleTimer = null
          if (!isInFooterZone(window.scrollY)) {
            setVisibleForPath(true)
          }
        }, 650)
      } else if (delta < 0) {
        upwardTravel += Math.abs(delta)
        if (upwardTravel >= 32) {
          setVisibleForPath(true)
        }
      }
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        evaluateScroll()
      })
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return

      const now = performance.now()
      const x = event.clientX
      const y = event.clientY
      const vw = window.innerWidth
      const vh = window.innerHeight

      const inDirectDockBand =
        y >= vh - 88 && Math.abs(x - vw / 2) <= 240

      let headingTowardDock = false
      if (lastPointer) {
        const dt = now - lastPointer.t
        if (dt >= 8 && dt <= 160) {
          const vx = (x - lastPointer.x) / dt
          const vy = (y - lastPointer.y) / dt
          if (vy > 0.22) {
            const lookaheadMs = 160
            const predictedX = x + vx * lookaheadMs
            const predictedY = y + vy * lookaheadMs
            headingTowardDock =
              predictedY >= vh - 128 &&
              Math.abs(predictedX - vw / 2) <= 280
          }
        }
      }

      lastPointer = { x, y, t: now }

      if (inDirectDockBand || headingTowardDock) {
        clearSettleTimer()
        setVisibleForPath(true)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => {
      clearSettleTimer()
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      window.removeEventListener("pointermove", onPointerMove)
    }
  }, [pathname])

  const routeVisible =
    scrollState.pathname === pathname ? scrollState.visible : true

  return pinnedVisible || routeVisible
}

function EveAgentDock() {
  const pathname = usePathname() ?? "/"
  const router = useRouter()
  const { play } = useAppSound()
  const [open, setOpen] = React.useState(false)
  const [drawerSettledClosed, setDrawerSettledClosed] = React.useState(true)
  const [draft, setDraft] = React.useState("")
  const [dockFocused, setDockFocused] = React.useState(false)
  const drawerInputRef = React.useRef<HTMLInputElement | null>(null)
  const dockInputRef = React.useRef<HTMLInputElement | null>(null)
  const lastKeySoundRef = React.useRef(0)
  const handledNavCallsRef = React.useRef<Set<string>>(new Set())

  const drawerActive = open || !drawerSettledClosed

  React.useEffect(() => {
    if (open) return
    const timer = window.setTimeout(() => setDrawerSettledClosed(true), 240)
    return () => window.clearTimeout(timer)
  }, [open])

  const openDrawer = React.useCallback(() => {
    setDrawerSettledClosed(false)
    setOpen(true)
  }, [])

  const closeDrawer = React.useCallback(() => {
    setOpen(false)
  }, [])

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

  const navigateToPath = React.useCallback(
    (targetPath: string) => {
      const [routePart, hashPart] = targetPath.split("#")
      const normalizedRoute = routePart || "/"

      if (hashPart && pathname === normalizedRoute) {
        const el = document.getElementById(hashPart)
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      } else {
        router.push(targetPath as never, { transitionTypes: ["nav-forward"] })
      }
    },
    [pathname, router]
  )

  const handleShortcutToggle = useEffectEvent(() => {
    setOpen((prev) => {
      play(prev ? "click" : "open")
      if (!prev) {
        setDrawerSettledClosed(false)
      }
      return !prev
    })
  })

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        handleShortcutToggle()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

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

  const onNavigateTool = useEffectEvent((targetPath: string) => {
    navigateToPath(targetPath)
  })

  React.useEffect(() => {
    const timers: number[] = []
    for (const message of agent.messages) {
      if (message.role !== "assistant") continue
      for (const part of message.parts) {
        if (part.type !== "tool") continue
        if (handledNavCallsRef.current.has(part.callId)) continue
        const target = extractNavigateTarget(part)
        if (!target) continue
        handledNavCallsRef.current.add(part.callId)
        onNavigateTool(target.path)
        timers.push(window.setTimeout(() => setOpen(false), 550))
      }
    }
    return () => {
      for (const id of timers) window.clearTimeout(id)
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
        openDrawer()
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
    [agent, isResuming, open, openDrawer, pathname, play]
  )

  const handleAskEveEvent = useEffectEvent((prompt: string) => {
    void sendText(prompt)
  })

  const handleOpenAgentEvent = useEffectEvent(() => {
    play("open")
    openDrawer()
  })

  React.useEffect(() => {
    function onAskEve(event: Event) {
      const detail = (event as CustomEvent<{ prompt?: string }>).detail
      const prompt = detail?.prompt?.trim()
      if (!prompt) return
      handleAskEveEvent(prompt)
    }

    function onOpenAgent() {
      handleOpenAgentEvent()
    }

    window.addEventListener("noobships:ask-eve", onAskEve)
    window.addEventListener("noobships:open-agent", onOpenAgent)
    return () => {
      window.removeEventListener("noobships:ask-eve", onAskEve)
      window.removeEventListener("noobships:open-agent", onOpenAgent)
    }
  }, [])

  const handleDockChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value
    setDraft(nextValue)
    playKeystroke()
    if (nextValue.length > 0 && !open) {
      play("open")
      openDrawer()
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
    handledNavCallsRef.current.clear()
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
      {/* Context-aware floating bottom composer preserved via React 19.3 Activity */}
      <Activity mode={!open ? "visible" : "hidden"}>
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
            style={{
              viewTransitionName: !open && dockVisible ? "agent-dock" : undefined,
            }}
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
                  openDrawer()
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
              aria-label="Open Agent chat or send message"
              onClick={() => {
                if (!draft.trim()) {
                  play("open")
                  openDrawer()
                }
              }}
              className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85"
            >
              <ArrowUpIcon className="size-3.5" />
            </button>
          </form>
        </motion.div>
      </Activity>

      {/* Responsive UI SDK Drawer with React 19.3 Activity state preservation */}
      <Drawer
        side="bottom"
        open={open}
        onOpenChange={(nextOpen) => {
          if (nextOpen) {
            openDrawer()
          } else {
            closeDrawer()
            play("click")
          }
        }}
      >
        <DrawerBackdrop className="fixed inset-0 z-50 bg-background/55 backdrop-blur-[3px] transition-opacity duration-200 data-[closed]:opacity-0" />

        <DrawerContent
          keepMounted
          aria-label="Agent"
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 flex flex-col bg-background/96 text-foreground backdrop-blur-xl outline-none",
            "h-dvh w-full",
            "sm:bottom-5 sm:mx-auto sm:max-h-[min(78vh,580px)] sm:w-[min(calc(100%-2rem),560px)] sm:rounded-2xl sm:ring-1 sm:ring-foreground/14 sm:shadow-[0_24px_80px_-16px_rgba(0,0,0,0.24)] dark:sm:shadow-[0_24px_90px_-12px_rgba(0,0,0,0.85)]",
            hasMessages ? "sm:h-[min(78vh,580px)]" : "sm:h-auto"
          )}
        >
          <Activity mode={drawerActive ? "visible" : "hidden"}>
            <div className="flex min-h-0 flex-1 flex-col">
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
                  <AgentOrb size={22} state={orbState} paused={!open} />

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
                      <RotateCcwIcon className="size-3.5" />
                    </button>
                  ) : null}

                  <DrawerClose
                    data-sound="custom"
                    aria-label="Close"
                    className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <XIcon className="size-4" />
                  </DrawerClose>
                </div>
              </div>

              {/* Body: Empty state OR official shadcn MessageScroller + Message + Bubble + Trace + Streamdown */}
              {!hasMessages ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8 sm:py-10">
                  <AgentOrb size={72} state="idle" paused={!open} />
                  <div className="w-full border-y border-dashed border-line px-5 py-6 sm:px-6 sm:py-8">
                    <p className="text-center text-[clamp(1.75rem,5.2vw,2.4rem)] font-medium tracking-[-0.045em] leading-[1.06] text-foreground">
                      Ask anything
                      <br />
                      about Salman.
                    </p>
                  </div>
                </div>
              ) : (
            <MessageScrollerProvider>
              <MessageScroller className="flex-1 min-h-0">
                <MessageScrollerViewport className="px-4 py-5 sm:px-5">
                  <MessageScrollerContent className="gap-5">
                    {agent.messages.map((message, index) => {
                      const isLast = index === agent.messages.length - 1
                      const isStreamingTurn = isBusy && isLast

                      if (message.role === "user") {
                        const userText = getMessagePlainText(message)
                        return (
                          <MessageScrollerItem key={message.id}>
                            <Message align="end">
                              <MessageContent>
                                <Bubble align="end" variant="muted">
                                  <BubbleContent>{userText}</BubbleContent>
                                </Bubble>
                              </MessageContent>
                            </Message>
                          </MessageScrollerItem>
                        )
                      }

                      const traceParts = message.parts.filter(
                        (part) =>
                          part.type === "tool" || part.type === "reasoning"
                      )
                      const textParts = message.parts.filter(
                        (
                          part
                        ): part is Extract<
                          EveMessage["parts"][number],
                          { type: "text" }
                        > => part.type === "text" && part.text.length > 0
                      )
                      const fullReplyText = getMessagePlainText(message)

                      return (
                        <MessageScrollerItem key={message.id}>
                          <Message>
                            <MessageContent className="gap-2.5">
                              {traceParts.length > 0 ? (
                                <Trace>
                                  {traceParts.map((part, idx) => {
                                    if (part.type === "tool") {
                                      return (
                                        <ToolTraceRow
                                          key={part.callId}
                                          part={part}
                                          onNavigate={(path) => {
                                            navigateToPath(path)
                                            setOpen(false)
                                          }}
                                        />
                                      )
                                    }
                                    if (part.type === "reasoning") {
                                      return (
                                        <ReasoningTraceRow
                                          key={`reasoning-${idx}`}
                                          text={part.text}
                                          running={
                                            isStreamingTurn &&
                                            textParts.length === 0
                                          }
                                        />
                                      )
                                    }
                                    return null
                                  })}
                                </Trace>
                              ) : null}

                              {textParts.map((part, idx) => (
                                <Markdown
                                  key={part.id ?? idx}
                                  isStreaming={
                                    isStreamingTurn &&
                                    idx === textParts.length - 1
                                  }
                                >
                                  {part.text}
                                </Markdown>
                              ))}

                              {!isStreamingTurn && fullReplyText.length > 0 ? (
                                <MessageFooter className="px-0">
                                  <CopyReplyButton text={fullReplyText} />
                                </MessageFooter>
                              ) : null}
                            </MessageContent>
                          </Message>
                        </MessageScrollerItem>
                      )
                    })}

                    {isBusy &&
                    agent.messages[agent.messages.length - 1]?.role ===
                      "user" ? (
                      <MessageScrollerItem>
                        <Trace>
                          <TraceLine status="running">
                            <TraceIcon>
                              <AgentOrb size={16} state={orbState} />
                            </TraceIcon>
                            <TraceTitle>{statusText || "Thinking…"}</TraceTitle>
                          </TraceLine>
                        </Trace>
                      </MessageScrollerItem>
                    ) : null}

                    {agent.error ? (
                      <MessageScrollerItem>
                        <div className="rounded-xl border border-line bg-background p-3 text-xs leading-relaxed text-foreground">
                          <p className="font-medium">
                            Agent unavailable locally.
                          </p>
                          <p className="mt-1 font-mono text-muted-foreground">
                            {agent.error.message}. Add{" "}
                            <code>AI_GATEWAY_API_KEY</code> to{" "}
                            <code>.env.local</code> or deploy on Vercel.
                          </p>
                        </div>
                      </MessageScrollerItem>
                    ) : null}
                  </MessageScrollerContent>
                </MessageScrollerViewport>

                <MessageScrollerButton />
              </MessageScroller>
            </MessageScrollerProvider>
          )}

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
                  <SquareIcon className="size-3 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  data-sound="custom"
                  disabled={!draft.trim() || isResuming}
                  aria-label="Send"
                  className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85 disabled:opacity-25"
                >
                  <ArrowUpIcon className="size-3.5" />
                </button>
              )}
            </div>
          </form>
            </div>
          </Activity>
        </DrawerContent>
      </Drawer>
    </>
  )
}

export { EveAgentDock }
