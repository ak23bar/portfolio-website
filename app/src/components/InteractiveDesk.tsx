import { ContactShadows, Float, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

const ACCENT = '#d4a574'
const COOL = '#7eb6d9'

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
        <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.5, 48]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.7} />
        </mesh>
      ) : null}
    </group>
  )
}

export function InteractiveDesk({ animate, activeId, onSelect }: Props) {
  const stage = useRef<Group>(null)
  const screenGlow = useRef<Mesh>(null)

  useFrame(({ clock, pointer }) => {
    if (!stage.current) return
    stage.current.rotation.y = THREE.MathUtils.lerp(
      stage.current.rotation.y,
      pointer.x * 0.22,
      0.05,
    )
    stage.current.rotation.x = THREE.MathUtils.lerp(
      stage.current.rotation.x,
      -0.18 + pointer.y * -0.06,
      0.05,
    )

    if (animate && screenGlow.current) {
      const mat = screenGlow.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.45 + Math.sin(clock.getElapsedTime() * 1.8) * 0.1
    }
  })

  return (
    <Float speed={animate ? 0.7 : 0} floatIntensity={animate ? 0.06 : 0} rotationIntensity={0}>
      <group ref={stage} position={[0, -0.55, 0]} scale={1.35}>
        {/* Desk top */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.8, 0.12, 2.1]} />
          <meshStandardMaterial color="#2a241c" metalness={0.25} roughness={0.55} />
        </mesh>
        {/* Desk edge */}
        <mesh position={[0, -0.08, 0.95]}>
          <boxGeometry args={[3.8, 0.2, 0.14]} />
          <meshStandardMaterial color="#1f1a14" metalness={0.2} roughness={0.6} />
        </mesh>

        {/* Lamp */}
        <mesh position={[-1.45, 0.55, -0.55]}>
          <cylinderGeometry args={[0.06, 0.1, 0.08, 16]} />
          <meshStandardMaterial color="#3a342c" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[-1.45, 0.85, -0.55]}>
          <cylinderGeometry args={[0.025, 0.025, 0.55, 12]} />
          <meshStandardMaterial color="#4a4338" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[-1.45, 1.15, -0.35]} rotation={[0.6, 0, 0]}>
          <coneGeometry args={[0.18, 0.22, 16]} />
          <meshStandardMaterial
            color="#2a2620"
            emissive={ACCENT}
            emissiveIntensity={0.35}
            metalness={0.3}
            roughness={0.5}
          />
        </mesh>
        <pointLight position={[-1.35, 1.0, -0.15]} intensity={0.55} color="#f0d2a8" distance={3} />

        {/* Mug */}
        <mesh position={[1.35, 0.18, 0.55]}>
          <cylinderGeometry args={[0.1, 0.09, 0.22, 20]} />
          <meshStandardMaterial color="#3d4550" metalness={0.15} roughness={0.7} />
        </mesh>

        {/* Hardware tower */}
        <Hotspot
          id="hardware"
          active={activeId === 'hardware'}
          position={[-1.2, 0.48, -0.2]}
          onSelect={onSelect}
        >
          <mesh>
            <boxGeometry args={[0.65, 0.85, 0.8]} />
            <meshStandardMaterial
              color={activeId === 'hardware' ? '#2c3340' : '#252a33'}
              metalness={0.55}
              roughness={0.35}
              emissive={activeId === 'hardware' ? ACCENT : '#000'}
              emissiveIntensity={activeId === 'hardware' ? 0.18 : 0}
            />
          </mesh>
          <mesh position={[0.33, 0.15, 0]}>
            <boxGeometry args={[0.03, 0.4, 0.5]} />
            <meshStandardMaterial color={COOL} emissive={COOL} emissiveIntensity={0.55} />
          </mesh>
          <mesh position={[0.33, -0.2, 0.15]}>
            <boxGeometry args={[0.03, 0.08, 0.12]} />
            <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.7} />
          </mesh>
          <Text position={[0, 0.55, 0.41]} fontSize={0.08} color={ACCENT} anchorX="center">
            hardware
          </Text>
        </Hotspot>

        {/* Systems keyboard */}
        <Hotspot
          id="systems"
          active={activeId === 'systems'}
          position={[0.1, 0.12, 0.55]}
          onSelect={onSelect}
        >
          <mesh>
            <boxGeometry args={[1.55, 0.1, 0.55]} />
            <meshStandardMaterial
              color={activeId === 'systems' ? '#2a3038' : '#232830'}
              metalness={0.35}
              roughness={0.5}
              emissive={activeId === 'systems' ? ACCENT : '#000'}
              emissiveIntensity={activeId === 'systems' ? 0.12 : 0}
            />
          </mesh>
          {/* keycaps suggestion */}
          {[-0.45, -0.15, 0.15, 0.45].map((x) => (
            <mesh key={x} position={[x, 0.07, 0]}>
              <boxGeometry args={[0.22, 0.03, 0.35]} />
              <meshStandardMaterial color="#1a1e24" metalness={0.2} roughness={0.6} />
            </mesh>
          ))}
          <Text position={[0, 0.12, 0.02]} fontSize={0.07} color="#9aa3b2" anchorX="center">
            systems
          </Text>
        </Hotspot>

        {/* Agents monitor */}
        <Hotspot
          id="agents"
          active={activeId === 'agents'}
          position={[0.2, 0.72, -0.3]}
          onSelect={onSelect}
        >
          <mesh position={[0, -0.42, 0.08]}>
            <boxGeometry args={[0.4, 0.22, 0.28]} />
            <meshStandardMaterial color="#1e2228" metalness={0.45} roughness={0.4} />
          </mesh>
          <mesh>
            <boxGeometry args={[1.55, 0.98, 0.1]} />
            <meshStandardMaterial color="#181b20" metalness={0.55} roughness={0.3} />
          </mesh>
          <mesh ref={screenGlow} position={[0, 0, 0.06]}>
            <planeGeometry args={[1.38, 0.82]} />
            <meshStandardMaterial
              color="#12161c"
              emissive={COOL}
              emissiveIntensity={0.5}
              metalness={0.1}
              roughness={0.45}
            />
          </mesh>
          <Text position={[0, 0.12, 0.07]} fontSize={0.1} color={ACCENT} anchorX="center">
            agents
          </Text>
          <Text position={[0, -0.08, 0.07]} fontSize={0.055} color={COOL} anchorX="center">
            akbar@desk
          </Text>
          <Text position={[0, -0.22, 0.07]} fontSize={0.045} color="#9aa3b2" anchorX="center">
            click layers to explore
          </Text>
        </Hotspot>

        {/* People notebook + tablet */}
        <Hotspot
          id="people"
          active={activeId === 'people'}
          position={[1.25, 0.2, 0.15]}
          onSelect={onSelect}
        >
          <mesh rotation={[0, -0.3, 0]}>
            <boxGeometry args={[0.65, 0.05, 0.85]} />
            <meshStandardMaterial
              color={activeId === 'people' ? '#3a3428' : '#322c22'}
              metalness={0.15}
              roughness={0.65}
              emissive={activeId === 'people' ? ACCENT : '#000'}
              emissiveIntensity={activeId === 'people' ? 0.1 : 0}
            />
          </mesh>
          <mesh position={[0.5, 0.22, -0.2]} rotation={[0.1, -0.2, 0]}>
            <boxGeometry args={[0.4, 0.55, 0.06]} />
            <meshStandardMaterial color="#1c222a" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0.5, 0.22, -0.16]}>
            <planeGeometry args={[0.32, 0.45]} />
            <meshStandardMaterial color="#151920" emissive={COOL} emissiveIntensity={0.2} />
          </mesh>
          <Text position={[0, 0.14, 0.25]} fontSize={0.07} color="#9aa3b2" anchorX="center">
            people
          </Text>
        </Hotspot>

        {/* Cable between tower and monitor (solid, not a floating dot) */}
        <mesh position={[-0.45, 0.18, -0.15]} rotation={[0, 0, 0.35]}>
          <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
          <meshStandardMaterial color="#3a3f48" metalness={0.4} roughness={0.5} />
        </mesh>

        <ContactShadows position={[0, 0.01, 0]} opacity={0.55} scale={9} blur={2.2} far={4} />
      </group>
    </Float>
  )
}
