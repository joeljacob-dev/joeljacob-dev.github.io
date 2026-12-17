import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { person } from '../content/profile'
import { scrollListeners, scrollToId, scrollState, SECTION_IDS } from '../lib/scroll'

export const NAV_ITEMS: { id: (typeof SECTION_IDS)[number]; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'creative', label: 'Creative Lab' },
  { id: 'results', label: 'Results' },
  { id: 'contact', label: 'Contact' },
]

type Props = { threeD: boolean; canThreeD: boolean; onToggle3D: () => void }

export default function Nav({ threeD, canThreeD, onToggle3D }: Props) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => {
      setActive(scrollState.section)
      setScrolled(window.scrollY > 40)
    }
    update()
    scrollListeners.add(update)
    return () => {
      scrollListeners.delete(update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded bg-paper px-4 py-2 text-void focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled ? 'border-b border-white/5 bg-void/88' : 'border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10" aria-label="Primary">
          <a href="#top" onClick={go('top')} className="group flex items-center gap-3" aria-label="Joel Jacob, back to top">
            <Monogram />
            <span className="hidden text-sm tracking-wide text-mist transition-colors group-hover:text-paper sm:inline">Joel Jacob</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = SECTION_IDS[active] === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.84rem] transition-colors ${isActive ? 'text-paper' : 'text-ash hover:text-paper'}`}
                  >
                    {item.label}
                    <span className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-volt transition-transform duration-500 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            {canThreeD && (
              <button
                type="button"
                onClick={onToggle3D}
                aria-pressed={threeD}
                className="hidden rounded-full border border-white/10 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ash transition-colors hover:border-volt hover:text-paper md:inline-flex"
                title={threeD ? 'Switch to the lightweight 2D view' : 'Switch the 3D universe back on'}
              >
                3D {threeD ? 'on' : 'off'}
              </button>
            )}
            <a href={person.cvPath} download className="btn btn-ghost !px-4 !py-2 text-[0.84rem]">
              <Download size={15} aria-hidden /> <span>CV</span>
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-paper lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-void/95 backdrop-blur-lg transition-opacity duration-500 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex h-full flex-col justify-center gap-2 px-8">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.id} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }} className={`transition-all duration-700 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <a href={`#${item.id}`} onClick={go(item.id)} className="display flex items-baseline gap-4 py-1 text-5xl text-paper">
                <span className="font-mono text-xs text-volt">0{i + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
          {canThreeD && (
            <li className="mt-8">
              <button type="button" onClick={onToggle3D} aria-pressed={threeD} className="eyebrow rounded-full border border-white/10 px-4 py-2">
                3D universe: {threeD ? 'on' : 'off'}
              </button>
            </li>
          )}
        </ul>
      </div>
    </>
  )
}

export function Monogram({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="19" fill="none" stroke="rgba(207,213,223,.25)" />
      <circle cx="20" cy="20" r="13" fill="none" stroke="#5b8cff" strokeWidth="0.8" strokeDasharray="2 3" />
      <text x="20" y="25.5" textAnchor="middle" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="17" fill="#eceef2">
        jj
      </text>
    </svg>
  )
}
