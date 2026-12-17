import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { projects } from '../content/profile'

/**
 * Minimal path router. Routes:
 *   /                → home
 *   /work/<slug>/    → home with that project's case study open
 * Each case study is prerendered to its own HTML file at build time (scripts/prerender.mjs),
 * so it can be shared, indexed and opened directly.
 */
export function slugFromPath(path: string): string | null {
  const m = path.match(/^\/work\/([a-z0-9-]+)\/?$/)
  if (!m) return null
  return projects.some((p) => p.slug === m[1]) ? m[1] : null
}

export function projectPath(slug: string) {
  return `/work/${slug}/`
}

export function useRoute(initialPath: string) {
  const [slug, setSlug] = useState<string | null>(() => slugFromPath(initialPath))

  useEffect(() => {
    const onPop = () => setSlug(slugFromPath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const open = useCallback((next: string) => {
    window.history.pushState({ project: next }, '', projectPath(next))
    setSlug(next)
  }, [])

  const close = useCallback(() => {
    // If we pushed the project route ourselves, go back so the browser history stays tidy.
    if (window.history.state && window.history.state.project) window.history.back()
    else {
      window.history.pushState({}, '', '/#work')
      setSlug(null)
    }
  }, [])

  return { slug, open, close }
}

/** Set while a card-to-case-study morph is running, so the dialog skips its own entrance travel. */
export const morph = { active: false }

/**
 * Opens a case study with the card's artwork travelling into the case-study header
 * (View Transitions API). Falls back to a plain open where the API or motion is unavailable.
 */
export function openWithMorph(media: HTMLElement | null, open: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!media || !doc.startViewTransition || reduced) {
    open()
    return
  }
  media.style.setProperty('view-transition-name', 'case-media')
  morph.active = true
  const vt = doc.startViewTransition(() => {
    media.style.removeProperty('view-transition-name')
    flushSync(open)
  })
  vt.finished.finally(() => {
    morph.active = false
  })
}
