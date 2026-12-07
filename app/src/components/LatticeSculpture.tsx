import { ContactShadows, Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group, Points } from 'three'
import * as THREE from 'three'

function Frame({
  size,
  thickness = 0.028,
  color = '#1a1a1a',
  emissive,
  emissiveIntensity = 0,
}: {
  size: number
  thickness?: number
  color?: string
  emissive?: string
  emissiveIntensity?: number
}) {
  const half = size / 2
  const edges: Array<[number, number, number, number, number, number]> = [
    [0, -half, -half, size, thickness, thickness],
    [0, -half, half, size, thickness, thickness],
    [0, half, -half, size, thickness, thickness],
    [0, half, half, size, thickness, thickness],
    [-half, 0, -half, thickness, size, thickness],
    [half, 0, -half, thickness, size, thickness],
    [-half, 0, half, thickness, size, thickness],
    [half, 0, half, thickness, size, thickness],
    [-half, -half, 0, thickness, thickness, size],
    [half, -half, 0, thickness, thickness, size],
    [-half, half, 0, thickness, thickness, size],
    [half, half, 0, thickness, thickness, size],
  ]

  return (
    <group>
      {edges.map(([x, y, z, sx, sy, sz], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[sx, sy, sz]} />
          <meshStandardMaterial
            color={color}
            metalness={0.72}
            roughness={0.28}
            emissive={emissive ?? color}
            emissiveIntensity={emissiveIntensity}
          />
        </mesh>
      ))}
    </group>
  )
}

function Dust({ count, animate }: { count: number; animate: boolean }) {
  const points = useRef<Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 5.5
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5.5
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    if (!animate || !points.current) return
    points.current.rotation.y = clock.getElapsedTime() * 0.03
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#7ee787"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function AccentNodes({ animate }: { animate: boolean }) {
  const nodes = useMemo(
    () =>
      [
        [0.85, 0.55, 0.7],
        [-0.9, 0.4, -0.55],
        [0.45, -0.65, -0.85],
        [-0.55, -0.35, 0.9],
        [0.1, 0.95, -0.2],
      ] as [number, number, number][],
    [],
  )
  const group = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!animate || !group.current) return
    const t = clock.getElapsedTime()
    group.current.children.forEach((child, i) => {
      const pulse = 0.45 + Math.sin(t * 1.6 + i) * 0.25
      const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = pulse
    })
  })

  return (
    <group ref={group}>
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <octahedronGeometry args={[0.055, 0]} />
          <meshStandardMaterial
            color="#7ee787"
            emissive="#7ee787"
            emissiveIntensity={0.6}
            metalness={0.2}
            roughness={0.25}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

export function LatticeSculpture({ animate }: { animate: boolean }) {
  const stage = useRef<Group>(null)
  const lattice = useRef<Group>(null)

  useFrame(({ clock, pointer }) => {
    if (!stage.current) return
    stage.current.rotation.y = THREE.MathUtils.lerp(
      stage.current.rotation.y,
      pointer.x * 0.35,
      0.05,
    )
    stage.current.rotation.x = THREE.MathUtils.lerp(
      stage.current.rotation.x,
      -0.12 + pointer.y * -0.1,
      0.05,
    )
    if (animate && lattice.current) {
      lattice.current.rotation.y = clock.getElapsedTime() * 0.12
    }
  })

  return (
    <group ref={stage} position={[0, -0.15, 0]}>
      <Float
        speed={animate ? 1.1 : 0}
        floatIntensity={animate ? 0.18 : 0}
        rotationIntensity={0}
      >
        <group ref={lattice}>
          <Frame size={2.2} thickness={0.03} color="#171717" />
          <Frame
            size={1.55}
            thickness={0.026}
            color="#1c1c1c"
            emissive="#7ee787"
            emissiveIntensity={0.04}
          />
          <group rotation={[0, Math.PI / 4, 0]}>
            <Frame size={1.05} thickness={0.024} color="#222" />
          </group>
          <group rotation={[Math.PI / 5, Math.PI / 6, 0]}>
            <Frame
              size={0.62}
              thickness={0.022}
              color="#1a221c"
              emissive="#7ee787"
              emissiveIntensity={0.08}
            />
          </group>

          <mesh>
            <icosahedronGeometry args={[0.22, 1]} />
            <meshStandardMaterial
              color="#0e1610"
              emissive="#7ee787"
              emissiveIntensity={0.55}
              metalness={0.45}
              roughness={0.2}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial
              color="#7ee787"
              emissive="#7ee787"
              emissiveIntensity={0.25}
              wireframe
              transparent
              opacity={0.55}
              toneMapped={false}
            />
          </mesh>

          <AccentNodes animate={animate} />
        </group>
      </Float>

      <Dust count={animate ? 120 : 40} animate={animate} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, 0]}>
        <circleGeometry args={[1.6, 48]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.5} roughness={0.55} />
      </mesh>
      <ContactShadows position={[0, -1.34, 0]} opacity={0.5} scale={7} blur={2.6} far={4} />
    </group>
  )
}
