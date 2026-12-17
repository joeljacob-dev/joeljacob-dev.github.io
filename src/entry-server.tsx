import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { projects } from './content/profile'
import { home, personJsonLd, projectJsonLd, projectMeta } from './content/seo'

export { routes } from './content/seo'

const esc =(s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')

/** Renders one route to HTML plus its <head> tags. Used by scripts/prerender.mjs at build time. */
export function render(path: string, siteUrl?: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  )

  const slug = path.match(/^\/work\/([a-z0-9-]+)\/$/)?.[1]
  const project = projects.find((p) => p.slug === slug)
  const meta = project ? projectMeta(project) : home
  const url = siteUrl ? siteUrl + path : undefined
  const image = siteUrl ? `${siteUrl}/og-image.png` : '/og-image.png'

  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    url ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="${project ? 'article' : 'profile'}" />`,
    `<meta property="og:site_name" content="Joel Jacob" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    url ? `<meta property="og:url" content="${url}" />` : '',
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Joel Jacob title card: SEO and organic growth, AI builds, image and sound" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${json(project ? projectJsonLd(project, siteUrl) : personJsonLd(siteUrl))}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')

  return { html, head }
}
