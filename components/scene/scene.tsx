'use client'

import { useEffect, useRef, type ComponentRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  Sparkles,
} from '@react-three/drei'
import * as THREE from 'three'
import { sceneState } from '@/lib/scene-state'

const BACKGROUND = '#0b0908'
const COPPER = '#e08a4a'
const COOL = '#7fb0ff'
const BONE = '#f3ece4'

type Keyframe = {
  x: number
  y: number
  scale: number
  distort: number
  spread: number
}

const KEYFRAMES: Keyframe[] = [
  { x: 0, y: 0.15, scale: 1.15, distort: 0.35, spread: 0 },
  { x: 1.7, y: 0.1, scale: 0.85, distort: 0.55, spread: 0.45 },
  { x: -1.9, y: -0.1, scale: 0.72, distort: 0.25, spread: 0.85 },
  { x: 1.8, y: 0.15, scale: 0.8, distort: 0.6, spread: 0.55 },
  { x: 0, y: 0.35, scale: 1.35, distort: 0.3, spread: 1 },
]

const { clamp, lerp, damp, smoothstep } = THREE.MathUtils

function sampleKeyframes(progress: number): Keyframe {
  const last = KEYFRAMES.length - 1
  const t = clamp(progress, 0, 1) * last
  const index = Math.min(Math.floor(t), last - 1)
  const f = smoothstep(t - index, 0, 1)
  const a = KEYFRAMES[index]
  const b = KEYFRAMES[index + 1]
  return {
    x: lerp(a.x, b.x, f),
    y: lerp(a.y, b.y, f),
    scale: lerp(a.scale, b.scale, f),
    distort: lerp(a.distort, b.distort, f),
    spread: lerp(a.spread, b.spread, f),
  }
}

const RINGS = [
  { radius: 1.55, tube: 0.012, color: BONE, tilt: [1.2, 0.2, 0] },
  { radius: 1.85, tube: 0.02, color: COPPER, tilt: [0.4, 1.1, 0.3] },
  { radius: 2.2, tube: 0.008, color: BONE, tilt: [-0.7, 0.5, 1.0] },
] as const

function Sculpture() {
  const group = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const material = useRef<ComponentRef<typeof MeshDistortMaterial>>(null)
  const rings = useRef<THREE.Group>(null)
  const viewportWidth = useThree((state) => state.viewport.width)
  const elapsed = useRef(0)

  useFrame((_, delta) => {
    const frame = sampleKeyframes(sceneState.scroll)
    const speed = sceneState.reducedMotion ? 0.1 : 1
    elapsed.current += delta * speed
    const time = elapsed.current

    const xFactor = clamp(viewportWidth / 6.5, 0.3, 1)
    const scaleFactor = clamp(viewportWidth / 4.2, 0.6, 1)

    if (group.current) {
      const g = group.current
      g.position.x = damp(g.position.x, frame.x * xFactor, 3, delta)
      g.position.y = damp(g.position.y, frame.y, 3, delta)
      const scale = damp(g.scale.x, frame.scale * scaleFactor, 3, delta)
      g.scale.setScalar(scale)
      g.rotation.y = damp(
        g.rotation.y,
        sceneState.scroll * Math.PI * 2 + sceneState.pointerX * 0.4,
        3,
        delta,
      )
      g.rotation.x = damp(g.rotation.x, -sceneState.pointerY * 0.3, 3, delta)
    }

    if (core.current) {
      core.current.rotation.y = time * 0.15
      core.current.rotation.z = time * 0.08
    }

    if (material.current) {
      material.current.distort = damp(
        material.current.distort,
        frame.distort,
        3,
        delta,
      )
    }

    if (rings.current) {
      rings.current.children.forEach((ring, i) => {
        const config = RINGS[i]
        const open = 0.15 + frame.spread
        ring.rotation.x = config.tilt[0] * open + time * 0.12 * (i + 1)
        ring.rotation.y = config.tilt[1] * open + time * 0.09 * (i % 2 ? -1 : 1)
        ring.rotation.z = config.tilt[2] * open
        ring.scale.setScalar(1 + frame.spread * 0.18 * (i + 1))
      })
    }
  })

  return (
    <group ref={group}>
      <Float
        speed={sceneState.reducedMotion ? 0 : 1.4}
        rotationIntensity={0.3}
        floatIntensity={0.6}
      >
        <mesh ref={core}>
          <sphereGeometry args={[1, 128, 128]} />
          <MeshDistortMaterial
            ref={material}
            color="#2a1a10"
            metalness={1}
            roughness={0.12}
            distort={0.35}
            speed={sceneState.reducedMotion ? 0 : 1.6}
            envMapIntensity={1.6}
          />
        </mesh>
        <group ref={rings}>
          {RINGS.map((ring) => (
            <mesh key={ring.radius}>
              <torusGeometry args={[ring.radius, ring.tube, 16, 220]} />
              <meshStandardMaterial
                color={ring.color}
                metalness={1}
                roughness={0.25}
                emissive={ring.color}
                emissiveIntensity={ring.color === COPPER ? 0.6 : 0.08}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  )
}

function CameraRig() {
  useFrame((state, delta) => {
    const { camera } = state
    camera.position.x = damp(camera.position.x, sceneState.pointerX * 0.5, 2, delta)
    camera.position.y = damp(camera.position.y, sceneState.pointerY * 0.3, 2, delta)
    camera.lookAt(0, 0, 0)
  })
  return null
}

function Lighting() {
  return (
    <Environment resolution={256}>
      <color attach="background" args={['#050403']} />
      <Lightformer
        form="rect"
        intensity={6}
        color={COPPER}
        position={[-5, 1, 2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[8, 2, 1]}
      />
      <Lightformer
        form="rect"
        intensity={4}
        color={COOL}
        position={[5, -1, -2]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[8, 1.5, 1]}
      />
      <Lightformer
        form="ring"
        intensity={3}
        color={BONE}
        position={[0, 5, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={5}
      />
      <Lightformer
        form="rect"
        intensity={1.5}
        color={BONE}
        position={[0, -4, 4]}
        rotation={[-Math.PI / 3, 0, 0]}
        scale={[6, 1, 1]}
      />
    </Environment>
  )
}

export default function Scene() {
  const wrapper = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    sceneState.reducedMotion = motionQuery.matches

    const onMotionChange = (event: MediaQueryListEvent) => {
      sceneState.reducedMotion = event.matches
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      sceneState.scroll = progress
      if (wrapper.current) {
        const middle = Math.sin(clamp(progress, 0, 1) * Math.PI)
        const dim = window.innerWidth < 768 ? 0.6 : 0.2
        wrapper.current.style.opacity = String(1 - middle * dim)
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      sceneState.pointerX = (event.clientX / window.innerWidth) * 2 - 1
      sceneState.pointerY = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <div
      ref={wrapper}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-full"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 35 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[BACKGROUND]} />
        <fog attach="fog" args={[BACKGROUND, 6, 14]} />
        <ambientLight intensity={0.15} />
        <pointLight position={[4, 3, 4]} intensity={30} color={COPPER} />
        <pointLight position={[-4, -2, 2]} intensity={18} color={COOL} />
        <Lighting />
        <Sculpture />
        <Sparkles
          count={140}
          scale={[11, 7, 6]}
          size={2.2}
          speed={0.25}
          opacity={0.7}
          color={COPPER}
        />
        <CameraRig />
      </Canvas>
    </div>
  )
}
