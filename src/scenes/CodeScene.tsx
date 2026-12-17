import { Intertitle, Shot } from '../components/Film'
import { InView } from '../components/Reveal'
import { sceneProjects } from '../content/film'

/** Scene 4: Code. The software projects, each with its real status and evidence. */
export default function CodeScene({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section id="code" data-scene="Code" aria-labelledby="code-title" className="field-ink">
      <Intertitle
        id="code"
        field="ink"
        scene={4}
        title="Code"
        line="I build the tools I wish existed, with tests, audits and approval gates. None are products for sale; each says exactly how far along it is."
      />
      <div className="shell pb-[clamp(4rem,8vw,7rem)]">
        <InView as="p" className="rise lede measure md:ml-[calc(8.5rem+2.5rem)]">
          They are how I learn how software, AI agents and safety rules actually behave. Career-ops is an open-source tool I run and integrate, not my creation, and it is credited as such.
        </InView>
        <div className="mt-[clamp(3rem,7vw,6rem)]">
          {sceneProjects.code.map((slug, i) => (
            <Shot key={slug} slug={slug} scene={4} shot={i + 1} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
