import { useEffect, useRef } from 'react'
import type { CreativeId } from '../content/profile'

/**
 * Live, procedural artwork for the Creative Lab (canvas 2D). One sketch per discipline.
 * Animates only while on screen, and draws a single still frame for reduced-motion users.
 */
export default function GenerativeArt({ kind, label }: { kind: CreativeId; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let visible = false
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const state = makeState(kind)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(ctx, kind, w, h, reduced ? 3.2 : performance.now() / 1000, state)
    }
    const loop = (now: number) => {
      draw(ctx, kind, w, h, now / 1000, state)
      if (visible) raf = requestAnimationFrame(loop)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduced) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)
    return () => {
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [kind])

  return <canvas ref={ref} className="h-full w-full" role="img" aria-label={label} />
}

type State = { pts: { x: number; y: number; vx: number; vy: number; life: number }[] }

function makeState(kind: CreativeId): State {
  const pts = []
  const n = kind === 'ai' ? 420 : kind === 'photo' ? 26 : 0
  for (let i = 0; i < n; i++) pts.push({ x: Math.random(), y: Math.random(), vx: 0, vy: 0, life: Math.random() })
  return { pts }
}

function draw(ctx: CanvasRenderingContext2D, kind: CreativeId, w: number, h: number, t: number, s: State) {
  if (!w || !h) return
  switch (kind) {
    case 'photo':
      return drawPhoto(ctx, w, h, t, s)
    case 'cine':
      return drawCine(ctx, w, h, t)
    case 'sound':
      return drawSound(ctx, w, h, t)
    case 'ai':
      return drawAI(ctx, w, h, t, s)
  }
}

/** Bokeh drifting behind a slowly breathing lens aperture. */
function drawPhoto(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, s: State) {
  ctx.fillStyle = '#0a0b0e'
  ctx.fillRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'
  s.pts.forEach((p, i) => {
    const x = ((p.x + t * 0.008 * (1 + (i % 3))) % 1.2) * w - 0.1 * w
    const y = p.y * h + Math.sin(t * 0.4 + i) * 6
    const r = 10 + (i % 5) * 9
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const hue = i % 4 === 0 ? '255,179,138' : i % 3 === 0 ? '154,134,255' : '91,140,255'
    g.addColorStop(0, `rgba(${hue},0.22)`)
    g.addColorStop(0.7, `rgba(${hue},0.08)`)
    g.addColorStop(1, `rgba(${hue},0)`)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.globalCompositeOperation = 'source-over'
  // Aperture blades
  const cx = w * 0.5
  const cy = h * 0.5
  const R = Math.min(w, h) * 0.32
  const open = 0.55 + Math.sin(t * 0.6) * 0.18
  ctx.strokeStyle = 'rgba(236,238,242,0.55)'
  ctx.lineWidth = 1
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + t * 0.05
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * R * open, cy + Math.sin(a) * R * open)
    ctx.lineTo(cx + Math.cos(a + 1.1) * R, cy + Math.sin(a + 1.1) * R)
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(207,213,223,0.25)'
  ctx.stroke()
}

/** Letterboxed frame with a light sweep, timecode and a film strip. */
function drawCine(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = '#08090c'
  ctx.fillRect(0, 0, w, h)
  const bar = h * 0.14
  const sweep = ((t * 0.12) % 1.6) - 0.3
  const g = ctx.createLinearGradient(w * (sweep - 0.3), 0, w * (sweep + 0.3), h)
  g.addColorStop(0, 'rgba(91,140,255,0)')
  g.addColorStop(0.5, 'rgba(91,140,255,0.22)')
  g.addColorStop(1, 'rgba(154,134,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, bar, w, h - bar * 2)
  // Horizon and rule-of-thirds guides
  ctx.strokeStyle = 'rgba(207,213,223,0.12)'
  ctx.lineWidth = 1
  for (let i = 1; i < 3; i++) {
    ctx.beginPath()
    ctx.moveTo((w * i) / 3, bar)
    ctx.lineTo((w * i) / 3, h - bar)
    ctx.moveTo(0, bar + ((h - 2 * bar) * i) / 3)
    ctx.lineTo(w, bar + ((h - 2 * bar) * i) / 3)
    ctx.stroke()
  }
  // Letterbox bars with perforations
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, w, bar)
  ctx.fillRect(0, h - bar, w, bar)
  ctx.fillStyle = 'rgba(207,213,223,0.18)'
  const off = (t * 40) % 28
  for (let x = -off; x < w; x += 28) {
    ctx.fillRect(x, bar * 0.3, 12, bar * 0.4)
    ctx.fillRect(x, h - bar * 0.7, 12, bar * 0.4)
  }
  // Timecode
  const fr = Math.floor(t * 24)
  const tc = `${String(Math.floor(fr / 86400) % 24).padStart(2, '0')}:${String(Math.floor(fr / 1440) % 60).padStart(2, '0')}:${String(Math.floor(fr / 24) % 60).padStart(2, '0')}:${String(fr % 24).padStart(2, '0')}`
  ctx.fillStyle = 'rgba(236,238,242,0.75)'
  ctx.font = '11px JetBrains Mono, monospace'
  ctx.fillText(`REC  ${tc}`, 14, bar + 22)
  ctx.fillStyle = '#ff5a5a'
  ctx.beginPath()
  ctx.arc(w - 20, bar + 18, 4, 0, Math.PI * 2)
  if (Math.floor(t * 2) % 2 === 0) ctx.fill()
}

/** A spectrum and waveform, like a mastering meter. */
function drawSound(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = '#0a0b0e'
  ctx.fillRect(0, 0, w, h)
  const n = 48
  const bw = w / n
  for (let i = 0; i < n; i++) {
    const f = i / n
    const v = Math.abs(Math.sin(f * 9 + t * 1.7) * 0.5 + Math.sin(f * 23 - t * 2.3) * 0.3 + Math.sin(t * 3 + i) * 0.15) * (1 - f * 0.55)
    const bh = v * h * 0.55
    const g = ctx.createLinearGradient(0, h, 0, h - bh)
    g.addColorStop(0, 'rgba(255,179,138,0.15)')
    g.addColorStop(1, 'rgba(255,179,138,0.75)')
    ctx.fillStyle = g
    ctx.fillRect(i * bw + 1, h - bh, bw - 2, bh)
  }
  ctx.beginPath()
  for (let x = 0; x <= w; x += 2) {
    const u = x / w
    const y = h * 0.32 + Math.sin(u * 40 + t * 4) * 14 * Math.sin(u * Math.PI) + Math.sin(u * 7 - t) * 8
    if (x === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.strokeStyle = 'rgba(236,238,242,0.7)'
  ctx.lineWidth = 1.2
  ctx.stroke()
  // Loudness target line
  ctx.setLineDash([3, 5])
  ctx.strokeStyle = 'rgba(91,140,255,0.6)'
  ctx.beginPath()
  ctx.moveTo(0, h * 0.5)
  ctx.lineTo(w, h * 0.5)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = 'rgba(143,150,163,0.9)'
  ctx.font = '10px JetBrains Mono, monospace'
  ctx.fillText('−14 LUFS', w - 70, h * 0.5 - 6)
}

/** Particles following a curl-like flow field: a stand-in for generative AI imagery. */
function drawAI(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, s: State) {
  ctx.fillStyle = 'rgba(10,11,14,0.16)'
  ctx.fillRect(0, 0, w, h)
  for (const p of s.pts) {
    const a = Math.sin(p.x * 6 + t * 0.3) * 2 + Math.cos(p.y * 5 - t * 0.2) * 2
    p.vx = Math.cos(a) * 0.0016
    p.vy = Math.sin(a) * 0.0016
    p.x += p.vx
    p.y += p.vy
    p.life -= 0.004
    if (p.life <= 0 || p.x < 0 || p.x > 1 || p.y < 0 || p.y > 1) {
      p.x = Math.random()
      p.y = Math.random()
      p.life = 1
    }
    const hue = p.y < 0.5 ? '255,138,216' : '154,134,255'
    ctx.fillStyle = `rgba(${hue},${0.5 * p.life})`
    ctx.fillRect(p.x * w, p.y * h, 1.4, 1.4)
  }
}
