/**
 * Generates the social-sharing image (public/og-image.png, 1200×630) and the
 * Apple touch icon (public/apple-touch-icon.png) from SVG, using sharp.
 * Run with: npm run images   (outputs are committed, so this only needs re-running after brand changes)
 */
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = (f) => resolve(root, 'public', f)

// Deterministic star field.
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const stars = Array.from({ length: 220 }, () => {
  const x = rnd() * 1200
  const y = rnd() * 630
  const r = 0.4 + rnd() * 1.4
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#cfd5df" opacity="${(0.15 + rnd() * 0.5).toFixed(2)}"/>`
}).join('')

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="78%" cy="45%" r="45%">
      <stop offset="0" stop-color="#5b8cff" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#07080a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="core" cx="50%" cy="50%" r="50%">
      <stop offset="0.55" stop-color="#0d0f13"/>
      <stop offset="0.9" stop-color="#5b8cff" stop-opacity="0.6"/>
      <stop offset="1" stop-color="#cfd5df" stop-opacity="0.1"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#07080a"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  ${stars}
  <g transform="translate(930 290)" fill="none">
    <ellipse rx="250" ry="62" stroke="#cfd5df" stroke-opacity="0.18" stroke-dasharray="4 7"/>
    <circle r="150" stroke="#9a86ff" stroke-opacity="0.35"/>
    <circle r="96" fill="url(#core)"/>
    <circle cx="245" cy="14" r="9" fill="#5b8cff"/>
    <circle cx="-238" cy="-18" r="7" fill="#9a86ff"/>
    <circle cx="90" cy="58" r="6" fill="#ffb38a"/>
    <circle cx="-110" cy="-55" r="5" fill="#cfd5df"/>
  </g>
  <text x="80" y="120" font-family="Consolas, 'Courier New', monospace" font-size="20" letter-spacing="5" fill="#8f96a3">JOEL JACOB · LIVERPOOL, UK</text>
  <g font-family="Georgia, 'Times New Roman', serif" font-size="74" fill="#eceef2">
    <text x="76" y="250">Strategist <tspan font-style="italic" fill="#b9bec8">by thinking.</tspan></text>
    <text x="76" y="340">Creator <tspan font-style="italic" fill="#b9bec8">by instinct.</tspan></text>
    <text x="76" y="430">Builder <tspan font-style="italic" fill="#5b8cff">by execution.</tspan></text>
  </g>
  <text x="80" y="540" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#b9bec8">SEO &amp; Organic Growth · AI &amp; Automation · Software · Creative Production</text>
</svg>`

const icon = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#07080a"/>
  <circle cx="32" cy="32" r="21" fill="none" stroke="#5b8cff" stroke-width="1.6" stroke-dasharray="3 4"/>
  <text x="32" y="41" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="27" fill="#eceef2">jj</text>
</svg>`

await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(out('og-image.png'))
await sharp(Buffer.from(icon)).png({ compressionLevel: 9 }).toFile(out('apple-touch-icon.png'))
console.log('Wrote public/og-image.png and public/apple-touch-icon.png')
