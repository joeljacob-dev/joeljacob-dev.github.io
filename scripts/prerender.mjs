/**
 * Prerenders every route to static HTML after `vite build`:
 *   dist/index.html               (home)
 *   dist/work/<slug>/index.html   (one per case study)
 * and writes robots.txt and, when SITE_URL is set, sitemap.xml.
 *
 * Usage: SITE_URL=https://your-domain.com npm run build
 * Without SITE_URL, canonical URLs and the sitemap are skipped rather than guessed.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const siteUrl = (process.env.SITE_URL || '').replace(/\/+$/, '') || undefined

const { render, routes } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)

const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->') || !template.includes('<!--app-head-->')) {
  throw new Error('dist/index.html is missing the <!--app-html--> or <!--app-head--> placeholder')
}

for (const route of routes) {
  const { html, head } = render(route, siteUrl)
  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
  const file = route === '/' ? resolve(dist, 'index.html') : resolve(dist, `.${route}index.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page)
  console.log(`prerendered ${route}`)
}

// 404 page: the home page, so unknown paths still land somewhere useful.
writeFileSync(resolve(dist, '404.html'), readFileSync(resolve(dist, 'index.html'), 'utf8'))

const robots = ['User-agent: *', 'Allow: /', ...(siteUrl ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : [])].join('\n') + '\n'
writeFileSync(resolve(dist, 'robots.txt'), robots)

if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes
    .map((r) => `  <url><loc>${siteUrl}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`)
    .join('\n')
  writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  console.log(`sitemap.xml written for ${siteUrl}`)
} else {
  console.warn('SITE_URL not set: skipped sitemap.xml and canonical URLs. Set it once the domain is known (see README).')
}

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
