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
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

/**
 * Fades and lifts its content into view once. Content is visible without JavaScript
 * (the hidden state only applies when <html class="js">), so prerendered HTML stays readable.
 */
export function Reveal({
  as = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}: { as?: ElementType; delay?: number; className?: string; children: ReactNode } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null)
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
  return createElement(as, { ref, className: `reveal ${className}`, style: { '--d': `${delay}ms` }, ...rest }, children)
}

export function SectionHeading({ title, intro }: { title: ReactNode; intro?: ReactNode }) {
  return (
    <header className="mb-14 max-w-3xl md:mb-20">
      <MaskReveal as="h2" className="display text-5xl text-paper md:text-7xl">
        {title}
      </MaskReveal>
      {intro && (
        <Reveal as="p" delay={180} className="mt-7 max-w-2xl text-lg leading-relaxed text-mist">
          {intro}
        </Reveal>
      )}
    </header>
  )
}

/** Section titles wipe up out of their own baseline, echoing the hero headline. */
export function MaskReveal({
  as = 'div',
  delay = 0,
  className = '',
  children,
}: {
  as?: ElementType
  delay?: number
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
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
  // The observed element stays unclipped: a clip-path on the target itself shrinks its
  // intersection area to zero and the observer would never fire. Only the inner line is clipped.
  return createElement(
    as,
    { ref, className: `reveal-mask ${className}`, style: { '--d': `${delay}ms` } },
    createElement('span', { className: 'reveal-mask-line' }, children),
  )
}
