import { person, projects, type Project } from './profile'

/**
 * SEO metadata for every prerendered route.
 * SITE_URL is supplied at build time (env SITE_URL). Without it, canonical/og:url tags and the
 * sitemap are omitted rather than pointing at a guessed domain.
 */
export const SITE_NAME = 'Joel Jacob'

export const home = {
  title: 'Joel Jacob · SEO & Growth Strategist, AI Builder, Creative Technologist',
  description:
    'Joel Jacob is a Liverpool-based SEO and organic growth specialist (MSc Digital Marketing, LJMU) who also builds AI automation and software projects and works in photography, video and music.',
}

export function projectMeta(p: Project) {
  return {
    title: `${p.name}: ${p.oneLiner.replace(/\.$/, '')} · Joel Jacob`,
    description: `${p.overview} Status: ${p.status}.`.slice(0, 300),
  }
}

export function personJsonLd(siteUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.title,
    description: home.description,
    email: `mailto:${person.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Liverpool', addressCountry: 'GB' },
    sameAs: [person.linkedin, ...(person.github ? [person.github] : [])],
    ...(siteUrl ? { url: siteUrl + '/' } : {}),
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Liverpool John Moores University' },
      { '@type': 'CollegeOrUniversity', name: 'Wilson College, Mumbai' },
    ],
    knowsAbout: [
      'Search engine optimisation',
      'Technical SEO',
      'Growth marketing',
      'Digital marketing strategy',
      'AI automation',
      'Python',
      'React',
      'Photography',
      'Videography',
      'Music production',
    ],
  }
}

export function projectJsonLd(p: Project, siteUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.name,
    abstract: p.oneLiner,
    description: p.overview,
    creativeWorkStatus: p.status,
    keywords: p.stack.join(', '),
    author: { '@type': 'Person', name: person.name },
    ...(siteUrl ? { url: `${siteUrl}/work/${p.slug}/` } : {}),
  }
}

export const routes = ['/', ...projects.map((p) => `/work/${p.slug}/`)]
