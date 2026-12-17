import { useEffect, useState, useSyncExternalStore } from 'react'

/** Rendering tier chosen for the 3D scene. */
export type Tier = 'high' | 'low' | 'off'

export type Capabilities = {
  ready: boolean
  webgl: boolean
  reducedMotion: boolean
  finePointer: boolean
  tier: Tier
}

const SERVER_CAPS: Capabilities = { ready: false, webgl: false, reducedMotion: false, finePointer: false, tier: 'off' }

/**
 * Cheap check: is the WebGL API present? We deliberately do not create a throwaway context
 * (that costs real time, especially with software rendering). If the real context later fails,
 * SceneLayer's error boundary and the context-lost handler fall back to the 2D universe.
 */
function hasWebGL(): boolean {
  return typeof window !== 'undefined' && ('WebGL2RenderingContext' in window || 'WebGLRenderingContext' in window)
}

function pickTier(webgl: boolean): Tier {
  if (!webgl) return 'off'
  const small = window.matchMedia('(max-width: 768px)').matches
  const cores = navigator.hardwareConcurrency || 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
  if (small || cores <= 4 || memory <= 4) return 'low'
  return 'high'
}

/**
 * Detects what the device can handle. Runs only after mount, so the server render and the
 * first client render match (the scene is never part of the prerendered HTML).
 */
export function useCapabilities(): Capabilities {
  const [caps, setCaps] = useState<Capabilities>(SERVER_CAPS)
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: fine)')
    const webgl = hasWebGL()
    const update = () =>
      setCaps({
        ready: true,
        webgl,
        reducedMotion: motionQuery.matches,
        finePointer: pointerQuery.matches,
        tier: pickTier(webgl),
      })
    update()
    motionQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)
    return () => {
      motionQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
    }
  }, [])
  return caps
}

/* ——— User preference: 3D on/off (persisted) ——— */
const KEY = 'jj-3d'
const listeners = new Set<() => void>()

function read3D(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

export function set3DEnabled(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    /* storage blocked: the toggle still works for this page view */
  }
  memo = on
  listeners.forEach((l) => l())
}

let memo: boolean | null = null

export function use3DPreference(): boolean {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => (memo ??= read3D()),
    () => true,
  )
}
