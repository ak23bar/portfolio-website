import { ContactShadows, Environment, Float, RoundedBox, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

type ModuleProps = {
  position: [number, number, number]
  color: string
  label: string
  size?: [number, number, number]
  animate: boolean
  delay?: number
}

function ConsoleModule({
  position,
  color,
  label,
  size = [0.72, 0.28, 0.5],
  animate,
  delay = 0,
}: ModuleProps) {
  const group = useRef<Group>(null)
  const led = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!animate || !group.current || !led.current) return
    const t = clock.getElapsedTime() + delay
    group.current.position.y = position[1] + Math.sin(t * 1.4) * 0.025
    const mat = led.current.material as THREE.MeshStandardMaterial
    mat.emissiveIntensity = 0.55 + Math.sin(t * 3.2) * 0.35
  })

  return (
    <group ref={group} position={position}>
      <RoundedBox args={size} radius={0.04} smoothness={4}>
        <meshStandardMaterial
          color="#141414"
          metalness={0.65}
          roughness={0.28}
          envMapIntensity={0.9}
        />
      </RoundedBox>
      <mesh position={[0, 0.02, size[2] / 2 + 0.001]}>
        <planeGeometry args={[size[0] * 0.82, size[1] * 0.55]} />
        <meshStandardMaterial
          color="#0a0a0a"
          emissive={color}
          emissiveIntensity={0.28}
          metalness={0.15}
          roughness={0.35}
        />
      </mesh>
      <mesh ref={led} position={[size[0] * 0.28, size[1] * 0.15, size[2] / 2 + 0.02]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.95}
          toneMapped={false}
        />
      </mesh>
      <Text
        position={[0, 0.02, size[2] / 2 + 0.02]}
        fontSize={0.095}
        color={color}
        anchorX="center"
        anchorY="middle"
        maxWidth={0.65}
      >
        {label}
      </Text>
    </group>
  )
}

function Cable({
  a,
  b,
  color,
  animate,
  phase,
}: {
  a: [number, number, number]
  b: [number, number, number]
  color: string
  animate: boolean
  phase: number
}) {
  const curve = useMemo(() => {
    const start = new THREE.Vector3(...a)
    const end = new THREE.Vector3(...b)
    const mid = start.clone().lerp(end, 0.5)
    mid.y += 0.35
    return new THREE.QuadraticBezierCurve3(start, mid, end)
  }, [a, b])

  const pulse = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!animate || !pulse.current) return
    const u = (clock.getElapsedTime() * 0.28 + phase) % 1
    pulse.current.position.copy(curve.getPoint(u))
  })

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 24, 0.012, 8, false]} />
        <meshStandardMaterial color="#222" metalness={0.4} roughness={0.55} />
      </mesh>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function CoreTower({ animate }: { animate: boolean }) {
  const core = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!animate || !core.current) return
    core.current.rotation.y = clock.getElapsedTime() * 0.15
  })

  return (
    <Float speed={animate ? 1.2 : 0} floatIntensity={animate ? 0.2 : 0} rotationIntensity={0}>
      <group ref={core} position={[0, 0.55, 0]}>
        <RoundedBox args={[0.55, 0.95, 0.55]} radius={0.06} smoothness={4}>
          <meshStandardMaterial
            color="#101410"
            metalness={0.7}
            roughness={0.22}
            emissive="#7ee787"
            emissiveIntensity={0.12}
          />
        </RoundedBox>
        <mesh position={[0, 0.55, 0]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#7ee787"
            emissive="#7ee787"
            emissiveIntensity={0.9}
            metalness={0.3}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
        <Text
          position={[0, -0.58, 0.3]}
          fontSize={0.09}
          color="#7ee787"
          anchorX="center"
          anchorY="middle"
        >
          orchestrator
        </Text>
      </group>
    </Float>
  )
}

export function OrchestratorConsole({ animate }: { animate: boolean }) {
  const stage = useRef<Group>(null)

  useFrame(({ pointer }) => {
    if (!stage.current) return
    stage.current.rotation.y = THREE.MathUtils.lerp(
      stage.current.rotation.y,
      pointer.x * 0.45,
      0.05,
    )
    stage.current.rotation.x = THREE.MathUtils.lerp(
      stage.current.rotation.x,
      -0.18 + pointer.y * -0.12,
      0.05,
    )
  })

  const modules = [
    {
      position: [-1.35, 0.2, 0.35] as [number, number, number],
      color: '#6ec8ff',
      label: 'planner',
      delay: 0.2,
    },
    {
      position: [1.3, 0.2, 0.25] as [number, number, number],
      color: '#9af0a1',
      label: 'executor',
      delay: 0.5,
    },
    {
      position: [-0.85, 0.18, -1.05] as [number, number, number],
      color: '#f0c674',
      label: 'policy gate',
      delay: 0.8,
    },
    {
      position: [0.95, 0.18, -1.0] as [number, number, number],
      color: '#c4b5fd',
      label: 'evaluator',
      delay: 1.1,
    },
  ]

  return (
    <group ref={stage} position={[0, -0.35, 0]}>
      <RoundedBox args={[4.2, 0.12, 2.6]} radius={0.05} position={[0, 0, 0]} smoothness={4}>
        <meshStandardMaterial color="#0d0d0d" metalness={0.55} roughness={0.35} />
      </RoundedBox>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.065, 0]}>
        <ringGeometry args={[0.55, 0.72, 64]} />
        <meshBasicMaterial color="#7ee787" transparent opacity={0.16} />
      </mesh>

      <CoreTower animate={animate} />

      {modules.map((m) => (
        <ConsoleModule key={m.label} {...m} animate={animate} />
      ))}

      <Cable
        a={[0.15, 0.55, 0.15]}
        b={[-1.1, 0.35, 0.35]}
        color="#6ec8ff"
        animate={animate}
        phase={0}
      />
      <Cable
        a={[0.15, 0.55, 0.1]}
        b={[1.05, 0.35, 0.25]}
        color="#9af0a1"
        animate={animate}
        phase={0.25}
      />
      <Cable
        a={[-0.1, 0.5, -0.15]}
        b={[-0.75, 0.32, -0.85]}
        color="#f0c674"
        animate={animate}
        phase={0.5}
      />
      <Cable
        a={[0.1, 0.5, -0.15]}
        b={[0.85, 0.32, -0.85]}
        color="#c4b5fd"
        animate={animate}
        phase={0.75}
      />

      <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={8} blur={2.4} far={4} />
      <Environment preset="city" environmentIntensity={0.45} />
    </group>
  )
}
