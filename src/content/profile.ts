/**
 * Structured content database for the portfolio.
 *
 * SOURCE OF TRUTH
 *  - CV: "Joel Jacob Updated CV.pdf" (15 Dec 2026), copied to public/Joel-Jacob-CV.pdf
 *  - E:\LinkedIn\claude-code-linkedin\facts.md (approved metrics, 15 Dec 2026)
 *  - Project repositories and their own documentation (see `evidence` on each project)
 *
 * RULES FOR EDITING
 *  - Never add a metric that is not in the CV or facts.md.
 *  - Keep project `status` honest: nothing here is commercially released.
 */

export const person = {
  name: 'Joel Jacob',
  title: 'SEO & Organic Growth Specialist',
  subtitle: 'Digital Marketing · Marketing Technology · AI & Software Projects',
  location: 'Liverpool, UK',
  email: 'joeljulie123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joel-jacob-55072b171',
  linkedinLabel: 'linkedin.com/in/joel-jacob-55072b171',
  cvPath: '/Joel-Jacob-CV.pdf',
  // No public GitHub profile URL was found in any repository remote or file.
  // Add it here once confirmed and the Contact section will show it.
  github: null as string | null,
}

export const positioning = {
  headline: ['Strategist by thinking.', 'Creator by instinct.', 'Builder by execution.'],
  tagline: 'Building at the intersection of creativity, technology and growth.',
  intro:
    'I grow organic visibility for brands, and I build the AI and software tools I wish existed. SEO and growth marketing by profession; Python, React and AI orchestration by practice; photography, film and music by instinct.',
}

export const about = {
  lead: 'Most people meet me through search results I helped move.',
  paragraphs: [
    'At Ethinos Digital Marketing I spent almost two years on the inside of client growth: crawling sites in Screaming Frog, fixing redirect chains, re-mapping content to search intent and rewriting titles from Search Console data. Across seven client websites, organic traffic grew 40%. Before that, as a social and content executive, the work was about rhythm and audience: calendars, moderation workflows and competitor gaps.',
    "My degree in Mass Media & Communication from Wilson College, Mumbai, and an MSc in Digital Marketing at Liverpool John Moores University gave that instinct a framework. The MSc included a live paid-media campaign for Maggie's Cancer Charity, planned with SOSTAC and measured against a KPI framework.",
    'Alongside marketing, I build. HARMONY AI is a local-first music-production system with an AI production director. ApplyPilot is a recruitment pipeline that refuses to submit anything without hash-bound human approval. PatchForge is a signed, transactional patch manager for Windows. None of them are products for sale. They are how I learn how software, AI agents and safety rules actually behave.',
    'Since 2018 I have also run freelance work: three to five client accounts at a time across marketing, photography and videography. Strategy tells me where to point the camera; the camera reminds me that growth is a story people choose to follow.',
  ],
  pillars: [
    { k: 'Grow', v: 'SEO, organic growth, paid and social campaigns measured against real KPIs.' },
    { k: 'Build', v: 'Python, FastAPI, React and .NET projects with tests, audits and approval gates.' },
    { k: 'Orchestrate', v: 'AI workflows and agents that plan, act and ask permission before anything irreversible.' },
    { k: 'Create', v: 'Photography, videography, music production and visual storytelling.' },
  ],
}

/** Evidence level shown beside every skill. */
export type Level = 'professional' | 'project' | 'developing'

export const levelLabel: Record<Level, string> = {
  professional: 'Used professionally',
  project: 'Used in my own projects',
  developing: 'Currently developing',
}

export type Domain = {
  id: 'growth' | 'ai' | 'software' | 'creative'
  name: string
  blurb: string
  skills: { name: string; level: Level }[]
}

export const domains: Domain[] = [
  {
    id: 'growth',
    name: 'Digital Marketing & Growth',
    blurb: 'Agency SEO, social and paid media, measured in traffic, reach and engagement.',
    skills: [
      { name: 'Technical SEO audits', level: 'professional' },
      { name: 'On-page SEO & title/meta rewrites', level: 'professional' },
      { name: 'Keyword gap analysis & search-intent mapping', level: 'professional' },
      { name: 'Schema markup / structured data', level: 'professional' },
      { name: 'Internal linking & backlink analysis', level: 'professional' },
      { name: 'Core Web Vitals reporting', level: 'professional' },
      { name: 'Content strategy & content calendars', level: 'professional' },
      { name: 'Social media strategy', level: 'professional' },
      { name: 'Google Search Console · GA4', level: 'professional' },
      { name: 'Screaming Frog · Ahrefs · SEMrush · Similarweb', level: 'professional' },
      { name: 'Google Ads (PPC) · Meta Ads Manager', level: 'professional' },
      { name: 'SOSTAC & AIDA planning', level: 'professional' },
      { name: 'Local SEO & Google Business Profile', level: 'project' },
      { name: 'Google Tag Manager · Looker Studio', level: 'project' },
      { name: 'CRO', level: 'developing' },
      { name: 'AI search / GEO', level: 'developing' },
    ],
  },
  {
    id: 'ai',
    name: 'AI & Automation',
    blurb: 'Agentic workflows with typed plans, approval gates and cost-aware model routing.',
    skills: [
      { name: 'AI workflow orchestration', level: 'project' },
      { name: 'Agentic workflows with human approval', level: 'project' },
      { name: 'LLM integrations (Ollama, OpenAI-compatible, Gemini, Anthropic)', level: 'project' },
      { name: 'Model routing, budgets & usage ledgers', level: 'project' },
      { name: 'Factuality & validation gates for AI output', level: 'project' },
      { name: 'Prompt engineering', level: 'project' },
      { name: 'AI-assisted development', level: 'project' },
      { name: 'n8n process automation', level: 'developing' },
    ],
  },
  {
    id: 'software',
    name: 'Software & Technical',
    blurb: 'Personal projects with real test suites, migrations and security reviews.',
    skills: [
      { name: 'Python', level: 'project' },
      { name: 'FastAPI · SQLAlchemy · Alembic', level: 'project' },
      { name: 'React · TypeScript · Vite', level: 'project' },
      { name: 'Tailwind CSS · Astro · Supabase', level: 'project' },
      { name: 'HTML / CSS · WordPress', level: 'professional' },
      { name: 'Testing & QA (pytest, xUnit)', level: 'project' },
      { name: 'Git & conventional commits', level: 'project' },
      { name: 'API integrations', level: 'project' },
      { name: 'Software architecture & threat modelling', level: 'developing' },
      { name: 'C# / .NET · WPF', level: 'developing' },
    ],
  },
  {
    id: 'creative',
    name: 'Creative Production',
    blurb: 'Freelance photography and videography since 2018; music and sound through my own tools.',
    skills: [
      { name: 'Photography', level: 'professional' },
      { name: 'Videography & cinematography', level: 'professional' },
      { name: 'Visual storytelling', level: 'professional' },
      { name: 'Canva · Adobe Suite', level: 'professional' },
      { name: 'Video editing', level: 'project' },
      { name: 'Music production', level: 'project' },
      { name: 'Audio mixing & mastering concepts', level: 'project' },
      { name: 'Sound design', level: 'developing' },
    ],
  },
]

export type Role = {
  org: string
  role: string
  dates: string
  kind: 'agency' | 'in-house' | 'freelance' | 'education' | 'additional'
  points: string[]
  metrics?: { value: string; label: string }[]
  tools?: string[]
}

export const experience: Role[] = [
  {
    org: 'Ethinos Digital Marketing',
    role: 'SEO & Growth Analyst',
    dates: 'Jan 2023 – Jul 2024',
    kind: 'agency',
    points: [
      'Ran technical audits in Screaming Frog, fixed crawl errors and redirect chains, and restructured internal linking across seven client websites.',
      'Mapped content to commercial and informational intent with Ahrefs keyword-gap analysis and refreshed underperforming pages, lifting average keyword rankings to top-10 positions.',
      'Rewrote title tags and meta descriptions from Search Console CTR data.',
      'Implemented Article, FAQ and BreadcrumbList schema across multiple pages.',
      'Identified high-authority link opportunities and coordinated outreach.',
      'Delivered monthly SEO reports on Core Web Vitals, rankings and traffic.',
    ],
    metrics: [
      { value: '+40%', label: 'organic traffic across seven client websites' },
      { value: '+55%', label: 'rich-result appearances after schema work' },
    ],
    tools: ['Screaming Frog', 'Ahrefs', 'Google Search Console', 'GA4', 'Schema.org'],
  },
  {
    org: 'Ethinos Digital Marketing',
    role: 'Social Media & Content Executive',
    dates: 'Sep 2022 – Jan 2023',
    kind: 'agency',
    points: [
      'Built content calendars around audience behaviour and platform signals.',
      'Designed a structured community-moderation workflow.',
      'Used SEMrush competitor analysis to find content gaps that shaped a revised quarterly strategy.',
    ],
    metrics: [
      { value: '+25%', label: 'average engagement across brand accounts' },
      { value: '−30%', label: 'community response time' },
      { value: '+45%', label: 'organic reach' },
    ],
    tools: ['SEMrush', 'Content calendars', 'Community management'],
  },
  {
    org: 'Famous Fashion Pvt. Ltd.',
    role: 'Digital Marketing Executive',
    dates: 'Oct 2020 – Jan 2021',
    kind: 'in-house',
    points: [
      'Overhauled the content calendar, A/B tested post formats and timed posts to peak audience activity.',
      'Ran seasonal campaigns across digital and print, delivering all creative assets on schedule.',
    ],
    metrics: [{ value: '+75%', label: 'social engagement in under three months' }],
    tools: ['A/B testing', 'Social media', 'Print & digital campaigns'],
  },
  {
    org: 'Self-employed',
    role: 'Freelance Digital Marketing, SEO & Creative Projects',
    dates: '2018 – Present',
    kind: 'freelance',
    points: ['Manage three to five client accounts end to end.', 'Deliver freelance photography and videography projects.'],
    metrics: [{ value: '+50%', label: 'average engagement across managed channels' }],
    tools: ['SEO', 'Social media', 'Photography', 'Videography'],
  },
  {
    org: 'Liverpool John Moores University',
    role: 'MSc Digital Marketing',
    dates: 'Sep 2024 – Sep 2025',
    kind: 'education',
    points: [
      'Modules: SEO Strategy, Digital Analytics, Content Marketing, Consumer Behaviour Online.',
      "Live brief: Maggie's Cancer Charity digital marketing campaign. Dissertation submitted September 2025.",
    ],
  },
  {
    org: 'Wilson College, Mumbai',
    role: 'BAMMC: Bachelor of Mass Media & Communication',
    dates: '2019 – 2022',
    kind: 'education',
    points: ['CGPA 9.54 / 10.'],
  },
  {
    org: 'Mitie Security Services · Asda Huyton',
    role: 'Security Officer',
    dates: 'Dec 2025 – Present',
    kind: 'additional',
    points: [
      'Patrol a high-footfall retail site, monitor CCTV, manage access control and respond to incidents to SIA licensing standards.',
      'Write daily occurrence logs, incident reports and handover documentation. Moved from Asda to Mitie under a TUPE transfer in March 2026.',
    ],
  },
]

export type Category = 'Strategy work' | 'Independent software' | 'Integrated open-source tool' | 'Venture'

export type Project = {
  slug: string
  name: string
  category: Category
  year: string
  oneLiner: string
  status: string
  accent: string
  motif: 'wave' | 'pipeline' | 'shield' | 'orbit' | 'chart' | 'journal' | 'prism' | 'table'
  overview: string
  problem: string
  solution: string
  contribution: string
  highlights: string[]
  stack: string[]
  facts: { value: string; label: string }[]
  evidence: string
  /** Optional screenshots or photos (place files in public/media/<slug>/). Shown only when present. */
  gallery?: { src: string; alt: string }[]
}

export const projects: Project[] = [
  {
    slug: 'harmony-ai',
    name: 'HARMONY AI',
    category: 'Independent software',
    year: '2026',
    oneLiner: 'A local-first music-production platform with an AI production director.',
    status: 'In active development · private repository · not released',
    accent: '#7aa2ff',
    motif: 'wave',
    overview:
      'HARMONY AI is a Windows desktop application that combines traditional DSP with AI-assisted analysis, arrangement and production planning. It runs entirely on local hardware: a Ryzen 5 laptop with a 4 GB GTX 1650.',
    problem:
      'AI music tools tend to be cloud black boxes: you hand over audio and accept whatever comes back. I wanted a system that explains its musical decisions, preserves the source and asks before doing anything destructive.',
    solution:
      'A modular pipeline: import and analysis (tempo, key, beats, chords, structure, LUFS), source separation into stems, an arrangement engine with tempo and harmonic alignment, and a Creative Director agent that turns plain-language briefs into typed production plans with dependencies and approval steps. Mixing and mastering are being built now, with a BS.1770 loudness meter and a true-peak look-ahead limiter.',
    contribution:
      'Designed the architecture and built the system with AI-assisted development, including the production director, tool registry, approval manager, multi-provider LLM router with budgets and a usage ledger, and the test suite.',
    highlights: [
      'Creative Director agent: natural-language brief → intent → typed production plan → approvals → execution → evaluation → revision',
      '40+ registered tools across analysis, separation, arrangement, rendering and export',
      'Source separation via UVR MDX-Net (ONNX Runtime) with optional Demucs; CPU fallback always available',
      'Model routing across local Ollama, OpenAI-compatible, Gemini and Anthropic providers with cost estimates and budgets',
      'Mastering chain: BS.1770 loudness, true-peak limiter, seeded deterministic dither',
      'Vectorised EQ biquad, roughly 270× faster than the previous loop (commit log, Dec 2026)',
    ],
    stack: ['Python 3.12', 'PySide6', 'NumPy / librosa', 'ONNX Runtime', 'PyTorch (optional)', 'Ollama', 'pytest'],
    facts: [
      { value: '758', label: 'tests passing (handover, 16 Dec 2026)' },
      { value: '5 / 8', label: 'roadmap phases complete' },
      { value: '46', label: 'commits' },
    ],
    evidence: 'HARMONY-AI README.md, docs/claude/handover.md, git log',
  },
  {
    slug: 'applypilot',
    name: 'ApplyPilot',
    category: 'Independent software',
    year: '2026',
    oneLiner: 'A recruitment pipeline that will not submit anything you have not approved.',
    status: 'Working locally · private · automated submission deliberately locked off',
    accent: '#9fe0c8',
    motif: 'pipeline',
    overview:
      'ApplyPilot is a local-first UK job discovery and assisted-application platform: FastAPI backend, React dashboard, SQLite with migrations, and a strict human-approval model.',
    problem:
      'Job-application automation usually optimises for volume and quietly invents things: inflated skills, guessed eligibility answers, "submitted" statuses with no proof. That is the opposite of what a candidate needs.',
    solution:
      'A persisted recruitment pipeline: discovery from career-ops portals and ATS boards with deduplication, transparent six-criterion scoring, CV tailoring from confirmed evidence only with factuality and ATS gates, then preparation that fills identity fields, screenshots the form and never clicks. Approvals are single-use and bound to a SHA-256 hash of the exact content; any change revokes them. Telegram notifications are notify-only.',
    contribution:
      'Audited the original codebase, wrote the architecture, security and approval model, and delivered six phases with AI-assisted development, growing the backend suite from 127 to 440 passing tests.',
    highlights: [
      'Hash-bound, single-use approvals: any edit to the CV, answers or form snapshot revokes approval',
      'Evidence-only CV tailoring: the factuality gate refuses unsupported claims',
      'CAPTCHA, MFA and anti-bot challenges handed to the user, never bypassed',
      'Backend bound to 127.0.0.1, server-issued CSRF tokens, DPAPI-encrypted secrets',
      'Read-only adapter to career-ops as the single source of candidate truth',
    ],
    stack: ['FastAPI', 'SQLAlchemy', 'Alembic', 'SQLite', 'React 18', 'TypeScript', 'Vite', 'Tailwind', 'Playwright', 'pytest'],
    facts: [
      { value: '440', label: 'backend tests passing (Phase 6)' },
      { value: '6', label: 'delivery phases completed' },
      { value: '0', label: 'unsupported claims allowed by the factuality gate' },
    ],
    evidence: 'ApplyPilot docs/IMPLEMENTATION_ROADMAP.md, docs/SECURITY_AND_APPROVAL_MODEL.md, git log',
  },
  {
    slug: 'patchforge',
    name: 'PatchForge',
    category: 'Independent software',
    year: '2026',
    oneLiner: 'Signed, transactional patch management for Windows applications.',
    status: 'Phase 5 of a planned roadmap · builds and runs locally · not distributed',
    accent: '#d9c08a',
    motif: 'shield',
    overview:
      'PatchForge discovers installed Windows applications and applies customisation, functionality and binary patches through a transactional engine that can always roll back.',
    problem:
      'Community patches for desktop software are usually loose files with no provenance, no dependency handling and no way back if something breaks.',
    solution:
      'A ZIP-based .pfpkg package format with manifest validation, an 11-stage transactional installer with rollback, content-addressed backups, dependency resolution, patch profiles and ECDSA-P256 package signing with publisher trust levels. The desktop UI is WPF with MVVM.',
    contribution:
      'Product requirements, architecture and decision records, STRIDE threat model, and implementation across Core, WPF app and test projects with AI-assisted development.',
    highlights: [
      '11-stage transactional install workflow with trust evaluation and automatic rollback',
      'ECDSA-P256 signing and publisher trust (Official, Community Verified, Unknown, Revoked)',
      'Package hardening: path traversal, symlink and executable blocking, decompression-bomb limit',
      'Dependency resolver with version constraints, conflict and cycle detection',
      'Documented decisions, e.g. why MSIX does not fit and why WPF replaced a blocked WinUI 3 build',
    ],
    stack: ['C#', '.NET 10', 'WPF', 'CommunityToolkit.Mvvm', 'SQLite', 'xUnit', 'DeltaSharp'],
    facts: [
      { value: '116', label: 'tests passing (project state)' },
      { value: '11', label: 'stage transactional installer' },
      { value: '21', label: 'dedicated security tests' },
    ],
    evidence: 'patchforge PROJECT_STATE.md, docs/SECURITY_THREAT_MODEL.md',
  },
  {
    slug: 'career-ops',
    name: 'Career-ops',
    category: 'Integrated open-source tool',
    year: '2026',
    oneLiner: 'The open-source AI job-search agent I run as my source of candidate truth.',
    status: 'Open-source project by @santifer (MIT) · I configure and integrate it; I did not create it',
    accent: '#b8a4ff',
    motif: 'orbit',
    overview:
      'Career-ops is an open-source AI job-search agent created by Santiago Fernández de Valderrama (@santifer). I run it locally with my own master CV, portals and settings.',
    problem: 'Two job-search tools with two versions of my CV meant two versions of the truth.',
    solution:
      'Career-ops holds the master CV and portal configuration; ApplyPilot reads it through a read-only adapter. Discovery in ApplyPilot is fed from career-ops portals, so there is one candidate record and one list of targets.',
    contribution:
      'Configuration, my master CV and portal list, and the read-only integration designed and built inside ApplyPilot. The project itself is not my work.',
    highlights: [
      'Local clone of career-ops v1.38 used as the job-search workspace',
      'Read-only ApplyPilot adapter: career-ops is never written to',
      'Part of the "JobHunter OS / Career-ops" workflow tooling listed on my CV',
    ],
    stack: ['Node.js', 'Markdown data', 'ApplyPilot adapter (Python)'],
    facts: [
      { value: 'MIT', label: 'licence (© Santiago Fernández de Valderrama)' },
      { value: '1', label: 'source of candidate truth across both tools' },
    ],
    evidence: 'CareerOps LICENSE and git remote; ApplyPilot docs/AUTONOMOUS_RECRUITMENT_ARCHITECTURE.md',
  },
  {
    slug: 'maggies',
    name: "Maggie's Cancer Charity",
    category: 'Strategy work',
    year: '2024 – 2025',
    oneLiner: 'A 12-month digital strategy and a live paid-media pilot for a cancer-support charity.',
    status: 'MSc live brief · Liverpool John Moores University',
    accent: '#ffb38a',
    motif: 'chart',
    overview:
      "A live client brief within my MSc: plan a 12-month, £40,000 digital campaign for Maggie's and prove the approach with a real £2,000 paid-media pilot.",
    problem:
      "Maggie's Wirral relied heavily on branded search (74% of search traffic) and the mobile site scored 29/100 on PageSpeed, so new audiences were hard to reach.",
    solution:
      'A SOSTAC plan with SMART objectives and a KPI framework; SEMrush gap analysis against two competitors that found 1,197 keyword opportunities; a site audit feeding a 12-month SEO roadmap; and the live pilot.',
    contribution: 'Strategy, keyword research, site audit, campaign planning and running the paid-media pilot.',
    highlights: [
      '326,510 impressions and 776 clicks during the live pilot',
      '6.47% click-through rate on Google Ads',
      '1,197 keyword opportunities found through competitor gap analysis',
      'Site audit: mobile PageSpeed 29/100, 74% branded-search dependency',
    ],
    stack: ['Google Ads', 'SEMrush', 'PageSpeed Insights', 'SOSTAC', 'KPI framework'],
    facts: [
      { value: '326,510', label: 'impressions' },
      { value: '776', label: 'clicks' },
      { value: '6.47%', label: 'Google Ads CTR' },
    ],
    evidence: 'CV and facts.md (approved wording)',
  },
  {
    slug: 'akshaya',
    name: 'Akshaya, The Picture Drome',
    category: 'Strategy work',
    year: 'Jul 2026',
    oneLiner: 'A 39-slide strategic growth proposal for an independent Liverpool restaurant.',
    status: 'Proposal only · independent work',
    accent: '#f2d27a',
    motif: 'table',
    overview:
      'An independent growth proposal for Akshaya at The Picture Drome, Liverpool, covering its full digital footprint.',
    problem:
      'Duplicate social accounts, inconsistent listings and an under-used Google Business Profile were splitting attention away from a well-loved restaurant.',
    solution:
      'A 39-slide proposal: digital-footprint audit, local SEO, competitor benchmarking, creator partnerships, paid-media test budgets, social content pillars and a 90-day roadmap.',
    contribution: 'Research, audit, strategy and the full deck.',
    highlights: [
      'Digital-footprint audit: duplicate social accounts, listing consistency, Google Business Profile',
      'Local SEO and competitor benchmarking',
      'Creator partnerships, paid-media test budgets and content pillars',
      '90-day roadmap',
    ],
    stack: ['Local SEO', 'Google Business Profile', 'Competitor benchmarking', 'Paid social'],
    facts: [
      { value: '39', label: 'slides' },
      { value: '90', label: 'day roadmap' },
    ],
    evidence: 'CV and facts.md. Proposal only; no implementation or outcome is claimed.',
  },
  {
    slug: 'soulscape',
    name: 'Soulscape',
    category: 'Independent software',
    year: '2026',
    oneLiner: 'A calm, private digital journal with themes, memories and an archive.',
    status: 'Personal project · not publicly deployed',
    accent: '#c7b8e8',
    motif: 'journal',
    overview: 'A digital journaling web app built with Astro, React islands, Tailwind CSS and Supabase.',
    problem: 'Most journaling apps feel like productivity software. Writing should feel like somewhere you want to return to.',
    solution:
      'An Astro site with server rendering, Supabase authentication and storage, and dedicated spaces to write, browse the journal, revisit memories, search the archive and change themes.',
    contribution: 'Design and build, including the Supabase schema and Playwright tests.',
    highlights: ['Write, journal, memories, archive and theme views', 'Supabase auth with server-side sessions', 'Playwright end-to-end tests'],
    stack: ['Astro', 'React', 'Tailwind CSS', 'Supabase', 'Playwright', 'Vitest'],
    facts: [{ value: '5', label: 'core spaces: write, journal, memories, archive, themes' }],
    evidence: 'Soulscape src/pages, package.json',
  },
  {
    slug: 'vyra',
    name: 'VYRA',
    category: 'Venture',
    year: '2026',
    oneLiner: 'An AI-powered virtual influencer and creative media venture, in formation.',
    status: 'Early stage · architecture approved · no content published yet',
    accent: '#ff8ad8',
    motif: 'prism',
    overview:
      'VYRA is a creative-technology venture built around a distinctive virtual influencer: cinematic AI-generated content, original music and sound design, digital storytelling and digital products.',
    problem:
      'Most virtual-influencer projects burn money on paid generation before they have a voice. VYRA starts from identity, workflow and cost discipline.',
    solution:
      'A cost-first, local-first operating model: n8n Community Edition self-hosted for content and campaign workflows, a free default model for planning and code, and paid cinematic models reserved for approved generation steps only, on a £0 additional monthly budget.',
    contribution: 'Founder: brand direction, operating model, architecture and workflow design.',
    highlights: [
      'Brand pillars: virtual influencer, cinematic AI content, original music and sound, storytelling',
      'Self-hosted n8n for publishing and campaign automation',
      'Paid AI used only for approved cinematic steps',
      'Read-only integrations by default; no secrets in the repository',
    ],
    stack: ['n8n (self-hosted)', 'Docker Compose', 'Kilo Desktop', 'Claude · Gemini (on demand)'],
    facts: [{ value: '£0', label: 'additional monthly budget by design' }],
    evidence: 'VYRA README.md, docs/architecture.md',
  },
]

/** Verified achievements for the animated counters. */
export const achievements = [
  { value: 40, prefix: '+', suffix: '%', label: 'Organic traffic growth', context: 'Seven client websites · Ethinos' },
  { value: 55, prefix: '+', suffix: '%', label: 'Rich-result appearances', context: 'Article, FAQ & Breadcrumb schema · Ethinos' },
  { value: 45, prefix: '+', suffix: '%', label: 'Organic reach', context: 'Revised quarterly content strategy · Ethinos' },
  { value: 25, prefix: '+', suffix: '%', label: 'Average engagement', context: 'Brand accounts · Ethinos' },
  { value: 75, prefix: '+', suffix: '%', label: 'Social engagement', context: 'Under three months · Famous Fashion' },
  { value: 50, prefix: '+', suffix: '%', label: 'Average engagement', context: '3–5 freelance client accounts' },
  { value: 30, prefix: '−', suffix: '%', label: 'Community response time', context: 'Moderation workflow · Ethinos' },
]

export const campaign = {
  name: "Maggie's Cancer Charity · live paid-media pilot",
  stats: [
    { value: 326510, decimals: 0, suffix: '', label: 'Impressions' },
    { value: 776, decimals: 0, suffix: '', label: 'Clicks' },
    { value: 6.47, decimals: 2, suffix: '%', label: 'Google Ads CTR' },
    { value: 1197, decimals: 0, suffix: '', label: 'Keyword opportunities' },
  ],
  note: 'CTR is for Google Ads only, as stated on my CV.',
}

export type CreativeId = 'photo' | 'cine' | 'sound' | 'ai'

export const creative: { id: CreativeId; title: string; kicker: string; text: string }[] = [
  {
    id: 'photo',
    title: 'Photography',
    kicker: 'Freelance · since 2018',
    text: 'Client photography delivered as part of my freelance practice. I compose the way I plan a campaign: decide what the audience should notice first, then remove everything else.',
  },
  {
    id: 'cine',
    title: 'Cinematography & video',
    kicker: 'Freelance · since 2018',
    text: 'Videography and edited video for freelance clients. Light, rhythm and the cut are where a story earns its next second of attention.',
  },
  {
    id: 'sound',
    title: 'Music & sound',
    kicker: 'Through HARMONY AI',
    text: 'Music production as both craft and engineering problem: analysis, arrangement, loudness and limiting, built into my own production system.',
  },
  {
    id: 'ai',
    title: 'Experimental AI visuals',
    kicker: 'VYRA · in formation',
    text: 'Cinematic AI imagery is being developed for VYRA. Nothing has been published yet, so none is shown here. The photographs on this site are licensed atmosphere, credited where they appear.',
  },
]
