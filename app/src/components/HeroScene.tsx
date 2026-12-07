import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

const LAYER_Y = [1.55, 0.95, 0.35, -0.25, -0.85, -1.45]
const LAYER_LABELS = ['agent', 'runtime', 'api', 'systems', 'embedded', 'fpga']

function StackSignature({ animate }: { animate: boolean }) {
  const group = useRef<Group>(null)
  const packet = useRef<Mesh>(null)
  const pulse = useRef(0)

  const spinePoints = useMemo(
    () => LAYER_Y.map((y) => new THREE.Vector3(0, y, 0)),
    [],
  )

  useFrame((_, delta) => {
    if (!animate) return
    if (group.current) {
      group.current.rotation.y += delta * 0.18
    }
    pulse.current = (pulse.current + delta * 0.35) % 1
    if (packet.current) {
      const t = pulse.current
      // Down the stack, then back up.
      const path = t < 0.5 ? t * 2 : 1 - (t - 0.5) * 2
      const start = LAYER_Y[0]
      const end = LAYER_Y[LAYER_Y.length - 1]
      packet.current.position.y = start + (end - start) * path
      const glow = 0.55 + Math.sin(t * Math.PI * 2) * 0.25
      ;(packet.current.material as THREE.MeshStandardMaterial).emissiveIntensity = glow
    }
  })

  return (
    <group ref={group} position={[0.15, 0.05, 0]}>
      <Line
        points={spinePoints}
        color="#2a2a2a"
        lineWidth={1.5}
        transparent
        opacity={0.9}
      />

      {LAYER_Y.map((y, i) => {
        const active = animate
        return (
          <group key={LAYER_LABELS[i]} position={[0, y, 0]}>
            <mesh>
              <sphereGeometry args={[0.085, 24, 24]} />
              <meshStandardMaterial
                color={i === 0 ? '#7ee787' : '#1a1a1a'}
                emissive={i === 0 ? '#7ee787' : '#3a3a3a'}
                emissiveIntensity={i === 0 ? 0.55 : 0.15}
                metalness={0.4}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[0.42, 0, 0]}>
              <boxGeometry args={[0.55, 0.045, 0.045]} />
              <meshStandardMaterial
                color="#1f1f1f"
                emissive={active && i % 2 === 0 ? '#7ee787' : '#222'}
                emissiveIntensity={active && i % 2 === 0 ? 0.2 : 0.05}
                roughness={0.5}
              />
            </mesh>
            <Float
              speed={animate ? 1.2 : 0}
              floatIntensity={animate ? 0.15 : 0}
              rotationIntensity={0}
            >
              <mesh position={[0.95, 0, 0]}>
                <boxGeometry args={[0.28 + (i % 3) * 0.08, 0.14, 0.14]} />
                <meshStandardMaterial
                  color="#121212"
                  emissive="#7ee787"
                  emissiveIntensity={0.08 + (5 - i) * 0.02}
                  metalness={0.55}
                  roughness={0.28}
                />
              </mesh>
            </Float>
          </group>
        )
      })}

      <mesh ref={packet} position={[0, LAYER_Y[0], 0]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial
          color="#7ee787"
          emissive="#7ee787"
          emissiveIntensity={0.7}
          toneMapped={false}
        />
      </mesh>

      {/* Soft floor glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.3, -1.75, 0]}>
        <circleGeometry args={[1.6, 48]} />
        <meshBasicMaterial color="#7ee787" transparent opacity={0.045} />
      </mesh>
    </group>
  )
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 2]} intensity={1.1} color="#f2fff4" />
      <pointLight position={[-2, 1, 2]} intensity={0.55} color="#7ee787" />
    </>
  )
}

export function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [2.6, 0.35, 3.4], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#080808']} />
        <Suspense fallback={null}>
          <SceneLights />
          <StackSignature animate={!reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}
