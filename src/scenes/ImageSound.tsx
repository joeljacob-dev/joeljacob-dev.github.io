import { Frame, Intertitle, Shot } from '../components/Film'
import { InView } from '../components/Reveal'
import { photos, sceneProjects } from '../content/film'
import { creative } from '../content/profile'

/** Scene 3: Image & Sound. The creative practice, honestly framed, then the music software. */
export default function ImageSound({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section id="image-sound" data-scene="Image & Sound" aria-labelledby="image-sound-title" className="field-green">
      <Intertitle
        id="image-sound"
        field="green"
        scene={3}
        title="Image & Sound"
        line="Photography and video for freelance clients since 2018, and music production through software I am building."
      />
      <div className="shell pb-[clamp(4rem,8vw,7rem)]">
        <Frame photo={photos.soundstage} />
        <div className="mt-[clamp(4rem,9vw,8rem)] grid gap-x-16 gap-y-14 md:grid-cols-2">
          {creative.map((c, i) => (
            <InView as="article" key={c.id} delay={(i % 2) * 90} className={`rise rule border-t pt-5 ${i % 2 ? 'md:mt-24' : ''}`}>
              <h3 className="title text-[clamp(1.9rem,3.4vw,3.1rem)]">{c.title}</h3>
              <p className="script dim mt-2">{c.kicker}</p>
              <p className="measure mt-4 leading-relaxed">{c.text}</p>
            </InView>
          ))}
        </div>
        <Frame photo={photos.reels} className="mt-[clamp(4rem,9vw,8rem)] md:ml-[18%]" />
        <div className="mt-[clamp(3rem,7vw,6rem)]">
          {sceneProjects['image-sound'].map((slug, i) => (
            <Shot key={slug} slug={slug} scene={3} shot={i + 1} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
