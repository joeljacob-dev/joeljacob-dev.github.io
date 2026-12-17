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

Regenerate the social image and touch icon after brand changes: open `scripts/og.html` in a browser and screenshot `#og` (1200×630) to `public/og-image.png` and `#icon` (180×180) to `public/apple-touch-icon.png`.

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
  content/film.ts        ← the film structure: palette, title cards, scenes, which projects play in which scene, credited photos
  content/seo.ts         ← titles, descriptions, JSON-LD
  App.tsx                ← page composition
  main.tsx               ← client entry (hydrates prerendered HTML)
  entry-server.tsx       ← server renderer used by the prerender script
  three/TitleSet.tsx     ← the opening-titles 3D set: flat colour planes with widescreen apertures (lazy chunk)
  components/            ← Hud (timecode, scene index), Film (intertitles, frames, shots, notes), ProjectDialog, Reveal
  scenes/                ← TitleSequence, Synopsis, SearchScene, ImageSound, CodeScene, Departments, Filmography, Credits
  lib/                   ← capabilities (WebGL/motion detection), scroll state + Lenis, router
scripts/
  prerender.mjs          ← static HTML per route, sitemap, robots
  og.html                ← source for og-image.png and apple-touch-icon.png
public/                  ← CV, favicon, social image, media/atmos (licensed Unsplash atmosphere photos)
```

## Updating content

Everything visible lives in `src/content/profile.ts`:

- **New project:** add an object to `projects` (fields are typed). It automatically gets a case-study view and a prerendered URL at `/work/<slug>/`. To show it in a scene, add its slug to `sceneProjects` in `src/content/film.ts`.
- **Screenshots or photos:** put files in `public/media/<slug>/` and add `gallery: [{ src: '/media/<slug>/1.webp', alt: '…' }]` to the project. The Gallery block appears only when images exist. Convert images to WebP or AVIF first, for example `npx sharp-cli -i in.jpg -o out.webp`.
- **GitHub profile:** set `person.github` and it appears in Contact and in the JSON-LD `sameAs`.
- **New CV:** replace `public/Joel-Jacob-CV.pdf` (keep the filename).
- **Metrics:** only add numbers that are on the CV or approved in `facts.md`.

## How the experience works

- **The film:** the page plays like a film. Four flat colour title cards (vermilion, ochre, green, ink) open it; the three.js set dollies the camera through a widescreen window in each card as you scroll, so scroll is the playhead. The header shows a running timecode and the current scene; **Scenes** opens an index of every scene.
- **Performance guards:** the 3D set is a small lazy chunk of unlit flat planes, renders only when you scroll (`frameloop="demand"`), caps DPR at 1.75 and pauses while off screen or while a case study is open.
- **Fallbacks:** without WebGL, or when the visitor switches **3D off** in the scene index (remembered in `localStorage`), each title card is a flat colour field and three.js is never downloaded.
- **Reduced motion:** no smooth scrolling and no 3D; wipes and rises become short fades, so you see the finished frame.
- **Photographs:** the three photos are licensed atmosphere from Unsplash, captioned "Atmosphere, not my work" with the photographer credited where they appear and again in the credits.
- **Contact form:** the site is static, so the form validates input and opens the visitor's email app with the message pre-filled (`mailto:`). Nothing is stored. To receive submissions on a server instead, point the form at a provider such as Formspree or Netlify Forms in `src/scenes/Credits.tsx` (`CallSheet`).

## Quality checks (17 Dec 2026)

Lighthouse 12 against the production build:

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home, desktop | 98 | 100 | 100 | 100 |
| Home, mobile (simulated slow 4G, 4× CPU) | 83 | 100 | 100 | 100 |
| Case study (`/work/harmony-ai/`) | not measured | 100 | not measured | 100 |
