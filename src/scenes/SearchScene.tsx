import { Frame, Intertitle, Shot } from '../components/Film'
import { InView } from '../components/Reveal'
import { photos, sceneProjects } from '../content/film'
import { achievements, campaign } from '../content/profile'

/**
 * Scene 2: Search. The agency results are the evidence, set as a ledger: figure, what moved,
 * and where it is recorded. Then the strategy work plays as shots.
 */
export default function SearchScene({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section id="search" data-scene="Search" aria-labelledby="search-title" className="field-ochre">
      <Intertitle id="search" field="ochre" scene={2} title="Search" line="Technical SEO, intent mapping and content strategy, measured in traffic and rankings for agency clients." />
      <div className="shell pb-[clamp(4rem,8vw,7rem)]">
        <Frame photo={photos.catalog} className="-mt-2" />

        <div className="mt-[clamp(4rem,9vw,8rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <h3 className="title text-[clamp(1.9rem,3.4vw,3rem)]">What moved</h3>
          <ol>
            {achievements.map((a, i) => (
              <InView
                as="li"
                key={a.label + a.context}
                delay={Math.min(i * 60, 240)}
                className="rise rule grid grid-cols-[minmax(6.5rem,auto)_1fr] items-baseline gap-x-6 gap-y-1 border-t py-5 md:grid-cols-[11rem_1fr_minmax(0,16rem)]"
              >
                <span className="title tabular text-[clamp(2.2rem,4.4vw,3.8rem)]">
                  {a.prefix}
                  {a.value}
                  {a.suffix}
                </span>
                <span className="text-lg leading-snug">{a.label}</span>
                <span className="script dim col-start-2 md:col-start-auto">{a.context}</span>
              </InView>
            ))}
          </ol>
        </div>

        <div className="mt-[clamp(4rem,9vw,8rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <h3 className="title text-[clamp(1.9rem,3.4vw,3rem)]">A live pilot</h3>
          <div>
            <p className="lede measure">
              For an MSc live brief I planned a 12-month digital strategy for Maggie&rsquo;s Cancer Charity and ran a real paid-media pilot.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
              {campaign.stats.map((s) => (
                <div key={s.label} className="rule border-t pt-3">
                  <dt className="role dim">{s.label}</dt>
                  <dd className="title tabular mt-2 text-[clamp(1.6rem,2.6vw,2.4rem)]">
                    {s.value.toLocaleString('en-GB', { minimumFractionDigits: s.decimals, maximumFractionDigits: s.decimals })}
                    {s.suffix}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="script dim mt-4">{campaign.note}</p>
          </div>
        </div>

        <div className="mt-[clamp(4rem,9vw,8rem)]">
          {sceneProjects.search.map((slug, i) => (
            <Shot key={slug} slug={slug} scene={2} shot={i + 1} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
