import { useEffect, useRef } from 'react'

/**
 * A soft ring that trails the pointer and grows over interactive elements.
 * Only mounted for fine pointers without reduced motion. The native cursor stays visible.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let x = -100
    let y = -100
    let cx = x
    let cy = y
    let raf = 0
    let last = 0
    let target: Element | null = null
    // The loop runs only while the ring is catching up, then sleeps until the pointer moves.
    const wake = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      const t = e.target as Element | null
      if (t !== target) {
        target = t
        el.classList.toggle('is-active', !!t?.closest('a, button, [role="button"], input, textarea, select, label'))
      }
      wake()
    }
    const down = () => el.classList.add('is-down')
    const up = () => el.classList.remove('is-down')
    const leave = () => {
      x = -100
      y = -100
      wake()
    }
    const tick = (now: number) => {
      // Frame-rate independent easing: the same feel at 60, 120 or 144 Hz.
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const k = 1 - Math.exp(-dt * 16)
      cx += (x - cx) * k
      cy += (y - cy) * k
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      if (Math.abs(x - cx) + Math.abs(y - cy) > 0.1) raf = requestAnimationFrame(tick)
      else raf = 0
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('pointerup', up, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <div ref={ref} className="cursor-ring" aria-hidden />
}
