import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { palette, photos, sceneProjects, type Field, type Photo } from '../content/film'
import { projects, type Project } from '../content/profile'
import { openWithMorph, projectPath } from '../lib/router'
import { InView, TitleLines, useInView } from './Reveal'

/** The scene a project plays in decides its colour everywhere, including its case study. */
export function projectField(slug: string): Field {
  if ((sceneProjects.search as readonly string[]).includes(slug)) return 'ochre'
  if ((sceneProjects['image-sound'] as readonly string[]).includes(slug)) return 'green'
  return 'ink'
}

/** The colour that wipes in behind a shot on hover: the scene that follows. */
const NEXT: Record<Field, { bg: string; fg: string }> = {
  ochre: { bg: palette.ink, fg: palette.ochre },
  green: { bg: palette.ochre, fg: palette.ink },
  ink: { bg: palette.vermilion, fg: '#1d0802' },
  vermilion: { bg: palette.ink, fg: palette.bone },
  bone: { bg: palette.ink, fg: palette.bone },
}

/**
 * A full-screen intertitle that opens each scene: the scene's colour, its name at title-card
 * scale and one line of what it covers. It enters as a hard cut.
 */
export function Intertitle({ id, field, title, line, scene }: { id: string; field: Field; title: string; line: string; scene: number }) {
  return (
    <InView as="header" className={`field-${field}`}>
      <div className="cut shell flex min-h-[88svh] flex-col justify-end pb-12 pt-24">
      <TitleLines as="h2" id={`${id}-title`} lines={[title]} className="title-xl text-[clamp(3.4rem,14vw,15rem)]" />
      <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
        <p className="lede max-w-[36ch] font-medium">{line}</p>
        <p className="script tabular dim" aria-hidden>
          Scene {String(scene).padStart(2, '0')} / Take 1
        </p>
      </div>
      </div>
    </InView>
  )
}

/** A licensed atmosphere photograph in a widescreen frame, always credited and labelled. */
export function Frame({ photo, className = '' }: { photo: Photo; className?: string }) {
  const ref = useInView<HTMLDivElement>()
  const set = (ext: string) => [960, 1600, 2400].map((w) => `/media/atmos/${photo.id}-${w}.${ext} ${w}w`).join(', ')
  return (
    <figure className={className}>
      <div ref={ref} className="frame gate">
        <picture>
          <source type="image/avif" srcSet={set('avif')} sizes="100vw" />
          <img
            src={`/media/atmos/${photo.id}-1600.webp`}
            srcSet={set('webp')}
            sizes="100vw"
            alt={photo.alt}
            width={1600}
            height={669}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <figcaption className="script dim mt-3">
        Atmosphere, not my work. Photo:{' '}
        <a href={photo.href} className="underline" target="_blank" rel="noopener noreferrer">
          {photo.by} / Unsplash
        </a>
      </figcaption>
    </figure>
  )
}

/** Script supervisor's notes: label, then the note, each drawn out on a leader line. */
export function Notes({ items, className = '' }: { items: { k: string; v: ReactNode }[]; className?: string }) {
  return (
    <InView as="dl" className={`notes script space-y-2 ${className}`}>
      {items.map((it, i) => (
        <div key={it.k} className="note" style={{ ['--d' as string]: `${120 + i * 90}ms` }}>
          <dt className="inline font-bold">{it.k}: </dt>
          <dd className="inline">{it.v}</dd>
        </div>
      ))}
    </InView>
  )
}

/**
 * One project as a shot in its scene: slate, name, logline and the script notes that carry
 * its status and evidence. The whole row opens the case study.
 */
export function Shot({ slug, scene, shot, onOpen }: { slug: string; scene: number; shot: number; onOpen: (slug: string) => void }) {
  const p = projects.find((x) => x.slug === slug) as Project
  const field = projectField(slug)
  const next = NEXT[field]
  return (
    <article
      className="shot rule border-t"
      style={{ ['--wipe' as string]: next.bg, ['--wipe-fg' as string]: next.fg }}
    >
      <span className="shot-wipe" aria-hidden />
      <div className="shot-ink grid gap-6 py-8 md:grid-cols-[8.5rem_minmax(0,1.25fr)_minmax(0,1fr)] md:gap-10 md:py-12">
        <p className="script tabular dim">
          Sc {scene} / Sh {String(shot).padStart(2, '0')}
          <br />
          {p.year}
        </p>
        <div>
          <h3 className="title text-[clamp(2.2rem,5.2vw,5rem)]">
            <a
              href={projectPath(p.slug)}
              className="after:absolute after:inset-0 focus-visible:outline-none"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                const row = (e.currentTarget as HTMLElement).closest('.shot') as HTMLElement | null
                openWithMorph(row?.querySelector('h3') ?? null, () => onOpen(p.slug))
              }}
            >
              {p.name}
            </a>
          </h3>
          <p className="mt-4 max-w-[44ch] text-lg leading-snug">{p.oneLiner}</p>
          <p className="role mt-6 inline-flex items-center gap-2">
            Open the case study <ArrowRight size={15} className="shot-arrow" aria-hidden />
          </p>
        </div>
        <Notes
          items={[
            { k: 'Status', v: p.status },
            { k: 'Made with', v: p.stack.slice(0, 4).join(', ') },
            ...p.facts.slice(0, 2).map((f) => ({ k: f.value, v: f.label })),
          ]}
        />
      </div>
    </article>
  )
}

export function photoFor(key: keyof typeof photos) {
  return photos[key]
}
