"use client"

import * as React from "react"

import { clickSoftSound } from "@/lib/click-soft"
import { impactGlassLight000Sound } from "@/lib/impact-glass-light-000"
import { impactSoftMedium001Sound } from "@/lib/impact-soft-medium-001"
import { notificationPopSound } from "@/lib/notification-pop"
import { playSound } from "@/lib/sound-engine"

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
  click: { dataUri: clickSoftSound.dataUri, volume: 0.24, rate: 1.0 },
  tick: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.11,
    rate: 1.35,
    jitter: 0.05,
  },
  key: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.14,
    rate: 1.18,
    jitter: 0.07,
  },
  toggle: { dataUri: impactSoftMedium001Sound.dataUri, volume: 0.26, rate: 1.1 },
  open: { dataUri: impactSoftMedium001Sound.dataUri, volume: 0.2, rate: 0.92 },
  send: { dataUri: impactGlassLight000Sound.dataUri, volume: 0.22, rate: 1.12 },
  receive: { dataUri: notificationPopSound.dataUri, volume: 0.22, rate: 1.0 },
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
