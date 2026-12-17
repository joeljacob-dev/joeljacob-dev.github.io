import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Suspense, useCallback, useEffect, type ReactNode } from 'react'
import Hud from './components/Hud'
import ProjectDialog from './components/ProjectDialog'
import { projects } from './content/profile'
import { home, projectMeta } from './content/seo'
import { set3DEnabled, use3DPreference, useCapabilities } from './lib/capabilities'
import { useRoute } from './lib/router'
import { startScroll } from './lib/scroll'
import CodeScene from './scenes/CodeScene'
import Credits from './scenes/Credits'
import Departments from './scenes/Departments'
import Filmography from './scenes/Filmography'
import ImageSound from './scenes/ImageSound'
import SearchScene from './scenes/SearchScene'
import Synopsis from './scenes/Synopsis'
import TitleSequence from './scenes/TitleSequence'
import './styles.css'

export default function App({ initialPath }: { initialPath: string }) {
  const caps = useCapabilities()
  const threeD = use3DPreference()
  const { slug, open, close } = useRoute(initialPath)

  useEffect(() => {
    if (!caps.ready) return
    return startScroll(caps.reducedMotion)
  }, [caps.ready, caps.reducedMotion])

  useEffect(() => {
    const p = projects.find((x) => x.slug === slug)
    document.title = p ? projectMeta(p).title : home.title
  }, [slug])

  const toggle3D = useCallback(() => set3DEnabled(!threeD), [threeD])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Hud threeD={threeD} canThreeD={caps.ready && caps.webgl && !caps.reducedMotion} onToggle3D={toggle3D} />
        <main id="main">
          <TitleSequence caps={caps} paused={!!slug} threeD={threeD} />
          <Synopsis />
          <Lazy>
            <SearchScene onOpen={open} />
          </Lazy>
          <Lazy>
            <ImageSound onOpen={open} />
          </Lazy>
          <Lazy>
            <CodeScene onOpen={open} />
          </Lazy>
          <Lazy>
            <Departments />
          </Lazy>
          <Lazy>
            <Filmography />
          </Lazy>
          <Lazy>
            <Credits />
          </Lazy>
        </main>
        <ProjectDialog slug={slug} onClose={close} onOpen={open} />
      </MotionConfig>
    </LazyMotion>
  )
}

/** Each scene is its own Suspense boundary, so hydration yields to the browser between them. */
function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>
}
