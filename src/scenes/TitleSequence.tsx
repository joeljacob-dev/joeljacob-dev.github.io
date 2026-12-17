import { ArrowDown } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { titleCards, type Field } from '../content/film'
import { person } from '../content/profile'
import type { Capabilities } from '../lib/capabilities'
import { onScroll, scrollToId } from '../lib/scroll'

const TitleSet = lazy(() => import('../three/TitleSet'))

/** Where each card's text sits, so the 3D aperture for the next colour always opens elsewhere. */
const PLACE = [
  'items-end justify-start text-left',
  'items-end justify-end text-right',
  'items-end justify-start text-left',
  'items-end justify-end text-right',
]

/**
 * Opening titles. Four full-screen title cards, one per discipline, read in order.
 * With WebGL and motion, the cards scroll over a sticky 3D set and the camera dollies through
 * a widescreen aperture in each card, so the next colour arrives as a cut. Without it (or with
 * reduced motion, or before JavaScript runs) each card simply carries its own colour.
 */
export default function TitleSequence({ caps, paused, threeD }: { caps: Capabilities; paused: boolean; threeD: boolean }) {
  const root = useRef<HTMLElement>(null)
  const shared = useRef({ progress: 0, px: 0, py: 0 }).current
  const [visible, setVisible] = useState(true)
  const live = caps.ready && caps.webgl && !caps.reducedMotion && threeD

  useEffect(() => {
    if (!live) return
    const el = root.current
    if (!el) return
    let top = 0
    let vh = window.innerHeight
    const layout = () => {
      top = el.getBoundingClientRect().top + window.scrollY
      vh = window.innerHeight
    }
    const update = () => {
      shared.progress = Math.max(0, (window.scrollY - top) / vh)
    }
    layout()
    update()
    const off = onScroll(update)
    const onResize = () => {
      layout()
      update()
    }
    window.addEventListener('resize', onResize)
    const onPointer = (e: PointerEvent) => {
      shared.px = (e.clientX / window.innerWidth) * 2 - 1
      shared.py = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    if (caps.finePointer) window.addEventListener('pointermove', onPointer, { passive: true })
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => {
      off()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      io.disconnect()
    }
  }, [live, caps.finePointer, shared])

  return (
    <section id="top" ref={root} aria-label="Opening titles" className="relative" data-scene="Opening titles">
      {live && (
        <div className="sticky top-0 h-svh w-full" aria-hidden>
          <Suspense fallback={<div className="h-full w-full bg-vermilion" />}>
            <TitleSet shared={shared} paused={paused || !visible} />
          </Suspense>
        </div>
      )}
      <div className={live ? '-mt-[100svh]' : ''}>
        {titleCards.map((c, i) => (
          <Card key={c.title} index={i} field={c.field} title={c.title} line={c.line} live={live} />
        ))}
      </div>
    </section>
  )
}

function Card({ index, field, title, line, live }: { index: number; field: Field; title: string; line: string; live: boolean }) {
  const first = index === 0
  return (
    <div
      className={`field-${field} relative flex min-h-svh shell pb-[clamp(2.5rem,7vh,5rem)] pt-28 ${PLACE[index]} ${live ? '!bg-transparent' : ''}`}
    >
      <div className={`flex max-w-full flex-col ${index % 2 ? 'items-end' : 'items-start'}`}>
        {first ? (
          <>
            <h1 className="title-xl text-[clamp(4.4rem,19vw,19rem)] md:text-[clamp(4rem,17.5vw,19rem)]">
              <span className="block">Joel</span>
              <span className="block">Jacob</span>
            </h1>
            <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-6">
              <p className="lede max-w-[30ch] font-medium">{line}</p>
              <div className="flex flex-wrap gap-3">
                <a className="btn btn-solid" href={person.cvPath} download>
                  Download CV <ArrowDown size={16} aria-hidden />
                </a>
                <a
                  className="btn"
                  href="#credits"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId('credits')
                  }}
                >
                  Get in touch
                </a>
              </div>
            </div>
            {live && (
              <p className="script dim mt-10" aria-hidden>
                Scroll to run the titles
              </p>
            )}
          </>
        ) : (
          <>
            <p className="title-xl text-[clamp(3.2rem,13vw,14rem)]">
              {title}
            </p>
            <p className="lede mt-6 max-w-[34ch] font-medium">{line}</p>
          </>
        )}
      </div>
    </div>
  )
}
