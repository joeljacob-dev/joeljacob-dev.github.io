import { ArrowDown, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { scenes } from '../content/film'
import { person } from '../content/profile'
import { lockScroll, onScroll, scrollToId, scrollState } from '../lib/scroll'

const FPS = 24
const PX_PER_SECOND = 90

function timecode(y: number) {
  const totalFrames = Math.floor((y / PX_PER_SECOND) * FPS)
  const f = totalFrames % FPS
  const s = Math.floor(totalFrames / FPS)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`
}

/**
 * Burned-in window boxes, the way rushes carry timecode: the mark and scene index on the left,
 * the running timecode, current scene and CV on the right. Scroll is the playhead.
 */
export default function Hud({ threeD, canThreeD, onToggle3D }: { threeD: boolean; canThreeD: boolean; onToggle3D: () => void }) {
  const tc = useRef<HTMLSpanElement>(null)
  const [scene, setScene] = useState<string>(scenes[0].name)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const write = () => {
      if (tc.current) tc.current.textContent = timecode(scrollState.y)
    }
    write()
    return onScroll(write)
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-scene]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setScene(e.target.getAttribute('data-scene') || '')
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a href="#main" className="skip btn btn-solid field-ink">
        Skip to content
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-3 p-3 md:p-4">
        <nav aria-label="Primary" className="pointer-events-auto flex bg-ink text-bone">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('top')
            }}
            className="flex min-h-11 items-center px-3 text-sm font-extrabold [font-stretch:125%] hover:bg-bone hover:text-ink"
            aria-label="JJ: Joel Jacob, back to the opening titles"
          >
            JJ
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="role min-h-11 border-l border-bone/20 px-3 hover:bg-bone hover:text-ink"
          >
            Scenes
          </button>
        </nav>
        <div className="pointer-events-auto flex items-stretch bg-ink text-bone">
          <p className="hidden min-h-11 items-center gap-3 px-3 sm:flex" aria-hidden>
            <span ref={tc} className="script tabular text-[0.8125rem]">
              00:00:00:00
            </span>
            <span className="role text-bone-dim">{scene}</span>
          </p>
          <a
            href={person.cvPath}
            download
            className="role flex min-h-11 items-center gap-2 border-l border-bone/20 px-3 hover:bg-bone hover:text-ink"
          >
            CV <ArrowDown size={14} aria-hidden />
          </a>
        </div>
      </header>
      {open && <SceneIndex onClose={() => setOpen(false)} threeD={threeD} canThreeD={canThreeD} onToggle3D={onToggle3D} />}
    </>
  )
}

function SceneIndex({ onClose, threeD, canThreeD, onToggle3D }: { onClose: () => void; threeD: boolean; canThreeD: boolean; onToggle3D: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null
    lockScroll(true)
    ref.current?.querySelector<HTMLElement>('a,button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !ref.current) return
      const f = ref.current.querySelectorAll<HTMLElement>('a[href], button')
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
      back?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    onClose()
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Scene index" className="field-ink fixed inset-0 z-[70] overflow-y-auto" data-lenis-prevent>
      <div className="shell flex min-h-full flex-col pb-10 pt-4">
        <div className="flex items-center justify-between">
          <p className="role dim">Scene index</p>
          <button type="button" onClick={onClose} className="btn" aria-label="Close the scene index">
            <X size={18} aria-hidden /> Close
          </button>
        </div>
        <ol className="mt-10 flex-1">
          {scenes.map((s, i) => (
            <li key={s.id} className="rule border-t">
              <a
                href={`#${s.id}`}
                onClick={go(s.id)}
                className="group flex items-baseline gap-5 py-3 hover:text-ochre md:py-4"
              >
                <span className="script tabular dim w-10 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <span className="title text-[clamp(2rem,6.5vw,5.5rem)] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-3">
                  {s.name}
                </span>
              </a>
            </li>
          ))}
        </ol>
        {canThreeD && (
          <button type="button" onClick={onToggle3D} className="role mt-8 self-start underline underline-offset-4" aria-pressed={threeD}>
            3D title sequence: {threeD ? 'on' : 'off'}
          </button>
        )}
      </div>
    </div>
  )
}
