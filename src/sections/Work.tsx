import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Motif from '../components/Motif'
import { Reveal, SectionHeading } from '../components/Reveal'
import { projects, type Category, type Project } from '../content/profile'
import { openWithMorph, projectPath } from '../lib/router'

const FILTERS: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'Independent software', label: 'Independent software' },
  { id: 'Strategy work', label: 'Strategy work' },
  { id: 'Venture', label: 'Venture' },
  { id: 'Integrated open-source tool', label: 'Open-source I integrate' },
]

export default function Work({ onOpen }: { onOpen: (slug: string) => void }) {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const list = projects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          title={
            <>
              Things I've <em className="text-mist">planned</em>, built and <em className="text-volt">shipped to myself.</em>
            </>
          }
          intro="Strategy work for real organisations, and independent software built to learn how AI, automation and safety rules behave. Each project states its real status; none is a commercial release."
        />

        <Reveal className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${filter === f.id ? 'bg-paper text-void' : 'border border-white/10 text-ash hover:text-paper'}`}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {list.map((p, i) => (
            <li key={p.slug} className={spanFor(i, filter === 'all')}>
              <Card project={p} onOpen={onOpen} large={filter === 'all' && i < 2} wide={filter === 'all' && i === 7} delay={(i % 3) * 80} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Editorial rhythm: two featured, three across, two across, then one full-width closer. */
function spanFor(i: number, all: boolean) {
  if (!all) return 'lg:col-span-3'
  if (i < 2) return 'lg:col-span-3'
  if (i < 5) return 'lg:col-span-2'
  if (i === 7) return 'md:col-span-2 lg:col-span-6'
  return 'lg:col-span-3'
}

function Card({ project, onOpen, large, wide = false, delay }: { project: Project; onOpen: (s: string) => void; large: boolean; wide?: boolean; delay: number }) {
  // The link stays still (a stable hit area); only the inner surface tilts and catches the light.
  // Written straight to the element in one rAF per frame, so pointer movement never re-renders React.
  const surface = useRef<HTMLDivElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const el = surface.current
      if (!el) return
      const f = wide ? 1 / 3 : 1
      el.style.transform = `rotateX(${(py - 0.5) * -6 * f}deg) rotateY(${(px - 0.5) * 8 * f}deg)`
      el.style.setProperty('--lx', `${px * 100}%`)
      el.style.setProperty('--ly', `${py * 100}%`)
    })
  }
  const onLeave = () => {
    cancelAnimationFrame(frame.current)
    if (surface.current) surface.current.style.transform = ''
  }
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  return (
    <Reveal delay={delay} className="h-full">
      <a
        href={projectPath(project.slug)}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
          e.preventDefault()
          onLeave()
          openWithMorph(media.current, () => onOpen(project.slug))
        }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="group block h-full rounded-3xl [perspective:1200px]"
      >
        <div
          ref={surface}
          className={`tilt card-surface relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-coal/80 transition-colors duration-500 group-hover:border-white/15 ${wide ? 'lg:flex-row' : ''}`}
          style={{ ['--accent' as string]: project.accent }}
        >
          <div ref={media} className={`relative overflow-hidden ${wide ? 'aspect-[16/10] lg:aspect-auto lg:w-[58%] lg:min-h-[340px]' : large ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
            <Motif project={project} className="absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-cine)] group-hover:scale-[1.05]" />
            <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-void/70 px-3 py-1 text-[0.64rem] font-medium uppercase tracking-[0.14em] text-mist">
              {project.category}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className={`display text-paper ${large ? 'text-5xl' : 'text-4xl'}`}>{project.name}</h3>
              <span className="mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-paper transition-[transform,border-color,background-color] duration-500 ease-[var(--ease-cine)] group-hover:rotate-45 group-hover:border-[var(--accent)] group-hover:bg-white/5">
                <ArrowUpRight size={16} aria-hidden />
              </span>
            </div>
            <p className="mt-3 leading-relaxed text-mist">{project.oneLiner}</p>
            <p className="mt-auto flex items-center gap-2 pt-6 text-xs text-ash">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accent }} aria-hidden />
              {project.status}
            </p>
            <span className="sr-only">Read the {project.name} case study</span>
          </div>
          <span className="card-light" aria-hidden />
        </div>
      </a>
    </Reveal>
  )
}
