import type { Project } from '../content/profile'

/**
 * Custom thumbnail artwork for each project, drawn as SVG in the project's accent colour.
 * Each motif abstracts what the project does, so no screenshots or stock imagery are needed.
 */
export default function Motif({ project, className = '' }: { project: Project; className?: string }) {
  const c = project.accent
  const id = `g-${project.slug}`
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-label={`${project.name} motif`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={id} cx="70%" cy="35%" r="75%">
          <stop offset="0" stopColor={c} stopOpacity="0.28" />
          <stop offset="0.55" stopColor={c} stopOpacity="0.04" />
          <stop offset="1" stopColor="#07080a" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(207,213,223,.05)" />
        </pattern>
      </defs>
      <rect width="400" height="260" fill="#0d0f13" />
      <rect width="400" height="260" fill={`url(#${id}-grid)`} />
      <rect width="400" height="260" fill={`url(#${id})`} />
      <g fill="none" stroke={c} strokeLinecap="round" className="motif-art">
        {renderMotif(project.motif, c)}
      </g>
    </svg>
  )
}

function renderMotif(m: Project['motif'], c: string) {
  switch (m) {
    case 'wave': {
      // Layered audio waveforms converging into one master signal.
      const lines = [0, 1, 2, 3].map((k) => {
        let d = ''
        for (let x = 0; x <= 400; x += 4) {
          const y = 130 + Math.sin(x / (18 + k * 7) + k) * (34 - k * 7) * Math.sin((x / 400) * Math.PI) + (k - 1.5) * 18 * (1 - x / 400)
          d += `${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`
        }
        return <path key={k} d={d} strokeWidth={k === 0 ? 1.8 : 0.9} opacity={k === 0 ? 0.95 : 0.35} />
      })
      const bars = Array.from({ length: 32 }, (_, i) => {
        const h = 6 + Math.abs(Math.sin(i * 1.3) * 28) + (i % 3) * 3
        return <line key={i} x1={40 + i * 10} x2={40 + i * 10} y1={235} y2={235 - h} strokeWidth="3" opacity="0.25" />
      })
      return (
        <>
          {lines}
          {bars}
        </>
      )
    }
    case 'pipeline': {
      // Stages connected left to right, with one gate held closed until approval.
      const stages = ['Discover', 'Score', 'Tailor', 'Prepare', 'Approve']
      return (
        <>
          <line x1="40" y1="130" x2="360" y2="130" strokeWidth="1" opacity="0.4" strokeDasharray="3 5" />
          {stages.map((s, i) => {
            const x = 40 + i * 80
            const gate = i === 4
            return (
              <g key={s}>
                <rect x={x - 14} y={116} width="28" height="28" rx={gate ? 2 : 14} strokeWidth="1.4" fill={gate ? c : '#0d0f13'} fillOpacity={gate ? 0.18 : 1} />
                <text x={x} y={170} textAnchor="middle" fill="#8f96a3" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1">
                  {s.toUpperCase()}
                </text>
              </g>
            )
          })}
          <path d="M346 101 l14 0 m-7 -7 l0 14" strokeWidth="1.2" opacity="0.8" />
          <text x="200" y="70" textAnchor="middle" fill={c} stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="2" opacity="0.8">
            SHA-256 BOUND APPROVAL
          </text>
        </>
      )
    }
    case 'shield': {
      // A signed package: stacked layers inside a hexagonal shield, with rollback arc.
      return (
        <>
          <path d="M200 40 L270 75 L270 150 Q270 200 200 225 Q130 200 130 150 L130 75 Z" strokeWidth="1.6" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={165} y={95 + i * 24} width="70" height="16" rx="2" strokeWidth="1" opacity={0.9 - i * 0.25} />
          ))}
          <path d="M95 160 A110 110 0 0 1 95 90" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          <path d="M88 98 l7 -8 l6 9" strokeWidth="1" opacity="0.6" />
          <text x="200" y="250" textAnchor="middle" fill="#8f96a3" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2">
            ECDSA-P256 · 11 STAGES · ROLLBACK
          </text>
        </>
      )
    }
    case 'orbit': {
      // Two systems sharing one source of truth.
      return (
        <>
          <circle cx="200" cy="130" r="24" strokeWidth="1.6" />
          <circle cx="200" cy="130" r="5" fill={c} stroke="none" />
          <ellipse cx="200" cy="130" rx="140" ry="44" strokeWidth="0.9" opacity="0.5" />
          <ellipse cx="200" cy="130" rx="90" ry="80" strokeWidth="0.9" opacity="0.35" transform="rotate(30 200 130)" />
          <circle cx="340" cy="130" r="8" fill="#0d0f13" strokeWidth="1.4" />
          <circle cx="139" cy="64" r="6" fill="#0d0f13" strokeWidth="1.2" />
        </>
      )
    }
    case 'chart': {
      // Impressions curve with click markers.
      let d = 'M30,220'
      const pts: [number, number][] = []
      for (let i = 0; i <= 12; i++) {
        const x = 30 + i * 28
        const y = 220 - Math.pow(i / 12, 1.4) * 150 - Math.sin(i * 1.7) * 8
        pts.push([x, y])
        d += ` L${x},${y.toFixed(1)}`
      }
      return (
        <>
          <path d={d} strokeWidth="1.8" />
          <path d={`${d} L366,230 L30,230 Z`} fill={c} fillOpacity="0.08" stroke="none" />
          {pts.map(([x, y], i) => (i % 3 === 0 ? <circle key={i} cx={x} cy={y} r="3.5" fill="#0d0f13" strokeWidth="1.2" /> : null))}
          <line x1="30" y1="230" x2="370" y2="230" stroke="#232832" />
        </>
      )
    }
    case 'table': {
      // A local map pin over a street grid: local SEO.
      return (
        <>
          {[60, 110, 160, 210].map((y) => (
            <line key={y} x1="20" y1={y} x2="380" y2={y - 30} stroke="#232832" strokeWidth="1" />
          ))}
          {[80, 170, 260, 350].map((x) => (
            <line key={x} x1={x} y1="10" x2={x - 40} y2="250" stroke="#232832" strokeWidth="1" />
          ))}
          <path d="M210 70 a28 28 0 0 1 28 28 c0 24 -28 52 -28 52 s-28 -28 -28 -52 a28 28 0 0 1 28 -28 z" strokeWidth="1.6" fill="#0d0f13" />
          <circle cx="210" cy="98" r="8" fill={c} stroke="none" />
          <circle cx="210" cy="160" r="46" strokeWidth="0.8" opacity="0.4" strokeDasharray="3 4" />
          <circle cx="210" cy="160" r="80" strokeWidth="0.6" opacity="0.25" strokeDasharray="3 6" />
        </>
      )
    }
    case 'journal': {
      return (
        <>
          <rect x="120" y="45" width="160" height="180" rx="6" strokeWidth="1.4" fill="#0d0f13" />
          <line x1="140" y1="45" x2="140" y2="225" strokeWidth="0.8" opacity="0.5" />
          {[80, 100, 120, 140, 160].map((y, i) => (
            <line key={y} x1="155" y1={y} x2={260 - (i % 2) * 30} y2={y} strokeWidth="1" opacity="0.5" />
          ))}
          <path d="M155 190 q20 -14 40 0 t40 0" strokeWidth="1.4" />
          <circle cx="300" cy="60" r="16" strokeWidth="1" opacity="0.6" />
        </>
      )
    }
    case 'prism': {
      // A prism splitting one beam into a spectrum: one identity, many media.
      const rays = ['#5b8cff', '#9a86ff', c, '#ffb38a', '#cfd5df']
      return (
        <>
          <line x1="20" y1="150" x2="170" y2="130" stroke="#eceef2" strokeWidth="1.6" />
          <path d="M200 60 L255 175 L145 175 Z" strokeWidth="1.6" fill="#0d0f13" />
          {rays.map((r, i) => (
            <line key={i} x1="215" y1="128" x2="390" y2={70 + i * 32} stroke={r} strokeWidth="1.4" opacity="0.85" />
          ))}
        </>
      )
    }
  }
}
