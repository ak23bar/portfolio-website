import { ContactShadows, Float, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

type Props = {
  animate: boolean
  activeId: string | null
  onSelect: (id: string) => void
}

function Hotspot({
  id,
  active,
  position,
  children,
  onSelect,
}: {
  id: string
  active: boolean
  position: [number, number, number]
  children: ReactNode
  onSelect: (id: string) => void
}) {
  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(id)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      {children}
      {active ? (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.55, 0.62, 48]} />
          <meshBasicMaterial color="#7ee787" transparent opacity={0.55} />
        </mesh>
      ) : null}
    </group>
  )
}

export function InteractiveDesk({ animate, activeId, onSelect }: Props) {
  const stage = useRef<Group>(null)
  const screenGlow = useRef<Mesh>(null)
  const packet = useRef<Mesh>(null)

  useFrame(({ clock, pointer }) => {
    if (!stage.current) return
    stage.current.rotation.y = THREE.MathUtils.lerp(
      stage.current.rotation.y,
      pointer.x * 0.28,
      0.05,
    )
    stage.current.rotation.x = THREE.MathUtils.lerp(
      stage.current.rotation.x,
      -0.12 + pointer.y * -0.08,
      0.05,
    )

    if (animate && screenGlow.current) {
      const mat = screenGlow.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.35 + Math.sin(clock.getElapsedTime() * 2.2) * 0.12
    }

    if (animate && packet.current) {
      const t = (clock.getElapsedTime() * 0.4) % 1
      packet.current.position.set(-0.15 + t * 0.9, 0.72 + Math.sin(t * Math.PI) * 0.08, 0.05)
    }
  })

  return (
    <Float speed={animate ? 0.8 : 0} floatIntensity={animate ? 0.08 : 0} rotationIntensity={0}>
      <group ref={stage} position={[0, -0.35, 0]}>
        {/* Desk */}
        <mesh position={[0, 0, 0]} receiveShadow>
          <boxGeometry args={[3.6, 0.1, 1.9]} />
          <meshStandardMaterial color="#121212" metalness={0.45} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.35, 0.7]}>
          <boxGeometry args={[3.2, 0.55, 0.12]} />
          <meshStandardMaterial color="#0d0d0d" metalness={0.3} roughness={0.55} />
        </mesh>

        {/* Hardware: tower / chassis */}
        <Hotspot id="hardware" active={activeId === 'hardware'} position={[-1.15, 0.42, -0.15]} onSelect={onSelect}>
          <mesh>
            <boxGeometry args={[0.55, 0.75, 0.7]} />
            <meshStandardMaterial
              color={activeId === 'hardware' ? '#1a281c' : '#181818'}
              metalness={0.55}
              roughness={0.35}
              emissive={activeId === 'hardware' ? '#7ee787' : '#000'}
              emissiveIntensity={activeId === 'hardware' ? 0.15 : 0}
            />
          </mesh>
          <mesh position={[0.28, 0.1, 0]}>
            <boxGeometry args={[0.02, 0.35, 0.45]} />
            <meshStandardMaterial color="#7ee787" emissive="#7ee787" emissiveIntensity={0.5} />
          </mesh>
          <Text position={[0, 0.5, 0.36]} fontSize={0.07} color="#7ee787" anchorX="center">
            hardware
          </Text>
        </Hotspot>

        {/* Systems: keyboard deck */}
        <Hotspot id="systems" active={activeId === 'systems'} position={[0.05, 0.1, 0.45]} onSelect={onSelect}>
          <mesh>
            <boxGeometry args={[1.35, 0.08, 0.48]} />
            <meshStandardMaterial
              color={activeId === 'systems' ? '#1a221c' : '#161616'}
              metalness={0.4}
              roughness={0.45}
              emissive={activeId === 'systems' ? '#7ee787' : '#000'}
              emissiveIntensity={activeId === 'systems' ? 0.12 : 0}
            />
          </mesh>
          <Text position={[0, 0.08, 0]} fontSize={0.065} color="#8a8a8a" anchorX="center">
            systems
          </Text>
        </Hotspot>

        {/* Agents: monitor */}
        <Hotspot id="agents" active={activeId === 'agents'} position={[0.15, 0.55, -0.25]} onSelect={onSelect}>
          <mesh position={[0, -0.28, 0.05]}>
            <boxGeometry args={[0.35, 0.2, 0.25]} />
            <meshStandardMaterial color="#141414" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh>
            <boxGeometry args={[1.35, 0.85, 0.08]} />
            <meshStandardMaterial color="#101010" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh ref={screenGlow} position={[0, 0, 0.05]}>
            <planeGeometry args={[1.2, 0.7]} />
            <meshStandardMaterial
              color="#0a120c"
              emissive="#7ee787"
              emissiveIntensity={0.4}
              metalness={0.1}
              roughness={0.5}
            />
          </mesh>
          <Text position={[0, 0.05, 0.06]} fontSize={0.09} color="#7ee787" anchorX="center" anchorY="middle">
            agents
          </Text>
          <Text position={[0, -0.12, 0.06]} fontSize={0.05} color="#9af0a1" anchorX="center">
            akbar@desk
          </Text>
          {animate ? (
            <mesh ref={packet}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial color="#7ee787" emissive="#7ee787" emissiveIntensity={1.2} toneMapped={false} />
            </mesh>
          ) : null}
        </Hotspot>

        {/* People: notebook + side terminal */}
        <Hotspot id="people" active={activeId === 'people'} position={[1.2, 0.18, 0.2]} onSelect={onSelect}>
          <mesh rotation={[0, -0.25, 0]}>
            <boxGeometry args={[0.55, 0.04, 0.7]} />
            <meshStandardMaterial
              color={activeId === 'people' ? '#1c2418' : '#1a1a14'}
              metalness={0.2}
              roughness={0.6}
              emissive={activeId === 'people' ? '#7ee787' : '#000'}
              emissiveIntensity={activeId === 'people' ? 0.1 : 0}
            />
          </mesh>
          <mesh position={[0.45, 0.2, -0.15]}>
            <boxGeometry args={[0.35, 0.45, 0.08]} />
            <meshStandardMaterial color="#151515" metalness={0.5} roughness={0.35} />
          </mesh>
          <Text position={[0, 0.12, 0.2]} fontSize={0.065} color="#8a8a8a" anchorX="center">
            people
          </Text>
        </Hotspot>

        <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={8} blur={2.4} far={4} />
      </group>
    </Float>
  )
}
