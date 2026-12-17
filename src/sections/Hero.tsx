import { ArrowUpRight, Download } from 'lucide-react'
import { person, positioning } from '../content/profile'
import { scrollToId } from '../lib/scroll'

const DIMENSIONS = [
  { name: 'Growth', color: '#5b8cff' },
  { name: 'Intelligence', color: '#9a86ff' },
  { name: 'Creative', color: '#ffb38a' },
  { name: 'Engineering', color: '#cfd5df' },
]

export default function Hero() {
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToId(id)
  }
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-10 pt-24 md:px-10 md:pb-12">
      <div className="mx-auto w-full max-w-[1400px]">
        <h1>
          <span className="eyebrow fade-in mb-8 flex flex-wrap items-center gap-x-4 gap-y-2" style={{ ['--d' as string]: '100ms' }}>
            <span className="text-paper">{person.name}</span>
            <span className="h-px w-8 bg-line" aria-hidden />
            <span>{person.title}</span>
            <span className="hidden h-px w-8 bg-line sm:block" aria-hidden />
            <span className="hidden sm:inline">{person.location}</span>
          </span>
          <span className="display block text-[13vw] text-paper sm:text-[9vw] lg:text-[6.6rem] xl:text-[7.4rem] 2xl:text-[8.4rem]">
            {positioning.headline.map((line, i) => {
              const [first, ...rest] = line.split(' ')
              return (
                <span key={line} className="mask-line">
                  <span style={{ ['--d' as string]: `${200 + i * 140}ms` }}>
                    {first} <em className={i === 2 ? 'text-volt' : 'text-mist'}>{rest.join(' ')}</em>
                  </span>
                </span>
              )
            })}
          </span>
        </h1>

        <div className="mt-9 grid gap-10 md:mt-10 lg:grid-cols-[minmax(0,560px)_1fr] lg:items-end">
          <div className="fade-in" style={{ ['--d' as string]: '250ms' }}>
            <p className="text-lg leading-relaxed text-mist md:text-xl">{positioning.intro}</p>
            <p className="mt-5 font-mono text-[0.74rem] leading-relaxed tracking-wide text-ash">
              <span className="text-paper">+40%</span> organic traffic across seven client sites
              <span className="mx-2 text-line">/</span>MSc Digital Marketing, LJMU
              <span className="mx-2 text-line">/</span>AI &amp; software projects in active development
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" onClick={go('work')} className="btn btn-primary">
                View my work <ArrowUpRight size={16} aria-hidden />
              </a>
              <a href={person.cvPath} download className="btn btn-ghost">
                <Download size={16} aria-hidden /> Download CV
              </a>
              <a href="#contact" onClick={go('contact')} className="btn btn-ghost">
                Get in touch
              </a>
            </div>
          </div>

          <div className="fade-in flex items-end justify-between gap-6 lg:justify-end" style={{ ['--d' as string]: '600ms' }}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="The four dimensions of my work">
              {DIMENSIONS.map((d) => (
                <li key={d.name} className="eyebrow flex items-center gap-2 !text-[0.66rem]">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: d.color }} aria-hidden />
                  {d.name}
                </li>
              ))}
            </ul>
            <a href="#about" onClick={go('about')} className="hidden shrink-0 items-center gap-2 text-ash transition-colors hover:text-paper md:flex" aria-label="Scroll to About">
              <span className="eyebrow !text-[0.66rem]">Scroll</span>
              <span className="scroll-cue" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
