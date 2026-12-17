import Lenis from 'lenis'

/**
 * Shared scroll state. The 3D scene reads `scrollState.progress` every frame instead of
 * re-rendering React, which keeps scrolling smooth on modest hardware.
 */
export const scrollState = {
  progress: 0, // 0 at the top of the page, 1 at the bottom
  velocity: 0,
  /** Index of the section currently in view (see SECTION_IDS). */
  section: 0,
  /** Continuous section position, e.g. 2.4 = 40% through section 2. Drives the 3D camera. */
  sectionFloat: 0,
}

/** Pointer position in normalised device coordinates (−1…1), shared with the 3D scene. */
export const pointerState = { x: 0, y: 0 }

export const SECTION_IDS = ['top', 'about', 'expertise', 'experience', 'work', 'creative', 'results', 'contact'] as const
export type SectionId = (typeof SECTION_IDS)[number]

const HOLD = 0.55

let lenis: Lenis | null = null
let rafId = 0

// Section geometry is cached and refreshed only when the layout changes, so a scroll event
// costs arithmetic only: no getBoundingClientRect, no forced layout mid-frame.
const layout = { tops: [] as number[], heights: [] as number[], max: 0, vh: 0 }

function cacheLayout() {
  const y = window.scrollY
  layout.vh = window.innerHeight
  layout.max = document.documentElement.scrollHeight - layout.vh
  layout.tops = []
  layout.heights = []
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (!el) {
      layout.tops.push(NaN)
      layout.heights.push(0)
      continue
    }
    const r = el.getBoundingClientRect()
    layout.tops.push(r.top + y)
    layout.heights.push(r.height)
  }
}

function measure() {
  const y = window.scrollY
  const max = layout.max
  scrollState.progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0

  // Continuous section index: 2.5 means halfway between section 2 and section 3.
  // Measured against the middle of the viewport so a scene change lands as a section takes over.
  const probe = layout.vh * 0.55
  let value = 0
  for (let i = 0; i < SECTION_IDS.length; i++) {
    const top = layout.tops[i] - y
    const h = layout.heights[i]
    if (Number.isNaN(top)) continue
    if (top <= probe) {
      const frac = h > 0 ? Math.min(1, Math.max(0, (probe - top) / h)) : 0
      // Hold each section's composition while it is being read, and travel to the next station
      // only over the last stretch, landing as the next section reaches the probe line.
      // (At the top of the page the hero is already 55% "through", so without the hold the scene
      // would start halfway to the next station.)
      value = i + Math.max(0, (frac - HOLD) / (1 - HOLD))
    }
  }
  scrollState.sectionFloat = Math.min(SECTION_IDS.length - 1, value)
  scrollState.section = Math.floor(value + 0.0001)
  scrollListeners.forEach((l) => l())
}

/** Subscribers notified on every scroll measurement (used to redraw on demand in reduced-motion mode). */
export const scrollListeners = new Set<() => void>()

/** Starts smooth scrolling (skipped for reduced motion). Returns a cleanup function. */
export function startScroll(reducedMotion: boolean): () => void {
  const onNative = () => measure()
  const onEnd = () => {
    scrollState.velocity = 0
  }
  const onLayout = () => {
    cacheLayout()
    measure()
  }
  window.addEventListener('scroll', onNative, { passive: true })
  window.addEventListener('resize', onLayout)
  // Fonts, lazy sections and expanding panels change section heights; re-cache when the page resizes.
  const ro = new ResizeObserver(onLayout)
  ro.observe(document.body)
  cacheLayout()
  const onPointer = (e: PointerEvent) => {
    pointerState.x = (e.clientX / window.innerWidth) * 2 - 1
    pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1)
  }
  window.addEventListener('pointermove', onPointer, { passive: true })
  measure()

  if (!reducedMotion) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 })
    lenis.on('scroll', (l: Lenis) => {
      scrollState.velocity = l.velocity
    })
    // Lenis stops emitting once it settles; make sure the scene's speed cue settles with it.
    window.addEventListener('scrollend', onEnd, { passive: true })
    const raf = (time: number) => {
      lenis?.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
  }

  return () => {
    window.removeEventListener('scroll', onNative)
    window.removeEventListener('resize', onLayout)
    window.removeEventListener('scrollend', onEnd)
    window.removeEventListener('pointermove', onPointer)
    ro.disconnect()
    cancelAnimationFrame(rafId)
    lenis?.destroy()
    lenis = null
  }
}

/** Scrolls to a section by id, moving keyboard focus there for accessibility. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'auto', block: 'start' })
  // Move focus without a second jump, so screen-reader and keyboard users land in the section.
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
