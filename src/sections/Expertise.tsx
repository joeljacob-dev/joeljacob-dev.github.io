import { m } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { Reveal, SectionHeading } from '../components/Reveal'
import { domains, levelLabel, type Domain, type Level } from '../content/profile'

const DOMAIN_COLOR: Record<Domain['id'], string> = {
  growth: '#5b8cff',
  ai: '#9a86ff',
  software: '#cfd5df',
  creative: '#ffb38a',
}
const LEVELS: Level[] = ['professional', 'project', 'developing']
const DOTS: Record<Level, number> = { professional: 3, project: 2, developing: 1 }

export default function Expertise() {
  const [active, setActive] = useState(0)
  const [filter, setFilter] = useState<Level | 'all'>('all')
  // Animate list changes only after the visitor interacts, so the prerendered list is visible without JS.
  const [touched, setTouched] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const domain = domains[active]
  const color = DOMAIN_COLOR[domain.id]
  const skills = domain.skills.filter((s) => filter === 'all' || s.level === filter)

  const onKey = (e: React.KeyboardEvent) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (active + dir + domains.length) % domains.length
    setTouched(true)
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="expertise" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          title={
            <>
              A skills map, <em className="text-mist">marked honestly.</em>
            </>
          }
          intro="Every skill is labelled by the evidence behind it: used professionally at an agency or employer, used in my own projects, or currently developing."
        />

        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-10">
          <div role="tablist" aria-label="Skill domains" aria-orientation="vertical" className="flex flex-col gap-2" onKeyDown={onKey}>
            {domains.map((d, i) => {
              const selected = i === active
              const c = DOMAIN_COLOR[d.id]
              return (
                <button
                  key={d.id}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  role="tab"
                  id={`${uid}-tab-${d.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => {
                    setTouched(true)
                    setActive(i)
                  }}
                  className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-[border-color,background-color] duration-500 ease-[var(--ease-cine)] ${
                    selected ? '' : 'border-white/5 hover:border-white/12 hover:bg-white/[0.015]'
                  }`}
                  style={selected ? { borderColor: `color-mix(in oklab, ${c} 45%, transparent)`, background: `color-mix(in oklab, ${c} 7%, rgba(20,23,29,0.7))` } : undefined}
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="display text-3xl text-paper md:text-4xl">{d.name}</span>
                    <span className="text-xs text-ash tabular" aria-label={`${d.skills.length} skills`}>
                      {d.skills.length} skills
                    </span>
                  </span>
                  <span className={`mt-2 block text-sm leading-relaxed transition-colors ${selected ? 'text-mist' : 'text-ash'}`}>{d.blurb}</span>
                </button>
              )
            })}
          </div>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${domain.id}`} className="glass rounded-3xl p-6 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6">
              <p className="eyebrow flex items-center gap-3">
                <span className="h-2 w-2 rounded-full transition-colors duration-500" style={{ background: color }} aria-hidden />
                {domain.name}
              </p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by evidence level">
                {(['all', ...LEVELS] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={filter === l}
                    onClick={() => {
                      setTouched(true)
                      setFilter(l)
                    }}
                    className={`rounded-full px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.12em] transition-[background-color,color,transform] duration-200 active:scale-95 ${
                      filter === l ? 'bg-paper text-void' : 'border border-white/10 text-ash hover:text-paper'
                    }`}
                  >
                    {l === 'all' ? 'All' : levelLabel[l].replace('Used ', '').replace('Currently ', '')}
                  </button>
                ))}
              </div>
            </div>

            <ul className="mt-4 divide-y divide-white/5" aria-live="polite">
              {skills.map((s, i) => (
                <m.li
                  key={`${domain.id}-${s.name}`}
                  initial={touched ? { opacity: 0, x: -8 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.022, 0.25), ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-between gap-6 py-3.5"
                >
                  <span className="text-[1.02rem] text-paper/90">{s.name}</span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="hidden text-xs text-ash sm:inline">{levelLabel[s.level]}</span>
                    <span className="flex gap-1" aria-label={levelLabel[s.level]} role="img">
                      {[0, 1, 2].map((k) => (
                        <span key={k} className="h-1.5 w-1.5 rounded-full" style={{ background: k < DOTS[s.level] ? color : 'rgba(207,213,223,.15)' }} />
                      ))}
                    </span>
                  </span>
                </m.li>
              ))}
              {skills.length === 0 && <li className="py-6 text-ash">No skills at this level in {domain.name}.</li>}
            </ul>

            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/5 pt-6 text-xs text-ash">
              {LEVELS.map((l) => (
                <span key={l} className="flex items-center gap-2">
                  <span className="flex gap-0.5" aria-hidden>
                    {[0, 1, 2].map((k) => (
                      <span key={k} className="h-1 w-1 rounded-full" style={{ background: k < DOTS[l] ? '#cfd5df' : 'rgba(207,213,223,.15)' }} />
                    ))}
                  </span>
                  {levelLabel[l]}
                </span>
              ))}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
