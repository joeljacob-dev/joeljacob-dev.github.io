import { Reveal, SectionHeading } from '../components/Reveal'
import { about } from '../content/profile'

const TICKER = ['Technical SEO', 'Organic growth', 'Content strategy', 'Paid media', 'AI orchestration', 'Agentic workflows', 'Python', 'FastAPI', 'React', 'Photography', 'Cinematography', 'Music production', 'Visual storytelling']

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40" aria-labelledby="about-title">
      <div className="mb-24 overflow-hidden border-y border-white/5 py-5 md:mb-32" aria-hidden>
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="display flex items-center gap-10 text-3xl text-ash/70 md:text-4xl">
              {t}
              <span className="h-1 w-1 rounded-full bg-volt" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div id="about-title">
          <SectionHeading
            title={
              <>
                One person, <em className="text-mist">four</em> dimensions.
              </>
            }
          />
        </div>

        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <Reveal as="p" className="display text-4xl leading-[1.08] text-paper md:text-5xl lg:sticky lg:top-32 lg:self-start">
            “{about.lead}”
          </Reveal>
          <div className="space-y-7">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 60} className="text-lg leading-[1.75] text-mist">
                {p}
              </Reveal>
            ))}
          </div>
        </div>

        <ol className="mt-24 grid gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {about.pillars.map((p, i) => (
            <Reveal as="li" key={p.k} delay={i * 90} className="glass group relative !border-0 !rounded-none p-8 md:p-10">
              <span className="font-mono text-xs text-volt">0{i + 1}</span>
              <h3 className="display mt-10 text-4xl text-paper">{p.k}</h3>
              <p className="mt-4 leading-relaxed text-ash">{p.v}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
