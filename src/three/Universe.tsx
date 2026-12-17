/**
 * THE UNIVERSE: the site's procedural 3D environment.
 *
 * A central core (identity) is orbited by four "dimensions":
 *   Growth       a rising helix with a pulse travelling up it (organic growth)
 *   Intelligence a layered neural network with signals firing along its edges
 *   Creative     waveform rings, film perforations and a lens aperture
 *   Engineering  an architectural grid of blocks moving like a system under load
 *
 * Scrolling moves the camera between stations, one per page section. Everything is procedural:
 * no models, textures or HDRIs are downloaded, so the scene costs only the three.js chunk.
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { pointerState, scrollListeners, scrollState } from '../lib/scroll'

type Props = {
  tier: 'high' | 'low'
  reducedMotion: boolean
  paused: boolean
  onReady: () => void
  onLost: () => void
}

const VOLT = new THREE.Color('#5b8cff')
const IRIS = new THREE.Color('#9a86ff')
const SILVER = new THREE.Color('#cfd5df')
const WARM = new THREE.Color('#ffb38a')

export default function Universe({ tier, reducedMotion, paused, onReady, onLost }: Props) {
  return (
    <Canvas
      dpr={tier === 'high' ? [1, 1.5] : [1, 1]}
      gl={{ antialias: tier === 'high', powerPreference: 'high-performance', alpha: false, stencil: false }}
      camera={{ position: [0, 0, 12], fov: 42, near: 0.1, far: 80 }}
      frameloop={paused ? 'never' : reducedMotion ? 'demand' : 'always'}
      onCreated={({ gl }) => {
        gl.setClearColor('#07080a')
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault()
          onLost()
        })
      }}
      aria-hidden
    >
      <fog attach="fog" args={['#07080a', 12, 34]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 6]} intensity={1.4} color={VOLT} />
      <pointLight position={[-6, -3, 4]} intensity={18} distance={30} color={IRIS} />
      <Scene tier={tier} reducedMotion={reducedMotion} onReady={onReady} />
    </Canvas>
  )
}

/* ─────────────────────────── Camera choreography ─────────────────────────── */

type Station = {
  rot: number // rotation of the orbit around Y
  cam: [number, number, number]
  look: [number, number, number]
  core: [number, number, number] // offset of the whole universe (keeps text side clear)
  glow: number
}

const R = 6 // orbit radius of the four dimensions
const DIM_SCALE = 0.78
const DIM_ANGLES = { growth: 0, intelligence: Math.PI / 2, creative: Math.PI, engineering: (3 * Math.PI) / 2 }
// To bring a dimension to the front-right, rotate the orbit by FOCUS - angle.
const FOCUS = 0.55
const focus = (a: number) => FOCUS - a

// One station per page section: top, about, expertise, experience, work, creative, results, contact.
const STATIONS: Station[] = [
  { rot: 0.35, cam: [0, 1.4, 14], look: [0, 0, 0], core: [3.4, 0.3, -2.5], glow: 1 },
  { rot: 1.1, cam: [-1.2, 1.2, 11], look: [0, 0.2, 0], core: [-2.4, 0, -1], glow: 0.75 },
  { rot: 1.9, cam: [0, 6.5, 15], look: [0, -0.5, 0], core: [0, -0.4, 0], glow: 0.9 },
  { rot: focus(DIM_ANGLES.growth) + Math.PI * 2, cam: [0.5, 0.8, 10.5], look: [1.5, 0.3, 1], core: [1.4, 0, 0], glow: 0.55 },
  { rot: focus(DIM_ANGLES.engineering) + Math.PI * 2, cam: [0.4, 2.2, 10.5], look: [1.6, 0, 1], core: [1.2, 0, 0], glow: 0.55 },
  { rot: focus(DIM_ANGLES.creative) + Math.PI * 2, cam: [0.6, 0.6, 10.5], look: [1.6, 0.3, 1], core: [1.2, 0, 0], glow: 0.6 },
  { rot: focus(DIM_ANGLES.intelligence) + Math.PI * 4, cam: [0.4, 1.0, 10.5], look: [1.6, 0.2, 1], core: [1.2, 0, 0], glow: 0.7 },
  { rot: Math.PI * 4.4, cam: [0, 0.2, 9], look: [0, 0, 0], core: [0, 0.3, 0], glow: 1.3 },
]

const INTRO_OFFSET = new THREE.Vector3(-1.5, -2.4, 9)

const smooth = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const lerp3 = (a: number[], b: number[], t: number, out: THREE.Vector3) => out.set(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t))

function Scene({ tier, reducedMotion, onReady }: { tier: 'high' | 'low'; reducedMotion: boolean; onReady: () => void }) {
  const { camera, invalidate, size } = useThree()
  const setDpr = useThree((st) => st.setDpr)
  const perf = useMemo(() => ({ sum: 0, n: 0, degraded: false, vel: 0, fov: 42, age: 0 }), [])
  const orbit = useRef<THREE.Group>(null)
  const world = useRef<THREE.Group>(null)
  const coreRef = useRef<CoreHandle>({ glow: 1 })
  const target = useMemo(() => ({ cam: new THREE.Vector3(), look: new THREE.Vector3(), core: new THREE.Vector3(), rot: 0, glow: 1 }), [])
  const current = useMemo(() => ({ cam: new THREE.Vector3(0, 0.4, 12.5), look: new THREE.Vector3(), core: new THREE.Vector3(), rot: 0.35, glow: 1, init: false }), [])
  const narrow = size.width < 768

  // Reduced motion: render on demand, only when the page scrolls.
  useEffect(() => {
    if (!reducedMotion) return
    const l = () => invalidate()
    scrollListeners.add(l)
    return () => {
      scrollListeners.delete(l)
    }
  }, [reducedMotion, invalidate])

  // Report readiness after the first frame has actually been drawn.
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(onReady))
    return () => cancelAnimationFrame(id)
  }, [onReady])

  useFrame((_, rawDt) => {
    // A long gap (tab switch, GC pause) must not make the camera jump: cap the step.
    const dt = Math.min(rawDt, 1 / 20)

    // Adaptive resolution: if the device cannot hold ~45 fps over two seconds, render at 1x.
    if (!perf.degraded && tier === 'high' && !reducedMotion) {
      perf.sum += rawDt
      perf.n++
      if (perf.n >= 120) {
        if (perf.sum / perf.n > 1 / 45) {
          perf.degraded = true
          setDpr(1)
        }
        perf.sum = 0
        perf.n = 0
      }
    }

    const f = scrollState.sectionFloat
    const i = Math.min(STATIONS.length - 2, Math.floor(f))
    const t = smooth(Math.min(1, Math.max(0, f - i)))
    const a = STATIONS[i]
    const b = STATIONS[i + 1]
    lerp3(a.cam, b.cam, t, target.cam)
    lerp3(a.look, b.look, t, target.look)
    lerp3(a.core, b.core, t, target.core)
    target.rot = lerp(a.rot, b.rot, t)
    target.glow = lerp(a.glow, b.glow, t)

    if (narrow) {
      // On phones the text spans the full width: centre the universe, push it back and lift it.
      target.core.set(0, 1.4, -2)
      target.cam.z += 3
    }

    // Pointer parallax (desktop only, and not for reduced motion).
    if (!reducedMotion && !narrow) {
      target.cam.x += pointerState.x * 0.6
      target.cam.y += pointerState.y * 0.4
    }

    if (!current.init) {
      current.init = true
      current.cam.copy(target.cam)
      current.look.copy(target.look)
      current.core.copy(target.core)
      current.rot = target.rot
      current.glow = target.glow
      // Arrival: the camera starts further out and lower, then settles into the hero station.
      if (!reducedMotion) {
        current.cam.add(INTRO_OFFSET)
        current.rot -= 0.9
        current.glow = 0
      }
    }
    // The arrival is slow and deliberate; after ~3 s the camera follows scroll at its normal rate.
    perf.age += dt
    const rate = perf.age < 3 ? lerp(1.0, 2.6, smooth(perf.age / 3)) : 2.6
    const k = reducedMotion ? 1 : 1 - Math.exp(-dt * rate)
    current.cam.lerp(target.cam, k)
    current.look.lerp(target.look, k)
    current.core.lerp(target.core, k)
    current.rot = lerp(current.rot, target.rot, k)
    current.glow = lerp(current.glow, target.glow, k)

    // Speed reads as depth: fast scrolling widens the lens slightly, then it eases back.
    if (!reducedMotion) {
      const v = Math.min(60, Math.abs(scrollState.velocity))
      perf.vel += (v - perf.vel) * (1 - Math.exp(-dt * 6))
      const fov = 42 + perf.vel * 0.11
      if (Math.abs(fov - perf.fov) > 0.01 && camera instanceof THREE.PerspectiveCamera) {
        perf.fov = fov
        camera.fov = fov
        camera.updateProjectionMatrix()
      }
      current.rot += perf.vel * 0.0009 * Math.sign(scrollState.velocity || 1)
    }

    camera.position.copy(current.cam)
    camera.lookAt(current.look)
    if (world.current) world.current.position.copy(current.core)
    if (orbit.current) orbit.current.rotation.y = current.rot
    coreRef.current.glow = current.glow
  })

  return (
    <>
      <Starfield count={tier === 'high' ? 2600 : 1100} reducedMotion={reducedMotion} />
      <group ref={world}>
        <Core handle={coreRef} reducedMotion={reducedMotion} />
        <group ref={orbit}>
          <OrbitPath />
          <group position={[Math.sin(DIM_ANGLES.growth) * R, 0, Math.cos(DIM_ANGLES.growth) * R]} scale={DIM_SCALE}>
            <GrowthHelix reducedMotion={reducedMotion} />
          </group>
          <group position={[Math.sin(DIM_ANGLES.intelligence) * R, 0.2, Math.cos(DIM_ANGLES.intelligence) * R]} rotation={[0, DIM_ANGLES.intelligence, 0]} scale={DIM_SCALE}>
            <NeuralNet reducedMotion={reducedMotion} />
          </group>
          <group position={[Math.sin(DIM_ANGLES.creative) * R, 0, Math.cos(DIM_ANGLES.creative) * R]} rotation={[0, DIM_ANGLES.creative, 0]} scale={DIM_SCALE}>
            <CreativeRings reducedMotion={reducedMotion} />
          </group>
          <group position={[Math.sin(DIM_ANGLES.engineering) * R, -0.6, Math.cos(DIM_ANGLES.engineering) * R]} rotation={[0, DIM_ANGLES.engineering, 0]} scale={DIM_SCALE}>
            <EngineeringGrid reducedMotion={reducedMotion} tier={tier} />
          </group>
        </group>
      </group>
    </>
  )
}

/* ─────────────────────────── Shared shader helpers ─────────────────────────── */

const flowVertex = /* glsl */ `
  attribute float aT;
  attribute float aSeed;
  varying float vT;
  varying float vSeed;
  varying float vFog;
  void main() {
    vT = aT;
    vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFog = smoothstep(34.0, 10.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

/** Lines whose brightness is a pulse travelling from aT = 0 to aT = 1. */
function makeFlowMaterial(color: THREE.Color, base: number, speed: number, width: number) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uColor: { value: color }, uBase: { value: base }, uSpeed: { value: speed }, uWidth: { value: width } },
    vertexShader: flowVertex,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uColor; uniform float uBase; uniform float uSpeed; uniform float uWidth;
      varying float vT; varying float vSeed; varying float vFog;
      void main() {
        float head = fract(uTime * uSpeed + vSeed);
        float d = vT - head;
        float pulse = exp(-pow(d / uWidth, 2.0)) ;
        float a = (uBase + pulse) * vFog;
        gl_FragColor = vec4(uColor * (0.6 + pulse), a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
}

/* ─────────────────────────── Starfield ─────────────────────────── */

function Starfield({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const { geometry, material } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count)
    const col = new Float32Array(count * 3)
    const c = new THREE.Color()
    for (let i = 0; i < count; i++) {
      // Points in a thick shell so the centre stays clear for the core.
      const r = 9 + Math.pow(Math.random(), 0.7) * 22
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.6
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
      seed[i] = Math.random()
      c.copy(SILVER).lerp(Math.random() > 0.7 ? VOLT : IRIS, Math.random() * 0.6)
      col.set([c.r, c.g, c.b], i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const m = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uScale: { value: 1 } },
      vertexShader: /* glsl */ `
        attribute float aSeed; attribute vec3 color; uniform float uTime; uniform float uScale;
        varying vec3 vColor; varying float vAlpha;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float tw = 0.55 + 0.45 * sin(uTime * (0.6 + aSeed * 1.8) + aSeed * 40.0);
          vColor = color;
          vAlpha = tw * smoothstep(40.0, 8.0, -mv.z);
          gl_PointSize = (1.0 + aSeed * 2.2) * uScale * (18.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor; varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vColor, a * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    return { geometry: g, material: m }
  }, [count])

  const dpr = useThree((s) => s.viewport.dpr)
  useEffect(() => {
    material.uniforms.uScale.value = dpr
  }, [dpr, material])
  useEffect(() => () => {
    geometry.dispose()
    material.dispose()
  }, [geometry, material])

  useFrame((state) => {
    if (reducedMotion) return
    material.uniforms.uTime.value = state.clock.elapsedTime
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.008 + scrollState.progress * 0.6
  })
  return <points ref={ref} geometry={geometry} material={material} />
}

/* ─────────────────────────── Core ─────────────────────────── */

type CoreHandle = { glow: number }

function Core({ handle, reducedMotion }: { handle: React.RefObject<CoreHandle>; reducedMotion: boolean }) {
  const shell = useRef<THREE.LineSegments>(null)
  const nodes = useRef<THREE.Points>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)

  const { edges, glowMat, nodeGeo, nodeMat } = useMemo(() => {
    const edges = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.55, 1))
    const glowMat = new THREE.ShaderMaterial({
      uniforms: { uIntensity: { value: 1 }, uA: { value: VOLT }, uB: { value: SILVER } },
      vertexShader: /* glsl */ `
        varying vec3 vN; varying vec3 vV;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uIntensity; uniform vec3 uA; uniform vec3 uB;
        varying vec3 vN; varying vec3 vV;
        void main() {
          float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.4);
          vec3 c = mix(uA, uB, f);
          gl_FragColor = vec4(c * f * 1.6 * uIntensity, f * uIntensity);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    // Data nodes scattered on a sphere around the core.
    const n = 160
    const p = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = i * 2.399963 // golden angle
      p.set([Math.cos(th) * r * 2.25, y * 2.25, Math.sin(th) * r * 2.25], i * 3)
    }
    const nodeGeo = new THREE.BufferGeometry()
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(p, 3))
    const nodeMat = new THREE.PointsMaterial({ size: 0.035, color: SILVER, transparent: true, opacity: 0.75, depthWrite: false, sizeAttenuation: true })
    return { edges, glowMat, nodeGeo, nodeMat }
  }, [])

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime
    glowMat.uniforms.uIntensity.value = handle.current.glow * (0.9 + Math.sin(t * 1.3) * 0.1)
    if (shell.current) {
      shell.current.rotation.y = t * 0.12
      shell.current.rotation.x = t * 0.05
    }
    if (nodes.current) nodes.current.rotation.y = -t * 0.06
    if (ringA.current) ringA.current.rotation.z = t * 0.2
    if (ringB.current) ringB.current.rotation.z = -t * 0.14
  })

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.05, 48, 48]} />
        <meshStandardMaterial color="#0b0d12" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh material={glowMat} scale={1.28}>
        <sphereGeometry args={[1, 48, 48]} />
      </mesh>
      <lineSegments ref={shell} geometry={edges}>
        <lineBasicMaterial color={SILVER} transparent opacity={0.28} />
      </lineSegments>
      <points ref={nodes} geometry={nodeGeo} material={nodeMat} />
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.8, 0.006, 6, 160]} />
        <meshBasicMaterial color={VOLT} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.8, -0.5, 0.3]}>
        <torusGeometry args={[3.25, 0.004, 6, 160]} />
        <meshBasicMaterial color={IRIS} transparent opacity={0.35} />
      </mesh>
    </group>
  )
}

function OrbitPath() {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i <= 256; i++) {
      const a = (i / 256) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.sin(a) * R, 0, Math.cos(a) * R))
    }
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])
  return (
    <lineLoop geometry={geo}>
      <lineDashedMaterial color={SILVER} transparent opacity={0.12} dashSize={0.12} gapSize={0.18} />
    </lineLoop>
  )
}

/* ─────────────────────────── Dimension: Growth ─────────────────────────── */

function GrowthHelix({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { line, mat, steps } = useMemo(() => {
    const n = 220
    const pos = new Float32Array(n * 3)
    const t = new Float32Array(n)
    const seed = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1)
      const a = u * Math.PI * 5
      const r = 0.25 + u * 1.25
      pos.set([Math.cos(a) * r, -1.9 + u * 3.8, Math.sin(a) * r], i * 3)
      t[i] = u
      seed[i] = 0
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aT', new THREE.BufferAttribute(t, 1))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    const mat = makeFlowMaterial(VOLT, 0.35, 0.18, 0.08)
    // Rising "bars": a growth curve in a ring around the helix.
    const steps = Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2
      const h = 0.15 + Math.pow(i / 13, 1.8) * 1.5
      return { x: Math.cos(a) * 1.75, z: Math.sin(a) * 1.75, h }
    })
    return { line: new THREE.Line(g, mat), mat, steps }
  }, [])

  useFrame((state) => {
    if (reducedMotion) return
    mat.uniforms.uTime.value = state.clock.elapsedTime
    if (group.current) group.current.rotation.y = state.clock.elapsedTime * 0.15
  })

  return (
    <group ref={group}>
      <primitive object={line} />
      {steps.map((s, i) => (
        <mesh key={i} position={[s.x, -1.9 + s.h / 2, s.z]}>
          <boxGeometry args={[0.035, s.h, 0.035]} />
          <meshBasicMaterial color={i > 10 ? VOLT : SILVER} transparent opacity={0.25 + (i / 14) * 0.5} />
        </mesh>
      ))}
    </group>
  )
}

/* ─────────────────────────── Dimension: Intelligence ─────────────────────────── */

function NeuralNet({ reducedMotion }: { reducedMotion: boolean }) {
  const { edgeGeo, edgeMat, nodeGeo } = useMemo(() => {
    const layers = [4, 7, 9, 7, 3]
    const nodes: THREE.Vector3[][] = layers.map((count, li) =>
      Array.from({ length: count }, (_, ni) => new THREE.Vector3((li - (layers.length - 1) / 2) * 0.85, (ni - (count - 1) / 2) * 0.42, Math.sin(ni * 1.7 + li) * 0.35)),
    )
    const pos: number[] = []
    const t: number[] = []
    const seed: number[] = []
    for (let li = 0; li < nodes.length - 1; li++) {
      for (const a of nodes[li]) {
        for (const b of nodes[li + 1]) {
          if (Math.random() > 0.72) continue // sparse, like a pruned network
          pos.push(a.x, a.y, a.z, b.x, b.y, b.z)
          t.push(0, 1)
          const s = Math.random()
          seed.push(s, s)
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry()
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    edgeGeo.setAttribute('aT', new THREE.Float32BufferAttribute(t, 1))
    edgeGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1))
    const edgeMat = makeFlowMaterial(IRIS, 0.08, 0.35, 0.12)
    const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodes.flat())
    return { edgeGeo, edgeMat, nodeGeo }
  }, [])

  useFrame((state) => {
    if (reducedMotion) return
    edgeMat.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <group>
      <lineSegments geometry={edgeGeo} material={edgeMat} />
      <points geometry={nodeGeo}>
        <pointsMaterial size={0.11} color={SILVER} transparent opacity={0.9} depthWrite={false} />
      </points>
    </group>
  )
}

/* ─────────────────────────── Dimension: Creative ─────────────────────────── */

function CreativeRings({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const { wave, waveMat, perfGeo, aperture } = useMemo(() => {
    // Audio ring: a circle displaced by layered sine waves in the vertex shader.
    const n = 512
    const angles = new Float32Array(n)
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) angles[i] = (i / n) * Math.PI * 2
    const waveGeo = new THREE.BufferGeometry()
    waveGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    waveGeo.setAttribute('aAngle', new THREE.BufferAttribute(angles, 1))
    const waveMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: WARM } },
      vertexShader: /* glsl */ `
        attribute float aAngle; uniform float uTime;
        void main() {
          float a = aAngle;
          float amp = 0.12 * sin(a * 3.0 + uTime * 0.7) + 0.08 * sin(a * 11.0 - uTime * 1.9) + 0.05 * sin(a * 27.0 + uTime * 3.1);
          float r = 1.35 + amp;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(cos(a) * r, sin(a) * r, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 0.85); }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    // Film perforations around an outer ring.
    const holes: number[] = []
    const count = 36
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const r = 1.95
      const w = 0.05
      const h = 0.08
      const cx = Math.cos(a) * r
      const cy = Math.sin(a) * r
      const ca = Math.cos(a)
      const sa = Math.sin(a)
      const corners = [
        [-w, -h],
        [w, -h],
        [w, h],
        [-w, h],
      ].map(([x, y]) => [cx + x * ca - y * sa, cy + x * sa + y * ca])
      for (let k = 0; k < 4; k++) {
        const p = corners[k]
        const q = corners[(k + 1) % 4]
        holes.push(p[0], p[1], 0, q[0], q[1], 0)
      }
    }
    const perfGeo = new THREE.BufferGeometry()
    perfGeo.setAttribute('position', new THREE.Float32BufferAttribute(holes, 3))
    // Lens aperture: six blades as a hexagon of offset lines.
    const ap: number[] = []
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const b = ((i + 1) / 6) * Math.PI * 2
      const r = 0.62
      ap.push(Math.cos(a) * r, Math.sin(a) * r, 0, Math.cos(b + 0.5) * r * 1.35, Math.sin(b + 0.5) * r * 1.35, 0)
    }
    const aperture = new THREE.BufferGeometry()
    aperture.setAttribute('position', new THREE.Float32BufferAttribute(ap, 3))
    return { wave: new THREE.LineLoop(waveGeo, waveMat), waveMat, perfGeo, aperture }
  }, [])

  useFrame((state) => {
    if (reducedMotion) return
    const t = state.clock.elapsedTime
    waveMat.uniforms.uTime.value = t
    if (group.current) group.current.rotation.z = t * 0.05
  })

  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      <group ref={group}>
        <primitive object={wave} />
        <lineSegments geometry={perfGeo}>
          <lineBasicMaterial color={SILVER} transparent opacity={0.45} />
        </lineSegments>
        <lineSegments geometry={aperture}>
          <lineBasicMaterial color={SILVER} transparent opacity={0.6} />
        </lineSegments>
        <mesh>
          <ringGeometry args={[2.2, 2.215, 128]} />
          <meshBasicMaterial color={SILVER} transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  )
}

/* ─────────────────────────── Dimension: Engineering ─────────────────────────── */

function EngineeringGrid({ reducedMotion, tier }: { reducedMotion: boolean; tier: 'high' | 'low' }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const side = tier === 'high' ? 9 : 7
  const count = side * side
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const grid = useMemo(() => {
    const pts: number[] = []
    const s = 0.34
    const half = ((side - 1) / 2) * s + s / 2
    for (let i = 0; i <= side; i++) {
      const v = -half + i * s
      pts.push(-half, 0, v, half, 0, v, v, 0, -half, v, 0, half)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [side])

  const place = (t: number) => {
    if (!mesh.current) return
    const s = 0.34
    let i = 0
    for (let x = 0; x < side; x++) {
      for (let z = 0; z < side; z++) {
        const px = (x - (side - 1) / 2) * s
        const pz = (z - (side - 1) / 2) * s
        const d = Math.hypot(px, pz)
        const h = 0.15 + Math.max(0, Math.sin(d * 3.2 - t * 1.4)) * 0.9 + ((x * 7 + z * 13) % 5) * 0.06
        dummy.position.set(px, h / 2, pz)
        dummy.scale.set(1, h, 1)
        dummy.updateMatrix()
        mesh.current.setMatrixAt(i++, dummy.matrix)
      }
    }
    mesh.current.instanceMatrix.needsUpdate = true
  }

  useEffect(() => place(0), []) // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((state) => {
    if (reducedMotion) return
    place(state.clock.elapsedTime)
  })

  return (
    <group rotation={[0.35, 0.6, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.26, 1, 0.26]} />
        <meshStandardMaterial color="#12151c" metalness={0.6} roughness={0.4} emissive={VOLT} emissiveIntensity={0.015} />
      </instancedMesh>
      <lineSegments geometry={grid}>
        <lineBasicMaterial color={VOLT} transparent opacity={0.35} />
      </lineSegments>
    </group>
  )
}
