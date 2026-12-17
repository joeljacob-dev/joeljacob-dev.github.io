import { InView, TitleLines } from '../components/Reveal'
import { domains, levelLabel, type Level } from '../content/profile'

const MARK: Record<Level, string> = { professional: 'Pro', project: 'Own', developing: 'Learning' }

/**
 * Scene 5: Departments. Four crews, each skill credited with how it has actually been used,
 * so the list cannot read as keyword stuffing.
 */
export default function Departments() {
  return (
    <section id="departments" data-scene="Departments" aria-labelledby="departments-title" className="field-bone shell scene-pad">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <TitleLines as="h2" id="departments-title" className="title text-[clamp(2.6rem,7vw,7rem)]" lines={['Departments']} />
        <dl className="script flex flex-wrap gap-x-6 gap-y-1" aria-label="Key">
          {(Object.keys(MARK) as Level[]).map((l) => (
            <div key={l} className="flex gap-2">
              <dt className="font-bold">{MARK[l]}</dt>
              <dd className="dim">{levelLabel[l]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-[clamp(3rem,7vw,6rem)] grid gap-x-12 gap-y-16 md:grid-cols-2 xl:grid-cols-4">
        {domains.map((d, i) => (
          <InView as="article" key={d.id} delay={i * 80} className="rise">
            <h3 className="title rule border-b pb-4 text-[clamp(1.5rem,2.2vw,2rem)]">{d.name}</h3>
            <p className="dim mt-4 text-[0.95rem] leading-snug">{d.blurb}</p>
            <ul className="mt-6">
              {d.skills.map((s) => (
                <li key={s.name} className="rule flex items-baseline justify-between gap-4 border-t py-2.5">
                  <span className="leading-snug">{s.name}</span>
                  <span className={`script shrink-0 ${s.level === 'professional' ? 'font-bold' : 'dim'}`}>
                    <span className="sr-only">{levelLabel[s.level]}</span>
                    <span aria-hidden>{MARK[s.level]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </InView>
        ))}
      </div>
    </section>
  )
}
