import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { palette } from '../content/film'
import { onScroll } from '../lib/scroll'

/**
 * The opening title sequence as a real camera move.
 * Flat, unlit title-card planes stand one behind another, each with a widescreen (2.39:1)
 * aperture cut out of it. Scroll dollies the camera through the apertures, so every card
 * gives way to the next colour the way a cut does. No lighting, no glow: overlap and
 * perspective are the only depth.
 */

const SPACING = 10 // world units travelled per viewport height of scroll
const START_Z = 10
const COLORS = [palette.vermilion, palette.ochre, palette.green, palette.ink, palette.bone]
// Aperture centres for planes 0..3, chosen so each window opens away from that card's text.
// Each window opens on the side away from that card's text (cards alternate left / right).
const APERTURES: [number, number][] = [
  [2.9, 1.9],
  [-0.5, 3.8],
  [2.9, 5.7],
  [-0.5, 7.6],
]
// The camera crosses plane i at (i + PASS) viewport heights of scroll: just as card i's text
// leaves the top of the screen and card i+1's text enters at the bottom, so text never sits
// over the wrong colour.
const PASS = 0.92

type Shared = { progress: number; px: number; py: number }

function smooth(t: number) {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}

function cameraAt(vhScroll: number, xScale: number) {
  // Knots: the start position, then each aperture centre at the scroll point where it is crossed.
  const zAt = (s: number) => START_Z - s * SPACING
  const knots: { s: number; x: number; y: number }[] = [
    { s: 0, x: 0, y: 0 },
    ...APERTURES.map(([x, y], i) => ({ s: PASS + i, x: x * xScale, y })),
  ]
  const last = knots[knots.length - 1]
  // After the last card the camera drifts on slowly towards the final (bone) card.
  if (vhScroll >= last.s) return { x: last.x, y: last.y, z: zAt(last.s) - (vhScroll - last.s) * SPACING * 0.3 }
  let j = 0
  while (j < knots.length - 2 && vhScroll >= knots[j + 1].s) j++
  const a = knots[j]
  const b = knots[j + 1]
  // A push-in: the camera holds back while a card is read, then accelerates through the
  // aperture as the card's text leaves the screen. Keeps the growing window clear of the type.
  const u = (vhScroll - a.s) / (b.s - a.s)
  const push = Math.pow(u, 2.6)
  const e = smooth(push)
  return { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, z: zAt(a.s) + (zAt(b.s) - zAt(a.s)) * push }
}

function Planes({ xScale, size }: { xScale: number; size: number }) {
  const geos = useMemo(() => {
    const w = 3.4 * size
    const h = w / 2.39
    return COLORS.map((_, i) => {
      const outer = new THREE.Shape()
      outer.moveTo(-60, -60).lineTo(60, -60).lineTo(60, 60).lineTo(-60, 60).lineTo(-60, -60)
      const ap = APERTURES[i]
      if (ap) {
        const cx = ap[0] * xScale
        const cy = ap[1]
        const hole = new THREE.Path()
        hole.moveTo(cx - w / 2, cy - h / 2).lineTo(cx - w / 2, cy + h / 2).lineTo(cx + w / 2, cy + h / 2).lineTo(cx + w / 2, cy - h / 2).lineTo(cx - w / 2, cy - h / 2)
        outer.holes.push(hole)
      }
      return new THREE.ShapeGeometry(outer)
    })
  }, [xScale, size])

  // A thin bar under each aperture, in the colour of the card after next: the cut-paper detail.
  const bars = useMemo(() => {
    const w = 3.4 * size
    const h = w / 2.39
    return APERTURES.map(([x, y], i) => ({
      key: i,
      pos: [x * xScale - w / 2 + w * 0.32, y - h / 2 - 0.22 * size, -i * SPACING + (START_Z - PASS * SPACING) + 0.01] as [number, number, number],
      scale: [w * 0.64, 0.09 * size, 1] as [number, number, number],
      color: COLORS[Math.min(COLORS.length - 1, i + 2)],
    }))
  }, [xScale, size])

  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos])

  const firstZ = START_Z - PASS * SPACING
  return (
    <>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g} position={[0, 0, firstZ - i * SPACING]}>
          <meshBasicMaterial color={COLORS[i]} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {bars.map((b) => (
        <mesh key={b.key} position={b.pos} scale={b.scale}>
          <planeGeometry />
          <meshBasicMaterial color={b.color} />
        </mesh>
      ))}
    </>
  )
}

function Rig({ shared, xScale }: { shared: Shared; xScale: number }) {
  const { camera, invalidate } = useThree()
  const look = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const off = onScroll(() => invalidate())
    return off
  }, [invalidate])
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 6)
    look.current.x += (shared.px - look.current.x) * k
    look.current.y += (shared.py - look.current.y) * k
    const p = cameraAt(shared.progress, xScale)
    camera.position.set(p.x + look.current.x * 0.25, p.y + look.current.y * 0.15, p.z)
    camera.lookAt(p.x + look.current.x * 0.5, p.y + look.current.y * 0.3, p.z - 10)
    // Keep drawing only while the pointer ease is still settling.
    if (Math.abs(shared.px - look.current.x) > 0.001 || Math.abs(shared.py - look.current.y) > 0.001) invalidate()
  })
  return null
}

function Scene({ shared }: { shared: Shared }) {
  const { size } = useThree()
  const aspect = size.width / Math.max(1, size.height)
  // Narrow screens pull the apertures toward the centre and shrink them to stay in frame.
  const xScale = Math.min(1, aspect / 1.6)
  const apSize = Math.min(1, 0.55 + aspect * 0.3)
  return (
    <>
      <color attach="background" args={[palette.bone]} />
      <Planes xScale={xScale} size={apSize} />
      <Rig shared={shared} xScale={xScale} />
    </>
  )
}

export default function TitleSet({ shared, paused }: { shared: Shared; paused: boolean }) {
  return (
    <Canvas
      flat
      frameloop={paused ? 'never' : 'demand'}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{ fov: 50, near: 0.1, far: 120, position: [0, 0, START_Z] }}
      aria-hidden
    >
      <Scene shared={shared} />
    </Canvas>
  )
}
