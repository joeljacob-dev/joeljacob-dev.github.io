import { useEffect, useRef, useState } from 'react'
import { Reveal, SectionHeading } from '../components/Reveal'
import { experience, type Role } from '../content/profile'
import { scrollListeners } from '../lib/scroll'

const career = experience.filter((r) => r.kind === 'agency' || r.kind === 'in-house' || r.kind === 'freelance')
const education = experience.filter((r) => r.kind === 'education')
const additional = experience.filter((r) => r.kind === 'additional')

const KIND_LABEL: Record<Role['kind'], string> = {
  agency: 'Agency',
  'in-house': 'In-house',
  freelance: 'Freelance',
  education: 'Education',
  additional: 'Additional employment',
}

export default function Experience() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLElement | null)[]>([])

  // The sticky column follows whichever role sits in the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  // The timeline rule fills as the reader moves through the career, ending at the viewport's middle.
  const list = useRef<HTMLOListElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const ol = list.current
        const bar = fill.current
        if (!ol || !bar) return
        const r = ol.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height))
        bar.style.transform = `scaleY(${p})`
      })
    }
    update()
    scrollListeners.add(update)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      scrollListeners.delete(update)
      window.removeEventListener('scroll', update)
    }
  }, [])

  const current = career[active]

  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          title={
            <>
              Growth, <em className="text-mist">measured.</em>
            </>
          }
          intro="Agency SEO and social, in-house marketing and a freelance practice since 2018. Every figure below is taken from my CV."
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          {/* Sticky editorial marker (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-32" aria-hidden>
              <p className="eyebrow">{KIND_LABEL[current.kind]}</p>
              <p className="mt-4 overflow-hidden pb-[0.08em]">
                <span key={current.dates} className="display roll-in block text-7xl leading-none text-paper tabular">
                  {current.dates.split('–')[0].trim().split(' ').pop()}
                </span>
              </p>
              <p key={current.org} className="fade-in mt-6 text-mist" style={{ animationDuration: '0.6s' }}>
                {current.org}
              </p>
              <div className="mt-10 flex flex-col gap-2">
                {career.map((r, i) => (
                  <span key={r.role} className="flex items-center gap-3 text-xs">
                    <span className={`h-px w-12 origin-left transition-[transform,background-color] duration-700 ease-[var(--ease-cine)] ${i === active ? 'scale-x-100 bg-volt' : 'scale-x-[0.42] bg-line'}`} />
                    <span className={i === active ? 'text-paper' : 'text-ash'}>{r.role}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ol ref={list} className="relative border-l border-white/10">
            <span ref={fill} className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-volt/0 via-volt to-iris" style={{ transform: 'scaleY(0)' }} aria-hidden />
            {career.map((r, i) => (
              <li
                key={r.role}
                ref={(el) => {
                  items.current[i] = el
                }}
                data-index={i}
                className="relative pb-20 pl-8 last:pb-0 md:pl-14"
              >
                <span
                  className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border transition-[background-color,border-color,box-shadow] duration-500 ${i === active ? 'border-volt bg-volt shadow-[0_0_0_6px_rgba(91,140,255,0.14)]' : 'border-white/30 bg-void'}`}
                  aria-hidden
                />
                <Reveal>
                  <p className="font-mono text-xs tracking-wide text-ash">
                    {r.dates} <span className="mx-2 text-line">/</span> {KIND_LABEL[r.kind]}
                  </p>
                  <h3 className="display mt-3 text-4xl text-paper md:text-5xl">{r.role}</h3>
                  <p className="mt-2 text-lg text-mist">{r.org}</p>

                  {r.metrics && (
                    <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
                      {r.metrics.map((mt) => (
                        <div key={mt.label} className="max-w-[13rem]">
                          <dt className="sr-only">{mt.label}</dt>
                          <dd>
                            <span className="display block text-5xl text-volt">{mt.value}</span>
                            <span className="mt-1 block text-sm leading-snug text-ash">{mt.label}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <ul className="mt-8 space-y-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-4 leading-relaxed text-mist">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-line" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>

                  {r.tools && (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
                      {r.tools.map((t) => (
                        <li key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.68rem] text-ash">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-28 grid gap-6 md:grid-cols-2">
          {education.map((r, i) => (
            <Reveal key={r.role} delay={i * 80} className="glass rounded-3xl p-8 md:p-10">
              <p className="eyebrow">Education · {r.dates}</p>
              <h3 className="display mt-5 text-3xl text-paper md:text-4xl">{r.role}</h3>
              <p className="mt-2 text-mist">{r.org}</p>
              <ul className="mt-6 space-y-2 text-sm leading-relaxed text-ash">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {additional.map((r) => (
          <Reveal key={r.role} className="mt-6 flex flex-col gap-3 rounded-3xl border border-white/5 p-8 md:flex-row md:items-start md:gap-12 md:p-10">
            <div className="md:w-72 md:shrink-0">
              <p className="eyebrow">Additional employment</p>
              <p className="mt-3 text-paper">{r.role}</p>
              <p className="text-sm text-ash">
                {r.org} · {r.dates}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ash">{r.points.join(' ')}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
