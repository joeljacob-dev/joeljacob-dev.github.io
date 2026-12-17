import { InView, TitleLines } from '../components/Reveal'
import { about, person } from '../content/profile'

const facts = [
  { k: 'Based in', v: person.location },
  { k: 'Works in', v: 'SEO & organic growth, content, analytics' },
  { k: 'Builds', v: 'AI workflows and software, with tests' },
  { k: 'Shoots', v: 'Photography and video, freelance since 2018' },
  { k: 'Studied', v: 'MSc Digital Marketing, LJMU (2025) · BAMMC, Wilson College (2022)' },
]

/** Scene 1: the synopsis. Who Joel is, in his own words, with the credit block alongside. */
export default function Synopsis() {
  return (
    <section id="synopsis" data-scene="Synopsis" aria-labelledby="synopsis-title" className="field-bone shell scene-pad">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-20">
        <InView as="dl" className="rise order-2 space-y-5 lg:order-1 lg:pt-4">
          {facts.map((f) => (
            <div key={f.k} className="rule grid grid-cols-[6.5rem_1fr] gap-4 border-t pt-3">
              <dt className="role dim pt-0.5">{f.k}</dt>
              <dd className="leading-snug">{f.v}</dd>
            </div>
          ))}
        </InView>
        <div className="order-1 lg:order-2">
          <TitleLines
            as="h2"
            id="synopsis-title"
            className="title text-[clamp(2.4rem,5.6vw,5.6rem)]"
            lines={['Most people meet me', 'through search results', 'I helped move.']}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-10">
            {about.paragraphs.map((p, i) => (
              <InView as="p" key={i} delay={i * 80} className="rise measure leading-relaxed">
                {p}
              </InView>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
