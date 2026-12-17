import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Suspense, useCallback, useEffect, type ReactNode } from 'react'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import ProjectDialog from './components/ProjectDialog'
import SceneLayer from './components/SceneLayer'
import { projects } from './content/profile'
import { home, projectMeta } from './content/seo'
import { set3DEnabled, use3DPreference, useCapabilities } from './lib/capabilities'
import { useRoute } from './lib/router'
import { startScroll } from './lib/scroll'
import About from './sections/About'
import Achievements from './sections/Achievements'
import Contact, { Footer } from './sections/Contact'
import CreativeLab from './sections/CreativeLab'
import Experience from './sections/Experience'
import Expertise from './sections/Expertise'
import Hero from './sections/Hero'
import Work from './sections/Work'
import './styles.css'

export default function App({ initialPath }: { initialPath: string }) {
  const caps = useCapabilities()
  const threeD = use3DPreference()
  const { slug, open, close } = useRoute(initialPath)

  useEffect(() => {
    if (!caps.ready) return
    return startScroll(caps.reducedMotion)
  }, [caps.ready, caps.reducedMotion])

  // Keep the document title in step with the open case study.
  useEffect(() => {
    const p = projects.find((x) => x.slug === slug)
    document.title = p ? projectMeta(p).title : home.title
  }, [slug])

  const toggle3D = useCallback(() => set3DEnabled(!threeD), [threeD])
  const canThreeD = caps.ready && caps.webgl

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <SceneLayer caps={caps} enabled={threeD} paused={!!slug} />
      {caps.ready && caps.finePointer && !caps.reducedMotion && <Cursor />}
      <Nav threeD={threeD} canThreeD={canThreeD} onToggle3D={toggle3D} />
      <main id="main" className="relative z-10">
        <Hero />
        <Lazy>
          <About />
        </Lazy>
        <Lazy>
          <Expertise />
        </Lazy>
        <Lazy>
          <Experience />
        </Lazy>
        <Lazy>
          <Work onOpen={open} />
        </Lazy>
        <Lazy>
          <CreativeLab />
        </Lazy>
        <Lazy>
          <Achievements />
        </Lazy>
        <Lazy>
          <Contact />
        </Lazy>
      </main>
      <Footer />
      <ProjectDialog slug={slug} onClose={close} onOpen={open} />
      </MotionConfig>
    </LazyMotion>
  )
}

/**
 * Each section is its own Suspense boundary, so React hydrates the prerendered page in
 * small chunks and yields to the browser between them instead of one long blocking task.
 */
function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>
}
