import { createElement, useEffect, useRef, type ElementType, type ReactNode } from 'react'

let observer: IntersectionObserver | null = null
function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          observer?.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
  )
  return observer
}

/** Adds `is-in` once the element enters the viewport. Hidden states apply only under html.js. */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    const io = getObserver()
    if (!el) return
    if (!io) {
      el.classList.add('is-in')
      return
    }
    io.observe(el)
    return () => io.unobserve(el)
  }, [])
  return ref
}

type Props = { as?: ElementType; delay?: number; className?: string; children?: ReactNode } & Record<string, unknown>

/** Generic in-view wrapper. Give it `rise`, `cut`, `notes` or `gate` classes for the motion. */
export function InView({ as = 'div', delay = 0, className = '', children, ...rest }: Props) {
  const ref = useInView<HTMLElement>()
  return createElement(as, { ref, className, style: { '--d': `${delay}ms` }, ...rest }, children)
}

/** A heading whose lines rise out of their own baseline, in a fixed order. */
export function TitleLines({
  as = 'h2',
  lines,
  className = '',
  id,
}: {
  as?: ElementType
  lines: ReactNode[]
  className?: string
  id?: string
}) {
  const ref = useInView<HTMLElement>()
  return createElement(
    as,
    { ref, className, id },
    lines.map((l, i) =>
      createElement(
        'span',
        { key: i, className: 'line-mask', style: { '--d': `${i * 90}ms` } },
        createElement('span', null, l),
      ),
    ),
  )
}
