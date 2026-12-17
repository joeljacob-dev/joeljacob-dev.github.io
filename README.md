# Joel Jacob: Portfolio

An immersive, art-directed personal portfolio: a procedural 3D "universe" (React Three Fiber) behind an editorial, fully prerendered site. It presents Joel's work across SEO and growth marketing, AI and automation, software projects and creative production.

Every fact on the site comes from Joel's CV (`public/Joel-Jacob-CV.pdf`) or the project repositories' own documentation.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React 19 + TypeScript, Vite 8 | Fast builds, simple static output |
| Styling | Tailwind CSS 4 + a small design system in `src/styles.css` | Tokens in `@theme`; custom classes for glass, reveal, buttons |
| 3D | three.js 0.187 + @react-three/fiber 9 | Procedural scene, lazy-loaded in its own chunk |
| Motion | `motion` (LazyMotion, `domAnimation` only), Lenis smooth scroll, CSS keyframes | Small motion footprint |
| Icons | lucide-react | Tree-shaken SVG icons |
| Fonts | Instrument Serif, Inter Tight, JetBrains Mono (self-hosted via Fontsource) | No third-party font requests |
| SEO | Build-time prerender of every route + JSON-LD, Open Graph, sitemap, robots | Crawlable without JavaScript |

Drei and GSAP were not installed: the scene needs none of Drei's helpers, and Lenis + CSS + motion cover the animation needs. That keeps the bundle smaller.

## Getting started

Requires Node.js 22 or later (developed on Node 26).

```powershell
npm install
npm run dev
```

Dev server: http://localhost:5173

## Production build

```powershell
$env:SITE_URL = "https://your-domain.com"; npm run build
```

`npm run build` runs, in order:

1. `tsc --noEmit` (type check)
2. `vite build` (client bundle into `dist/`)
3. `vite build --ssr src/entry-server.tsx` (server renderer into `dist-ssr/`)
4. `node scripts/prerender.mjs`, which writes `dist/index.html`, `dist/work/<slug>/index.html` for each case study, `404.html`, `robots.txt` and, **only when `SITE_URL` is set**, `sitemap.xml` plus canonical and `og:url` tags. Without `SITE_URL` those are skipped rather than pointed at a guessed domain.

Preview the production build:

```powershell
npm run preview
```

Regenerate the social image and touch icon after brand changes:

```powershell
npm run images
```

## Deployment

The output in `dist/` is a fully static site. Any static host works.

- **Netlify:** build command `npm run build`, publish directory `dist`, environment variable `SITE_URL`.
- **Vercel:** framework preset "Vite", output `dist`, environment variable `SITE_URL`. Case-study URLs end in `/`, which Vercel serves from `work/<slug>/index.html` by default.
- **Cloudflare Pages:** build `npm run build`, output `dist`, environment variable `SITE_URL`.
- **GitHub Pages (set up):** `.github/workflows/deploy.yml` builds and publishes on every push to `main`. See [UPDATING.md](UPDATING.md) for first-time setup and day-to-day updates.

Before going live:

1. Set `SITE_URL` to the real domain and rebuild, so canonical URLs and the sitemap are generated.
2. Submit `https://your-domain.com/sitemap.xml` in Google Search Console.
3. Note that the CV PDF includes Joel's phone number and becomes publicly downloadable.

## Project structure

```
src/
  content/profile.ts     ← ALL site content (single source of truth; edit here)
  content/seo.ts         ← titles, descriptions, JSON-LD
  App.tsx                ← page composition
  main.tsx               ← client entry (hydrates prerendered HTML)
  entry-server.tsx       ← server renderer used by the prerender script
  three/Universe.tsx     ← the procedural 3D scene (lazy chunk)
  components/            ← SceneLayer (3D + 2D fallback), Nav, ProjectDialog, Motif, GenerativeArt, Counter, Cursor, Reveal
  sections/              ← Hero, About, Expertise, Experience, Work, CreativeLab, Achievements, Contact (+ Footer)
  lib/                   ← capabilities (WebGL/motion detection), scroll state + Lenis, router
scripts/
  prerender.mjs          ← static HTML per route, sitemap, robots
  make-images.mjs        ← og-image.png and apple-touch-icon.png from SVG
public/                  ← CV, favicon, social image
```

## Updating content

Everything visible lives in `src/content/profile.ts`:

- **New project:** add an object to `projects` (fields are typed). It automatically gets a card, a case-study view and a prerendered URL at `/work/<slug>/`. Pick a `motif` for its thumbnail art.
- **Screenshots or photos:** put files in `public/media/<slug>/` and add `gallery: [{ src: '/media/<slug>/1.webp', alt: '…' }]` to the project. The Gallery block appears only when images exist. Convert images to WebP or AVIF first, for example `npx sharp-cli -i in.jpg -o out.webp`.
- **GitHub profile:** set `person.github` and it appears in Contact and in the JSON-LD `sameAs`.
- **New CV:** replace `public/Joel-Jacob-CV.pdf` (keep the filename).
- **Metrics:** only add numbers that are on the CV or approved in `facts.md`.

## How the experience works

- **The universe:** a central core (identity) orbited by four dimensions: Growth (rising helix), Intelligence (neural network with signals), Creative (waveform ring, film perforations, aperture) and Engineering (architectural grid). Each page section has a camera "station"; scrolling interpolates between them (`STATIONS` in `Universe.tsx`).
- **Performance guards:** the 3D chunk loads only after the page is idle on capable desktops, and only after the first scroll or tap on phones and ≤4-core devices. DPR is capped (1.5 high tier, 1 low tier), particle counts drop on the low tier, the scene pauses while a case study is open, and readability dimming sits between the scene and the text.
- **Fallbacks:** without WebGL, if the context fails or is lost, or when the visitor switches **3D off** (header toggle, remembered in `localStorage`), a static SVG universe is shown and three.js is never downloaded.
- **Reduced motion:** no smooth scrolling, no cursor, no reveal or counter animation; the 3D scene renders only on scroll, with no drift.
- **Contact form:** the site is static, so the form validates input and opens the visitor's email app with the message pre-filled (`mailto:`). Nothing is stored. To receive submissions on a server instead, point the form at a provider such as Formspree or Netlify Forms in `src/sections/Contact.tsx` (`submit`).

## Quality checks (17 Dec 2026)

Lighthouse 12 against the production build:

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home, desktop | 98 | 100 | 100 | 100 |
| Home, mobile (simulated slow 4G, 4× CPU) | 83 | 100 | 100 | 100 |
| Case study (`/work/harmony-ai/`) | not measured | 100 | not measured | 100 |
