"use client"

import * as React from "react"

import { clickSoftSound } from "@/lib/click-soft"
import { impactGlassLight000Sound } from "@/lib/impact-glass-light-000"
import { impactSoftMedium001Sound } from "@/lib/impact-soft-medium-001"
import { notificationPopSound } from "@/lib/notification-pop"
import {
  type FallbackSynthKind,
  isAudioContextRunning,
  playDetentSound,
  playSoundSync,
  preloadSounds,
  unlockAudioContext,
} from "@/lib/sound-engine"

export type AppSoundName =
  | "click"
  | "tick"
  | "detent"
  | "key"
  | "toggle"
  | "open"
  | "send"
  | "receive"

type SampleSoundName = Exclude<AppSoundName, "detent">

const SOUND_PRESETS: Record<
  SampleSoundName,
  {
    dataUri: string
    volume: number
    rate?: number
    jitter?: number
    fallback: FallbackSynthKind
  }
> = {
  click: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.38,
    rate: 1.0,
    fallback: "click",
  },
  tick: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.14,
    rate: 1.35,
    jitter: 0.05,
    fallback: "tick",
  },
  key: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.16,
    rate: 1.18,
    jitter: 0.07,
    fallback: "tick",
  },
  toggle: {
    dataUri: impactSoftMedium001Sound.dataUri,
    volume: 0.26,
    rate: 1.1,
    fallback: "toggle",
  },
  open: {
    dataUri: impactSoftMedium001Sound.dataUri,
    volume: 0.2,
    rate: 0.92,
    fallback: "toggle",
  },
  send: {
    dataUri: impactGlassLight000Sound.dataUri,
    volume: 0.22,
    rate: 1.12,
    fallback: "pop",
  },
  receive: {
    dataUri: notificationPopSound.dataUri,
    volume: 0.22,
    rate: 1.0,
    fallback: "pop",
  },
}

const UNIQUE_SOUND_URIS = [
  clickSoftSound.dataUri,
  impactSoftMedium001Sound.dataUri,
  impactGlassLight000Sound.dataUri,
  notificationPopSound.dataUri,
] as const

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

  // Preload & decode audio buffers early and unlock AudioContext on first gesture (WebKit/Safari)
  React.useEffect(() => {
    preloadSounds(UNIQUE_SOUND_URIS)

    const cleanupGestures = () => {
      window.removeEventListener("pointerdown", onGesture, { capture: true })
      window.removeEventListener("touchstart", onGesture, { capture: true })
      window.removeEventListener("keydown", onGesture, { capture: true })
    }

    const onGesture = () => {
      unlockAudioContext()
      preloadSounds(UNIQUE_SOUND_URIS)
      if (isAudioContextRunning()) {
        cleanupGestures()
      }
    }

    window.addEventListener("pointerdown", onGesture, {
      capture: true,
      passive: true,
    })
    window.addEventListener("touchstart", onGesture, {
      capture: true,
      passive: true,
    })
    window.addEventListener("keydown", onGesture, {
      capture: true,
      passive: true,
    })

    return cleanupGestures
  }, [])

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

      if (name === "detent") {
        playDetentSound({
          volume: 0.22,
          pitch: 1 + (Math.random() * 2 - 1) * 0.04,
          requireRunning: true,
        })
        return
      }

      const preset = SOUND_PRESETS[name]
      const baseRate = preset.rate ?? 1
      const playbackRate = preset.jitter
        ? baseRate + (Math.random() * 2 - 1) * preset.jitter
        : baseRate

      playSoundSync(preset.dataUri, {
        volume: preset.volume,
        playbackRate,
        fallback: preset.fallback,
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
