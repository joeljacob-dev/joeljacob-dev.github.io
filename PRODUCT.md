# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Three audiences weighted equally (confirmed 17 Dec 2026): UK hiring managers for SEO, growth and marketing roles; agencies and studios hiring for creative-technology, AI or content roles; and brands considering Joel for freelance SEO, content, photo/video or music work. All arrive from a CV, LinkedIn or a direct link, usually spend a minute or two, and decide whether to read further or get in touch.

## Product Purpose
Joel Jacob's personal portfolio: one place that shows an SEO and organic-growth specialist who also builds AI software and makes photography, film and music. Success is a visitor understanding that combination quickly, believing it through specific evidence, and either downloading the CV or making contact.

## Positioning
A marketer with measured agency results (+40% organic traffic across seven sites, +55% rich results at Ethinos) who also builds and documents his own AI and software projects (HARMONY AI, ApplyPilot, PatchForge) and works behind a camera and in music production. Few SEO candidates can show shipped-in-progress software with test counts; few creative technologists can show agency SEO results.

## Operating Context
Viewed on desktop and phones, often straight after a CV or LinkedIn profile. Hosted on GitHub Pages at https://joeljacob-dev.github.io and updated by editing `src/content/profile.ts` on github.com. Every route is prerendered static HTML.

## Capabilities and Constraints
- Content lives in `src/content/profile.ts`; case studies at `/work/<slug>/` must keep working and stay prerendered.
- Stack: React 19, Vite, TypeScript, Tailwind 4, three.js / React Three Fiber, motion, Lenis. GitHub Pages deploy via Actions on push to `main`.
- A 3D scene stays (confirmed) but must be reworked: no floating glowing sphere.
- Must stay fast on mid-range phones, keyboard accessible, reduced-motion aware, with no horizontal overflow.

## Brand Commitments
- Name: Joel Jacob. Location shown: Liverpool, UK. Contact: joeljulie123@gmail.com, LinkedIn linkedin.com/in/joel-jacob-55072b171. No GitHub profile URL published for Joel's projects (the hosting account is joeljacob-dev; its repos are not his project code).
- Voice: plain, specific, first person; no hype or generic marketing phrases.

## Evidence on Hand
- CV: `public/Joel-Jacob-CV.pdf` (Dec 2026). All metrics on the site come from it.
- Projects with real status and evidence: HARMONY AI (758 tests, 5/8 phases, 46 commits), ApplyPilot (440 tests, submission locked off), PatchForge (116 tests), Career-ops (open-source tool by santifer that Joel configures, not his code), Maggie's MSc live brief, Akshaya proposal (39 slides, proposal only), Soulscape, VYRA (early, nothing published).
- Absent: Joel's own photographs, video, music, project screenshots, testimonials. Confirmed 17 Dec 2026: licensed free photography may be used only as labelled atmosphere, never presented as Joel's work.

## Product Principles
1. Every claim is traceable to the CV or a project's own documentation; in-development work says so.
2. Breadth is the point, but each discipline needs a concrete proof, not a label.
3. The visitor should reach the CV and contact details from anywhere within one action.
4. Nothing on the page pretends: no invented clients, stats, testimonials, or borrowed creative work.

## Accessibility & Inclusion
WCAG 2.1 AA target: keyboard navigation, visible focus, reduced-motion path, readable contrast over imagery and 3D.
