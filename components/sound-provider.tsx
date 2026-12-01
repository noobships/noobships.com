"use client"

import * as React from "react"

import { click005Sound } from "@/lib/click-005"
import { clickSoftSound } from "@/lib/click-soft"
import { notificationPopSound } from "@/lib/notification-pop"
import { playSound } from "@/lib/sound-engine"
import { switchOnSound } from "@/lib/switch-on"
import { toggle003Sound } from "@/lib/toggle-003"

export type AppSoundName = "click" | "key" | "toggle" | "send" | "receive"

const SOUND_PRESETS: Record<
  AppSoundName,
  { dataUri: string; volume: number; jitter?: number }
> = {
  click: { dataUri: clickSoftSound.dataUri, volume: 0.32 },
  key: { dataUri: click005Sound.dataUri, volume: 0.22, jitter: 0.08 },
  toggle: { dataUri: toggle003Sound.dataUri, volume: 0.34 },
  send: { dataUri: switchOnSound.dataUri, volume: 0.36 },
  receive: { dataUri: notificationPopSound.dataUri, volume: 0.34 },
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
      const playbackRate = preset.jitter
        ? 1 + (Math.random() * 2 - 1) * preset.jitter
        : 1

      void playSound(preset.dataUri, {
        volume: preset.volume,
        playbackRate,
      }).catch(() => {
        // Ignore autoplay restrictions before first user gesture.
      })
    },
    [enabled]
  )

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
