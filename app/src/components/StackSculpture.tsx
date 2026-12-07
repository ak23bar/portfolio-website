import { ContactShadows, Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group, Mesh, Points } from 'three'
import * as THREE from 'three'

/** Silent 3D computing stack: layers from systems craft up toward intelligence. No labels. */
const LAYERS = [
  { y: -1.05, w: 2.35, d: 1.35, color: '#121412', emissive: '#3d5c42', intensity: 0.08 },
  { y: -0.62, w: 2.05, d: 1.2, color: '#151815', emissive: '#4a6b50', intensity: 0.1 },
  { y: -0.22, w: 1.75, d: 1.05, color: '#171b18', emissive: '#5a8a62', intensity: 0.12 },
  { y: 0.18, w: 1.45, d: 0.92, color: '#1a201c', emissive: '#6aa872', intensity: 0.16 },
  { y: 0.55, w: 1.15, d: 0.78, color: '#1c241e', emissive: '#7ee787', intensity: 0.22 },
  { y: 0.9, w: 0.85, d: 0.62, color: '#1e2820', emissive: '#9af0a1', intensity: 0.32 },
] as const

function Dust({ count, animate }: { count: number; animate: boolean }) {
  const points = useRef<Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 4.5
      arr[i * 3 + 1] = (Math.random() - 0.5) * 3.5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    if (!animate || !points.current) return
    points.current.rotation.y = clock.getElapsedTime() * 0.025
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.016}
        color="#7ee787"
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

export function StackSculpture({ animate }: { animate: boolean }) {
  const stage = useRef<Group>(null)
  const pulse = useRef<Mesh>(null)
  const layers = useRef<Group>(null)

  useFrame(({ clock, pointer }) => {
    if (!stage.current) return
    stage.current.rotation.y = THREE.MathUtils.lerp(
      stage.current.rotation.y,
      pointer.x * 0.4,
      0.05,
    )
    stage.current.rotation.x = THREE.MathUtils.lerp(
      stage.current.rotation.x,
      -0.2 + pointer.y * -0.12,
      0.05,
    )

    if (animate && layers.current) {
      layers.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.08
    }

    if (animate && pulse.current) {
      const t = (clock.getElapsedTime() * 0.35) % 1
      const y = -1.15 + t * 2.25
      pulse.current.position.y = y
      const mat = pulse.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.6 + Math.sin(t * Math.PI) * 0.8
    }
  })

  return (
    <group ref={stage} position={[0, 0.05, 0]}>
      <Float
        speed={animate ? 0.9 : 0}
        floatIntensity={animate ? 0.12 : 0}
        rotationIntensity={0}
      >
        <group ref={layers}>
          {/* Spine */}
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 2.35, 16]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.3} />
          </mesh>

          {LAYERS.map((layer, i) => (
            <mesh key={i} position={[0, layer.y, 0]}>
              <boxGeometry args={[layer.w, 0.09, layer.d]} />
              <meshStandardMaterial
                color={layer.color}
                metalness={0.55}
                roughness={0.32}
                emissive={layer.emissive}
                emissiveIntensity={layer.intensity}
              />
            </mesh>
          ))}

          {/* Cap node */}
          <mesh position={[0, 1.15, 0]}>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial
              color="#7ee787"
              emissive="#7ee787"
              emissiveIntensity={0.85}
              metalness={0.25}
              roughness={0.2}
              toneMapped={false}
            />
          </mesh>

          <mesh ref={pulse} position={[0, -1.15, 0]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              color="#7ee787"
              emissive="#7ee787"
              emissiveIntensity={1}
              toneMapped={false}
            />
          </mesh>
        </group>
      </Float>

      <Dust count={animate ? 90 : 30} animate={animate} />
      <ContactShadows position={[0, -1.35, 0]} opacity={0.45} scale={7} blur={2.5} far={4} />
    </group>
  )
}
