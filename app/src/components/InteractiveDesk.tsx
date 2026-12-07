import { ContactShadows, Float, Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

const BLUE = '#7eb6d9'

type Props = {
  animate: boolean
  activeId: string | null
  seated: boolean
  onSelect: (id: string) => void
  onSit: () => void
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
          <ringGeometry args={[0.38, 0.46, 48]} />
          <meshBasicMaterial color={BLUE} transparent opacity={0.65} />
        </mesh>
      ) : null}
    </group>
  )
}

export function InteractiveDesk({ animate, activeId, seated, onSelect, onSit }: Props) {
  const stage = useRef<Group>(null)
  const screenGlow = useRef<Mesh>(null)
  const keys = useRef<Group>(null)

  useFrame(({ clock, pointer }) => {
    if (!stage.current) return
    const tilt = seated ? 0.08 : 0.18
    stage.current.rotation.y = THREE.MathUtils.lerp(
      stage.current.rotation.y,
      pointer.x * tilt,
      0.05,
    )
    stage.current.rotation.x = THREE.MathUtils.lerp(
      stage.current.rotation.x,
      (seated ? -0.08 : -0.14) + pointer.y * -0.05,
      0.05,
    )

    if (animate && screenGlow.current) {
      const mat = screenGlow.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.5 + Math.sin(clock.getElapsedTime() * 1.8) * 0.12
    }

    if (animate && keys.current && (activeId === 'systems' || seated)) {
      keys.current.children.forEach((child, i) => {
        child.position.y = 0.07 + Math.max(0, Math.sin(clock.getElapsedTime() * 6 + i) * 0.012)
      })
    }
  })

  return (
    <Float
      speed={animate && !seated ? 0.45 : 0}
      floatIntensity={animate && !seated ? 0.03 : 0}
      rotationIntensity={0}
      floatingRange={[-0.02, 0.02]}
    >
      <group ref={stage} position={[0, -0.4, 0]} scale={1.15}>
        {/* Desk */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.6, 0.12, 2.0]} />
          <meshStandardMaterial color="#2a303a" metalness={0.3} roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.08, 0.9]}>
          <boxGeometry args={[3.6, 0.18, 0.12]} />
          <meshStandardMaterial color="#222830" metalness={0.25} roughness={0.55} />
        </mesh>

        {/* Chair - click to sit */}
        <group
          position={[0.15, -0.35, 1.15]}
          onClick={(e) => {
            e.stopPropagation()
            onSit()
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto'
          }}
        >
          <mesh position={[0, 0.35, 0]}>
            <boxGeometry args={[0.7, 0.08, 0.65]} />
            <meshStandardMaterial
              color={seated ? '#2a3544' : '#252c36'}
              metalness={0.25}
              roughness={0.55}
              emissive={seated ? BLUE : '#000'}
              emissiveIntensity={seated ? 0.12 : 0}
            />
          </mesh>
          <mesh position={[0, 0.7, -0.28]}>
            <boxGeometry args={[0.7, 0.7, 0.08]} />
            <meshStandardMaterial color="#252c36" metalness={0.25} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.06, 0.08, 0.35, 12]} />
            <meshStandardMaterial color="#1a1f26" metalness={0.5} roughness={0.4} />
          </mesh>
          <Text position={[0, 0.42, 0.34]} fontSize={0.06} color={BLUE} anchorX="center">
            {seated ? 'seated' : 'sit here'}
          </Text>
        </group>

        {/* Desk lamp */}
        <mesh position={[-1.35, 0.5, -0.5]}>
          <cylinderGeometry args={[0.055, 0.09, 0.07, 16]} />
          <meshStandardMaterial color="#3a4452" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[-1.35, 0.8, -0.5]}>
          <cylinderGeometry args={[0.022, 0.022, 0.5, 12]} />
          <meshStandardMaterial color="#4a5566" metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[-1.35, 1.08, -0.32]} rotation={[0.55, 0, 0]}>
          <coneGeometry args={[0.16, 0.2, 16]} />
          <meshStandardMaterial
            color="#2a323c"
            emissive={BLUE}
            emissiveIntensity={0.28}
            metalness={0.3}
            roughness={0.5}
          />
        </mesh>
        <pointLight position={[-1.25, 0.95, -0.1]} intensity={0.5} color="#cfe8f7" distance={3} />

        {/* Hardware tower */}
        <Hotspot
          id="hardware"
          active={activeId === 'hardware'}
          position={[-1.15, 0.45, -0.2]}
          onSelect={onSelect}
        >
          <mesh>
            <boxGeometry args={[0.6, 0.8, 0.75]} />
            <meshStandardMaterial
              color={activeId === 'hardware' ? '#2c3644' : '#252c36'}
              metalness={0.55}
              roughness={0.35}
              emissive={activeId === 'hardware' ? BLUE : '#000'}
              emissiveIntensity={activeId === 'hardware' ? 0.16 : 0}
            />
          </mesh>
          <mesh position={[0.31, 0.12, 0]}>
            <boxGeometry args={[0.03, 0.38, 0.48]} />
            <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.55} />
          </mesh>
          <Text position={[0, 0.52, 0.39]} fontSize={0.07} color={BLUE} anchorX="center">
            hardware
          </Text>
        </Hotspot>

        {/* Systems keyboard */}
        <Hotspot
          id="systems"
          active={activeId === 'systems'}
          position={[0.1, 0.11, 0.5]}
          onSelect={onSelect}
        >
          <mesh>
            <boxGeometry args={[1.45, 0.09, 0.5]} />
            <meshStandardMaterial
              color={activeId === 'systems' ? '#2a333f' : '#232a34'}
              metalness={0.35}
              roughness={0.5}
              emissive={activeId === 'systems' ? BLUE : '#000'}
              emissiveIntensity={activeId === 'systems' ? 0.1 : 0}
            />
          </mesh>
          <group ref={keys}>
            {[-0.5, -0.25, 0, 0.25, 0.5].map((x) => (
              <mesh key={x} position={[x, 0.07, 0]}>
                <boxGeometry args={[0.18, 0.03, 0.32]} />
                <meshStandardMaterial color="#1a2028" metalness={0.2} roughness={0.6} />
              </mesh>
            ))}
          </group>
          <Text position={[0, 0.12, 0.02]} fontSize={0.065} color="#93a0b4" anchorX="center">
            systems
          </Text>
        </Hotspot>

        {/* Agents monitor */}
        <Hotspot
          id="agents"
          active={activeId === 'agents'}
          position={[0.2, 0.68, -0.28]}
          onSelect={onSelect}
        >
          <mesh position={[0, -0.4, 0.08]}>
            <boxGeometry args={[0.38, 0.2, 0.26]} />
            <meshStandardMaterial color="#1e2430" metalness={0.45} roughness={0.4} />
          </mesh>
          <mesh>
            <boxGeometry args={[1.45, 0.92, 0.09]} />
            <meshStandardMaterial color="#171c24" metalness={0.55} roughness={0.3} />
          </mesh>
          <mesh ref={screenGlow} position={[0, 0, 0.055]}>
            <planeGeometry args={[1.28, 0.76]} />
            <meshStandardMaterial
              color="#10151c"
              emissive={BLUE}
              emissiveIntensity={0.55}
              metalness={0.1}
              roughness={0.45}
            />
          </mesh>
          <Text position={[0, 0.12, 0.065]} fontSize={0.09} color={BLUE} anchorX="center">
            agents
          </Text>
          <Text position={[0, -0.06, 0.065]} fontSize={0.05} color="#9cc9e6" anchorX="center">
            akbar@desk
          </Text>
          {seated ? (
            <Text position={[0, -0.22, 0.065]} fontSize={0.04} color="#93a0b4" anchorX="center">
              click hardware · systems · you
            </Text>
          ) : null}
        </Hotspot>

        {/* People notebook */}
        <Hotspot
          id="people"
          active={activeId === 'people'}
          position={[1.2, 0.18, 0.15]}
          onSelect={onSelect}
        >
          <mesh rotation={[0, -0.28, 0]}>
            <boxGeometry args={[0.6, 0.045, 0.8]} />
            <meshStandardMaterial
              color={activeId === 'people' ? '#2e3642' : '#282f3a'}
              metalness={0.2}
              roughness={0.6}
              emissive={activeId === 'people' ? BLUE : '#000'}
              emissiveIntensity={activeId === 'people' ? 0.1 : 0}
            />
          </mesh>
          <mesh position={[0.48, 0.2, -0.18]} rotation={[0.08, -0.15, 0]}>
            <boxGeometry args={[0.36, 0.5, 0.05]} />
            <meshStandardMaterial color="#1c222c" metalness={0.5} roughness={0.35} />
          </mesh>
          <Text position={[0, 0.12, 0.22]} fontSize={0.065} color="#93a0b4" anchorX="center">
            you
          </Text>
        </Hotspot>

        <mesh position={[-0.42, 0.16, -0.12]} rotation={[0, 0, 0.32]}>
          <cylinderGeometry args={[0.018, 0.018, 0.85, 8]} />
          <meshStandardMaterial color="#3a4452" metalness={0.4} roughness={0.5} />
        </mesh>

        <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={8} blur={2.2} far={4} />
      </group>
    </Float>
  )
}
