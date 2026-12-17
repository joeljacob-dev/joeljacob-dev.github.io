import Counter from '../components/Counter'
import { Reveal, SectionHeading } from '../components/Reveal'
import { achievements, campaign } from '../content/profile'

export default function Achievements() {
  return (
    <section id="results" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          title={
            <>
              Numbers I can <em className="text-volt">stand behind.</em>
            </>
          }
          intro="Only verified figures from my CV, each shown with the context it came from."
        />

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.label + a.context} delay={(i % 4) * 70} className={`bg-coal/90 p-7 md:p-9 ${i === 0 ? 'lg:col-span-2 lg:row-span-2 lg:flex lg:flex-col lg:justify-between' : ''} ${i >= 5 ? 'lg:col-span-2' : ''} ${i === achievements.length - 1 ? 'sm:col-span-2' : ''}`}>
              <p className={`display leading-none text-paper ${i === 0 ? 'text-8xl md:text-[10rem]' : 'text-6xl'}`}>
                <Counter value={a.value} prefix={a.prefix} suffix={a.suffix} />
              </p>
              <div className={i === 0 ? 'mt-10' : 'mt-6'}>
                <p className="text-paper">{a.label}</p>
                <p className="mt-1 text-sm text-ash">{a.context}</p>
                <div className="mt-5 h-px w-full bg-white/5" aria-hidden>
                  <div className="reveal-bar h-px bg-volt" style={{ width: `${a.value}%` }} />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="glass mt-6 rounded-3xl p-8 md:p-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="display text-3xl text-paper md:text-4xl">{campaign.name}</h3>
            <p className="eyebrow">MSc live brief · 2024–2025</p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
            {campaign.stats.map((s) => (
              <div key={s.label} className="border-t border-white/10 pt-5">
                <dt className="text-sm text-ash">{s.label}</dt>
                <dd className="display mt-2 text-5xl text-paper md:text-6xl">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs text-ash">{campaign.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
