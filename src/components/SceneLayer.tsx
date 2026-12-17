import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Capabilities } from '../lib/capabilities'
import { scrollListeners, scrollState } from '../lib/scroll'

// Dimming per section: top, about, expertise, experience, work, creative, results, contact.
const DIM = [0, 0.5, 0.55, 0.64, 0.42, 0.5, 0.55, 0.2]

// three.js and the scene live in their own chunk, fetched only when the device can use them.
const Universe = lazy(() => import('../three/Universe'))

type Props = { caps: Capabilities; enabled: boolean; paused: boolean }

/**
 * Fixed background layer. Always paints the 2D universe first (instant, zero JavaScript),
 * then, on capable devices, loads the WebGL scene after the page has finished loading so it
 * never competes with the headline for first paint.
 */
export default function SceneLayer({ caps, enabled, paused }: Props) {
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const [lost, setLost] = useState(false)
  const want = caps.ready && caps.webgl && caps.tier !== 'off' && enabled && !lost

  useEffect(() => {
    if (!want || load) return
    let cancelled = false
    const go = () => !cancelled && setLoad(true)
    const idle = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
      if (ric) ric(go, { timeout: 1500 })
      else setTimeout(go, 300)
    }
    // Lower-tier devices (phones, ≤4 cores) wait for the first interaction, so the 3D chunk
    // never competes with first load; capable desktops load it once the page is idle.
    const events = ['scroll', 'pointerdown', 'keydown', 'touchstart'] as const
    const onFirst = () => {
      events.forEach((e) => window.removeEventListener(e, onFirst))
      idle()
    }
    if (caps.tier === 'low') events.forEach((e) => window.addEventListener(e, onFirst, { once: true, passive: true }))
    else if (document.readyState === 'complete') idle()
    else window.addEventListener('load', idle, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', idle)
      events.forEach((e) => window.removeEventListener(e, onFirst))
    }
  }, [want, load, caps.tier])

  useEffect(() => {
    if (!enabled) setReady(false)
  }, [enabled])

  // Dim the scene behind reading-heavy sections so body text stays comfortable to read.
  const dim = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const update = () => {
      const f = scrollState.sectionFloat
      const i = Math.min(DIM.length - 2, Math.floor(f))
      const t = f - i
      if (dim.current) dim.current.style.opacity = String(DIM[i] + (DIM[i + 1] - DIM[i]) * t)
    }
    update()
    scrollListeners.add(update)
    return () => {
      scrollListeners.delete(update)
    }
  }, [])

  const onReady = useCallback(() => setReady(true), [])
  const onLost = useCallback(() => setLost(true), [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <div className="fallback-universe absolute inset-0">
        <StaticUniverse />
      </div>
      {want && load && (
        <div className="absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ opacity: ready ? 1 : 0 }}>
          <SceneBoundary onError={onLost}>
            <Suspense fallback={null}>
              <Universe tier={caps.tier === 'high' ? 'high' : 'low'} reducedMotion={caps.reducedMotion} paused={paused} onReady={onReady} onLost={onLost} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
      <div className="vignette absolute inset-0" />
      <div ref={dim} className="absolute inset-0 bg-void" style={{ opacity: 0 }} />
      {want && !ready && (
        <div className="absolute bottom-6 left-6 flex items-center gap-3 md:left-10">
          <span className="block h-px w-16 origin-left bg-volt" style={{ animation: 'scan 1.6s var(--ease-cine) infinite' }} />
          <span className="eyebrow !text-[0.62rem]">Rendering universe</span>
        </div>
      )}
    </div>
  )
}

/** If WebGL fails to start (blocked, blacklisted GPU, chunk load error), keep the 2D universe. */
class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/** A still, SVG version of the universe: the 2D fallback when WebGL is unavailable or switched off. */
function StaticUniverse() {
  const stars = Array.from({ length: 90 }, (_, i) => {
    // Deterministic pseudo-random positions so server and client markup match.
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1
    const y = (Math.sin(i * 78.233) * 12543.123) % 1
    return { x: Math.abs(x) * 100, y: Math.abs(y) * 100, r: 0.6 + (i % 5) * 0.25, o: 0.15 + (i % 7) * 0.08 }
  })
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.12} fill="#cfd5df" opacity={s.o} />
      ))}
      <g transform="translate(68 42)" fill="none" stroke="#cfd5df">
        <ellipse rx="22" ry="6" opacity="0.12" strokeWidth="0.08" strokeDasharray="0.4 0.6" />
        <circle r="5.2" opacity="0.25" strokeWidth="0.1" />
        <circle r="3.4" stroke="#5b8cff" opacity="0.5" strokeWidth="0.12" />
        <circle r="1.6" fill="#0d0f13" stroke="#5b8cff" strokeWidth="0.1" opacity="0.9" />
        <circle cx="21" cy="1.5" r="0.7" fill="#5b8cff" stroke="none" opacity="0.8" />
        <circle cx="-20" cy="-2" r="0.6" fill="#9a86ff" stroke="none" opacity="0.7" />
        <circle cx="8" cy="5.6" r="0.5" fill="#ffb38a" stroke="none" opacity="0.7" />
        <circle cx="-9" cy="-5.4" r="0.45" fill="#cfd5df" stroke="none" opacity="0.6" />
      </g>
    </svg>
  )
}
