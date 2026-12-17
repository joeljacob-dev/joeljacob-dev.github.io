import { InView, TitleLines } from '../components/Reveal'
import { experience } from '../content/profile'

const KIND: Record<string, string> = {
  agency: 'Agency',
  'in-house': 'In-house',
  freelance: 'Freelance',
  education: 'Education',
  additional: 'Additional',
}

/** Scene 6: Filmography. Every role in order, with the results the CV records for it. */
export default function Filmography() {
  return (
    <section id="filmography" data-scene="Filmography" aria-labelledby="filmography-title" className="field-ink shell scene-pad">
      <TitleLines as="h2" id="filmography-title" className="title text-[clamp(2.6rem,7vw,7rem)]" lines={['Filmography']} />
      <ol className="mt-[clamp(3rem,7vw,6rem)]">
        {experience.map((r, i) => (
          <InView
            as="li"
            key={r.role + r.dates}
            delay={Math.min(i * 50, 200)}
            className="rise rule grid gap-x-10 gap-y-4 border-t py-8 md:grid-cols-[11rem_minmax(0,1.3fr)_minmax(0,1fr)] md:py-10"
          >
            <p className="script tabular dim">
              {r.dates}
              <br />
              {KIND[r.kind]}
            </p>
            <div>
              <h3 className="title text-[clamp(1.6rem,2.8vw,2.5rem)]">{r.role}</h3>
              <p className="role dim mt-2">{r.org}</p>
              <ul className="mt-5 space-y-2">
                {r.points.map((pt) => (
                  <li key={pt} className="measure leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            {r.metrics && (
              <dl className="space-y-4 md:pt-1">
                {r.metrics.map((m) => (
                  <div key={m.label} className="rule border-t pt-3">
                    <dt className="sr-only">{m.label}</dt>
                    <dd>
                      <span className="title tabular block text-[clamp(1.8rem,3vw,2.6rem)] text-ochre">{m.value}</span>
                      <span className="dim mt-1 block leading-snug">{m.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </InView>
        ))}
      </ol>
    </section>
  )
}
