import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Restrained "signal field": a grid of small points on a slowly undulating surface,
 * ink/muted with a few accent points, drifting gently and leaning towards the pointer.
 * Loaded lazily after first paint; paused when off-screen (frameloop="never").
 */
const COLS = 72
const ROWS = 36

function Points() {
  const ref = useRef()
  const { pointer } = useThree()
  const tilt = useRef({ x: 0, y: 0 })

  const { positions, colors, base } = useMemo(() => {
    const n = COLS * ROWS
    const positions = new Float32Array(n * 3)
    const colors = new Float32Array(n * 3)
    const base = new Float32Array(n * 2)
    const ink = new THREE.Color('#5c5952')
    const accent = new THREE.Color('#d4471f')
    let i = 0
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = (c / (COLS - 1) - 0.5) * 14
        const z = (r / (ROWS - 1) - 0.5) * 7
        base[i * 2] = x
        base[i * 2 + 1] = z
        positions.set([x, 0, z], i * 3)
        const col = (r * 7 + c * 13) % 61 === 0 ? accent : ink
        colors.set([col.r, col.g, col.b], i * 3)
        i++
      }
    }
    return { positions, colors, base }
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime * 0.35
    const pos = ref.current.geometry.attributes.position
    const arr = pos.array
    for (let i = 0; i < COLS * ROWS; i++) {
      const x = base[i * 2]
      const z = base[i * 2 + 1]
      arr[i * 3 + 1] = Math.sin(x * 0.55 + t) * 0.35 + Math.sin(z * 0.9 - t * 0.8) * 0.25 + Math.sin((x + z) * 0.3 + t * 0.6) * 0.2
    }
    pos.needsUpdate = true
    // Gentle lean towards the pointer.
    tilt.current.x += (pointer.y * 0.08 - tilt.current.x) * Math.min(1, delta * 2)
    tilt.current.y += (pointer.x * 0.12 - tilt.current.y) * Math.min(1, delta * 2)
    ref.current.rotation.x = 0.55 + tilt.current.x
    ref.current.rotation.y = tilt.current.y
  })

  return (
    <points ref={ref} position={[0, -0.4, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.085} vertexColors sizeAttenuation transparent opacity={0.85} depthWrite={false} />
    </points>
  )
}

export default function SignalField({ active = true, onReady }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={{ position: [0, 2.2, 7], fov: 40 }}
      style={{ pointerEvents: 'none' }}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      aria-hidden="true"
      onCreated={() => requestAnimationFrame(() => onReady?.())}
    >
      <Points />
    </Canvas>
  )
}
