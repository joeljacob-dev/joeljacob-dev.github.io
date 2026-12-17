/**
 * How the portfolio is staged as a film: the opening title cards, the scenes and the
 * atmosphere photographs. Every fact shown here comes from profile.ts (the CV); this file
 * only decides order and framing.
 *
 * Atmosphere photographs are licensed under the Unsplash License and are NOT Joel's work.
 * Each is credited on the page where it appears. Files: public/media/atmos/<id>-<width>.{avif,webp}
 */

export const palette = {
  vermilion: '#e2401c',
  ochre: '#e9b21d',
  green: '#1d4a3c',
  ink: '#111010',
  bone: '#f1ece2',
} as const

export type Field = keyof typeof palette

/** The opening title sequence: one card per discipline, read in order as the camera travels. */
export const titleCards: { field: Field; title: string; line: string }[] = [
  { field: 'vermilion', title: 'Joel Jacob', line: 'SEO & organic growth specialist. Liverpool, UK.' },
  { field: 'ochre', title: 'Search', line: 'Technical SEO, content and growth for agency clients: +40% organic traffic across seven sites.' },
  { field: 'green', title: 'Image & Sound', line: 'Freelance photography and video since 2018. Music production through software I build.' },
  { field: 'ink', title: 'Code', line: 'AI and software projects with real test suites, built and documented in the open about their status.' },
]

export type Photo = { id: string; alt: string; by: string; href: string }

export const photos = {
  catalog: {
    id: 'catalog',
    alt: 'Brass-handled drawers of a wooden library card catalogue',
    by: 'Erol Ahmed',
    href: 'https://unsplash.com/photos/close-up-photography-of-brown-wooden-card-catalog-Y3KEBQlB1Zk',
  },
  soundstage: {
    id: 'soundstage',
    alt: 'A film crew at work on a lit soundstage',
    by: 'Brands&People',
    href: 'https://unsplash.com/photos/br2HgQuvq6I',
  },
  reels: {
    id: 'reels',
    alt: 'A reel-to-reel tape recorder with orange hubs in a dark room',
    by: 'Ingo Schulz',
    href: 'https://unsplash.com/photos/mwWZTLr9Tcg',
  },
} satisfies Record<string, Photo>

/** Scenes in running order. `id` is the anchor; `field` is the colour that owns the scene. */
export const scenes = [
  { id: 'top', name: 'Opening titles' },
  { id: 'synopsis', name: 'Synopsis' },
  { id: 'search', name: 'Search' },
  { id: 'image-sound', name: 'Image & Sound' },
  { id: 'code', name: 'Code' },
  { id: 'departments', name: 'Departments' },
  { id: 'filmography', name: 'Filmography' },
  { id: 'credits', name: 'Credits' },
] as const

/** Which projects play in which scene. */
export const sceneProjects = {
  search: ['maggies', 'akshaya'],
  'image-sound': ['harmony-ai', 'vyra'],
  code: ['applypilot', 'patchforge', 'soulscape', 'career-ops'],
} as const
