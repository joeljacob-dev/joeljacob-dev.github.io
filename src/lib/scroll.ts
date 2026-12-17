import Lenis from 'lenis'

/**
 * Scroll is the playhead. One shared position drives the timecode, the title-sequence camera
 * and scene changes; subscribers read it instead of re-rendering React.
 */
export const scrollState = {
  y: 0,
  /** 0 at the top of the page, 1 at the bottom. */
  progress: 0,
  velocity: 0,
}

const listeners = new Set<() => void>()
export function onScroll(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

let lenis: Lenis | null = null
let rafId = 0
let max = 1

function measure() {
  scrollState.y = window.scrollY
  scrollState.progress = max > 0 ? Math.min(1, Math.max(0, scrollState.y / max)) : 0
  listeners.forEach((l) => l())
}

/** Starts smooth scrolling (skipped for reduced motion). Returns a cleanup function. */
export function startScroll(reducedMotion: boolean): () => void {
  const onLayout = () => {
    max = document.documentElement.scrollHeight - window.innerHeight
    measure()
  }
  const onEnd = () => {
    scrollState.velocity = 0
  }
  window.addEventListener('scroll', measure, { passive: true })
  window.addEventListener('resize', onLayout)
  const ro = new ResizeObserver(onLayout)
  ro.observe(document.body)
  onLayout()

  if (!reducedMotion) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 })
    lenis.on('scroll', (l: Lenis) => {
      scrollState.velocity = l.velocity
    })
    window.addEventListener('scrollend', onEnd, { passive: true })
    const raf = (time: number) => {
      lenis?.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
  }

  return () => {
    window.removeEventListener('scroll', measure)
    window.removeEventListener('resize', onLayout)
    window.removeEventListener('scrollend', onEnd)
    ro.disconnect()
    cancelAnimationFrame(rafId)
    lenis?.destroy()
    lenis = null
  }
}

/** Scrolls to a scene by id and moves keyboard focus there. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.3 })
  else el.scrollIntoView({ behavior: 'auto', block: 'start' })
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
