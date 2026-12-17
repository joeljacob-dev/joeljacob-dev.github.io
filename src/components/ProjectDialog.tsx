import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../content/profile'
import { morph, projectPath } from '../lib/router'
import { lockScroll } from '../lib/scroll'
import { Notes, projectField } from './Film'

type Props = { slug: string | null; onClose: () => void; onOpen: (slug: string) => void }

/**
 * A case study, staged as its own scene in the colour of the scene it plays in.
 * Each also exists as a prerendered URL (/work/<slug>/). Accessible modal: focus moves in,
 * Tab is trapped, Escape closes, focus returns to the trigger.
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
  const [morphing] = useState(() => morph.active)
  const field = projectField(project.slug)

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
      className={`field-${field} fixed inset-0 z-[60] outline-none`}
      initial={morphing ? false : { clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.45, ease: [0.7, 0, 0.2, 1] } }}
      transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
    >
      <div ref={scroller} className="absolute inset-0 overflow-y-auto overscroll-contain" data-lenis-prevent>
        <article className="shell pb-24">
          <div className="sticky top-0 z-10 flex justify-end py-3 md:py-4">
            <button type="button" onClick={onClose} className="btn btn-solid" aria-label="Close case study">
              <X size={18} aria-hidden /> Close
            </button>
          </div>

          <header className="flex min-h-[70svh] flex-col justify-end pb-10">
            <h2 id={`case-${project.slug}`} className="case-media title text-[clamp(3rem,9.5vw,10rem)] [overflow-wrap:anywhere]">
              {project.name}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end">
              <p className="lede measure font-medium">{project.oneLiner}</p>
              <Notes
                items={[
                  { k: 'Status', v: project.status },
                  { k: 'Kind', v: `${project.category}, ${project.year}` },
                ]}
              />
            </div>
          </header>

          <dl className="rule grid grid-cols-2 border-t md:grid-cols-3">
            {project.facts.map((f) => (
              <div key={f.label} className="rule border-b py-6 pr-6">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="title tabular block text-[clamp(2.4rem,5vw,4.5rem)]">{f.value}</span>
                  <span className="dim mt-2 block leading-snug">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-[clamp(4rem,8vw,7rem)] grid gap-x-16 gap-y-12 lg:grid-cols-[12rem_minmax(0,1fr)]">
            <Block label="Overview" text={project.overview} />
            <Block label="The problem" text={project.problem} />
            <Block label="The approach" text={project.solution} />
            <Block label="My part" text={project.contribution} />

            <h3 className="role pt-1">What stands out</h3>
            <ul className="space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="rule measure border-t pt-3 text-lg leading-relaxed">
                  {h}
                </li>
              ))}
            </ul>

            <h3 className="role pt-1">Made with</h3>
            <p className="script text-base">{project.stack.join(' · ')}</p>

            {project.gallery && project.gallery.length > 0 && (
              <>
                <h3 className="role pt-1">Stills</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((g) => (
                    <img key={g.src} src={g.src} alt={g.alt} loading="lazy" decoding="async" className="w-full" />
                  ))}
                </div>
              </>
            )}

            <h3 className="role pt-1">Evidence</h3>
            <p className="script dim">{project.evidence}</p>
          </div>

          <nav className="rule mt-[clamp(4rem,8vw,7rem)] grid border-t sm:grid-cols-2" aria-label="More projects">
            <a href={projectPath(prev.slug)} onClick={go(prev.slug)} className="group rule border-b py-8 sm:border-b-0 sm:border-r sm:pr-8">
              <span className="role inline-flex items-center gap-2">
                <ArrowLeft size={14} aria-hidden /> Previous
              </span>
              <span className="title mt-3 block text-[clamp(1.8rem,3.4vw,3rem)] group-hover:underline">{prev.name}</span>
            </a>
            <a href={projectPath(next.slug)} onClick={go(next.slug)} className="group py-8 text-right sm:pl-8">
              <span className="role inline-flex items-center gap-2">
                Next <ArrowRight size={14} aria-hidden />
              </span>
              <span className="title mt-3 block text-[clamp(1.8rem,3.4vw,3rem)] group-hover:underline">{next.name}</span>
            </a>
          </nav>
        </article>
      </div>
    </m.div>
  )
}

function Block({ label, text }: { label: string; text: string }) {
  return (
    <>
      <h3 className="role pt-1">{label}</h3>
      <p className="measure text-lg leading-relaxed">{text}</p>
    </>
  )
}
