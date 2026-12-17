import { ArrowUpRight } from 'lucide-react'
import GenerativeArt from '../components/GenerativeArt'
import { Reveal, SectionHeading } from '../components/Reveal'
import { creative, person } from '../content/profile'
import { scrollToId } from '../lib/scroll'

// Editorial layout: a tall feature, a wide frame, and two squares.
const LAYOUT = ['md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto', 'md:col-span-5 aspect-[16/10]', 'md:col-span-5 aspect-[16/10]', 'md:col-span-12 aspect-[21/9]']

export default function CreativeLab() {
  return (
    <section id="creative" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeading
          title={
            <>
              Where strategy <em className="text-mist">learns to</em> <em className="text-[#ffb38a]">feel.</em>
            </>
          }
          intro="Photography, video, music and experimental AI visuals. Each piece below is a live sketch drawn in your browser to express one discipline. They are not client work."
        />

        <div className="grid gap-5 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(260px,1fr))_auto]">
          {creative.map((c, i) => (
            <Reveal key={c.id} as="figure" delay={(i % 2) * 100} className={`group relative overflow-hidden rounded-3xl border border-white/5 ${LAYOUT[i]}`}>
              <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[var(--ease-cine)] group-hover:scale-[1.03]">
                <GenerativeArt kind={c.id} label={`Generative sketch representing ${c.title.toLowerCase()}`} />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/90 via-void/20 to-transparent" aria-hidden />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="eyebrow">{c.kicker}</p>
                <h3 className="display mt-3 text-4xl text-paper md:text-5xl">{c.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-mist md:text-[0.95rem]">{c.text}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/5 p-8 md:flex-row md:items-center md:p-10">
          <p className="max-w-2xl text-lg leading-relaxed text-mist">
            Looking for a photographer, a videographer or someone who can plan the campaign <em className="display text-2xl text-paper">and</em> shoot it? Ask me for samples of
            client work.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('contact')
            }}
            className="btn btn-ghost shrink-0"
            aria-label={`Ask ${person.name} for creative samples`}
          >
            Ask for samples <ArrowUpRight size={16} aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
