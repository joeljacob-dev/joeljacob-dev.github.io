import { useEffect, useRef, useState } from 'react'

const fmt = (v: number, decimals: number) =>
  v.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/**
 * Counts up to `value` when scrolled into view. The final value is rendered on the server and
 * announced to assistive technology, so the animation is purely visual.
 */
export default function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 1800 }: { value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setShown(0)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started.current) return
        started.current = true
        io.disconnect()
        const t0 = performance.now()
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / duration)
          const eased = 1 - Math.pow(1 - p, 4)
          setShown(value * eased)
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value, duration])

  return (
    <span ref={ref}>
      <span aria-hidden>
        {prefix}
        {fmt(shown, decimals)}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {fmt(value, decimals)}
        {suffix}
      </span>
    </span>
  )
}
