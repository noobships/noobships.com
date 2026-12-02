"use client"

import * as React from "react"

import { click002Sound } from "@/lib/click-002"
import { click003Sound } from "@/lib/click-003"
import { click005Sound } from "@/lib/click-005"
import { clickSoftSound } from "@/lib/click-soft"
import { notificationPopSound } from "@/lib/notification-pop"
import { playSound } from "@/lib/sound-engine"
import { switch004Sound } from "@/lib/switch-004"
import { switchOnSound } from "@/lib/switch-on"

export type AppSoundName =
  | "click"
  | "tick"
  | "key"
  | "toggle"
  | "open"
  | "send"
  | "receive"

const SOUND_PRESETS: Record<
  AppSoundName,
  { dataUri: string; volume: number; rate?: number; jitter?: number }
> = {
  click: { dataUri: click002Sound.dataUri, volume: 0.24, rate: 1.04 },
  tick: { dataUri: click003Sound.dataUri, volume: 0.16, jitter: 0.06 },
  key: { dataUri: click005Sound.dataUri, volume: 0.2, jitter: 0.09 },
  toggle: { dataUri: switch004Sound.dataUri, volume: 0.26 },
  open: { dataUri: clickSoftSound.dataUri, volume: 0.24, rate: 0.92 },
  send: { dataUri: switchOnSound.dataUri, volume: 0.28, rate: 1.05 },
  receive: { dataUri: notificationPopSound.dataUri, volume: 0.26 },
}

const STORAGE_KEY = "noobships:sound-enabled"
const SOUND_STORE_EVENT = "noobships:sound-change"

function subscribeSoundPreference(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(SOUND_STORE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(SOUND_STORE_EVENT, callback)
  }
}

function getSoundSnapshot() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === null ? true : stored === "true"
  } catch {
    return true
  }
}

function getServerSoundSnapshot() {
  return true
}

interface SoundContextValue {
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  toggleEnabled: () => void
  play: (name: AppSoundName, options?: { force?: boolean }) => void
}

const SoundContext = React.createContext<SoundContextValue | null>(null)

function SoundProvider({ children }: { children: React.ReactNode }) {
  const enabled = React.useSyncExternalStore(
    subscribeSoundPreference,
    getSoundSnapshot,
    getServerSoundSnapshot
  )

  const setEnabled = React.useCallback((next: boolean) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next))
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    window.dispatchEvent(new Event(SOUND_STORE_EVENT))
  }, [])

  const play = React.useCallback(
    (name: AppSoundName, options?: { force?: boolean }) => {
      if (!enabled && !options?.force) {
        return
      }

      const preset = SOUND_PRESETS[name]
      const baseRate = preset.rate ?? 1
      const playbackRate = preset.jitter
        ? baseRate + (Math.random() * 2 - 1) * preset.jitter
        : baseRate

      void playSound(preset.dataUri, {
        volume: preset.volume,
        playbackRate,
      }).catch(() => {
        // Ignore autoplay restrictions before first user gesture.
      })
    },
    [enabled]
  )

  // Global tactile click coverage for every link and button (including back links & server-rendered nav)
  React.useEffect(() => {
    function onDocumentClick(event: MouseEvent) {
      if (!enabled) return
      const target = event.target
      if (!(target instanceof Element)) return

      const interactive = target.closest(
        'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), [role="tab"]'
      )
      if (!interactive) return

      const soundAttr = interactive.getAttribute("data-sound")
      if (soundAttr === "none" || soundAttr === "custom") return

      play("click")
    }

    document.addEventListener("click", onDocumentClick, { capture: true })
    return () => {
      document.removeEventListener("click", onDocumentClick, { capture: true })
    }
  }, [enabled, play])

  const toggleEnabled = React.useCallback(() => {
    const next = !enabled
    setEnabled(next)
    if (next) {
      play("toggle", { force: true })
    }
  }, [enabled, play, setEnabled])

  const value = React.useMemo(
    () => ({ enabled, setEnabled, toggleEnabled, play }),
    [enabled, setEnabled, toggleEnabled, play]
  )

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}

function useAppSound() {
  const context = React.useContext(SoundContext)
  if (!context) {
    throw new Error("useAppSound must be used within a SoundProvider")
  }
  return context
}

export { SoundProvider, useAppSound }
