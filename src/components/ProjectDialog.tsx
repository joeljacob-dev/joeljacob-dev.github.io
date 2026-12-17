import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../content/profile'
import { morph, projectPath } from '../lib/router'
import { lockScroll } from '../lib/scroll'
import Motif from './Motif'

type Props = { slug: string | null; onClose: () => void; onOpen: (slug: string) => void }

/**
 * Immersive case-study view. Each one also exists as its own prerendered URL (/work/<slug>/).
 * Accessible modal: focus moves in, Tab is trapped, Escape closes, focus returns to the trigger.
 */
export default function ProjectDialog({ slug, onClose, onOpen }: Props) {
  const project = projects.find((p) => p.slug === slug) ?? null
  return (
    <AnimatePresence initial={false}>
      {project && <Panel key={project.slug} project={project} onClose={onClose} onOpen={onOpen} />}
    </AnimatePresence>
  )
}

function Panel({ project, onClose, onOpen }: { project: Project; onClose: () => void; onOpen: (slug: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const idx = projects.findIndex((p) => p.slug === project.slug)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  // When the card's artwork is morphing into the header, the page itself should not also travel.
  const [morphing] = useState(() => morph.active)

  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null
    lockScroll(true)
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !ref.current) return
      const f = ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
      returnTo?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [project.slug])

  const go = (s: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    onOpen(s)
  }

  return (
    <m.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`case-${project.slug}`}
      tabIndex={-1}
      className="fixed inset-0 z-[60] outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      // One layer leaves at once, ease-out: the page shows through as fast as the case study goes,
      // with no dark interval and no lingering text.
      exit={{ opacity: 0, transition: { duration: 0.2, ease: [0.25, 1, 0.5, 1] } }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ ['--accent' as string]: project.accent }}
    >
      <div className="absolute inset-0 bg-void" onClick={onClose} aria-hidden />
      <div ref={scroller} className="absolute inset-0 overflow-y-auto overscroll-contain" data-lenis-prevent>
        <m.article
          className="relative mx-auto max-w-6xl px-5 pb-24 pt-6 md:px-10 md:pt-10"
          initial={morphing ? false : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="sticky top-4 z-10 flex justify-end">
            <button type="button" onClick={onClose} className="btn btn-ghost !p-3 bg-void" aria-label="Close case study">
              <X size={18} aria-hidden />
            </button>
          </div>

          <header className="-mt-8 grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
            <div>
              <p className="eyebrow mb-5 flex flex-wrap items-center gap-3">
                <span style={{ color: project.accent }}>{project.category}</span>
                <span className="h-px w-8 bg-line" />
                <span>{project.year}</span>
              </p>
              <h2 id={`case-${project.slug}`} className="display text-6xl text-paper md:text-8xl">
                {project.name}
              </h2>
              <p className="mt-6 max-w-xl text-xl leading-relaxed text-mist">{project.oneLiner}</p>
              <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 px-3.5 py-1.5 text-[0.8rem] text-mist">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.accent }} aria-hidden />
                {project.status}
              </p>
            </div>
            <div className="case-media overflow-hidden rounded-2xl border border-white/5">
              <Motif project={project} className="block h-auto w-full" />
            </div>
          </header>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 md:grid-cols-3">
            {project.facts.map((f) => (
              <div key={f.label} className="bg-coal p-6 md:p-8">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="display block text-5xl text-paper md:text-6xl">{f.value}</span>
                  <span className="mt-3 block text-sm text-ash">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-20 grid gap-16 md:grid-cols-[220px_1fr]">
            <Block label="Overview" text={project.overview} />
            <Block label="The problem" text={project.problem} />
            <Block label="The approach" text={project.solution} />
            <Block label="My contribution" text={project.contribution} />

            <h3 className="eyebrow pt-1.5">What stands out</h3>
            <ul className="space-y-4">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-4 text-lg leading-relaxed text-paper/90">
                  <span className="mt-3 h-px w-5 shrink-0" style={{ background: project.accent }} aria-hidden />
                  {h}
                </li>
              ))}
            </ul>

            <h3 className="eyebrow pt-1.5">Technologies</h3>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-xs text-mist">
                  {s}
                </li>
              ))}
            </ul>

            {project.gallery && project.gallery.length > 0 && (
              <>
                <h3 className="eyebrow pt-1.5">Gallery</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((g) => (
                    <img key={g.src} src={g.src} alt={g.alt} loading="lazy" decoding="async" className="w-full rounded-xl border border-white/5" />
                  ))}
                </div>
              </>
            )}

            <h3 className="eyebrow pt-1.5">Evidence</h3>
            <p className="text-sm leading-relaxed text-ash">{project.evidence}</p>
          </div>

          <nav className="mt-24 grid gap-4 border-t border-white/5 pt-10 sm:grid-cols-2" aria-label="More projects">
            <a href={projectPath(prev.slug)} onClick={go(prev.slug)} className="group rounded-2xl border border-white/5 p-6 transition-colors hover:border-white/15">
              <span className="eyebrow flex items-center gap-2">
                <ArrowLeft size={14} aria-hidden /> Previous
              </span>
              <span className="display mt-3 block text-3xl text-paper">{prev.name}</span>
            </a>
            <a href={projectPath(next.slug)} onClick={go(next.slug)} className="group rounded-2xl border border-white/5 p-6 text-right transition-colors hover:border-white/15">
              <span className="eyebrow flex items-center justify-end gap-2">
                Next <ArrowRight size={14} aria-hidden />
              </span>
              <span className="display mt-3 block text-3xl text-paper">{next.name}</span>
            </a>
          </nav>
        </m.article>
      </div>
    </m.div>
  )
}

function Block({ label, text }: { label: string; text: string }) {
  return (
    <>
      <h3 className="eyebrow pt-1.5">{label}</h3>
      <p className="max-w-3xl text-lg leading-relaxed text-paper/85">{text}</p>
    </>
  )
}
