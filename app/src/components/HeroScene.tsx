import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html, Line } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import type { Group, Mesh } from 'three'
import * as THREE from 'three'

type NodeDef = {
  id: string
  label: string
  role: 'root' | 'agent' | 'tool' | 'gate'
  position: [number, number, number]
  parent?: string
}

/** Agentic orchestration graph — Akbar as orchestrator, branches like SAGE. */
const NODES: NodeDef[] = [
  { id: 'root', label: 'you', role: 'root', position: [0, 1.15, 0] },
  { id: 'plan', label: 'planner', role: 'agent', position: [-1.4, 0.25, 0.12], parent: 'root' },
  { id: 'act', label: 'executor', role: 'agent', position: [0, 0.15, 0.18], parent: 'root' },
  { id: 'eval', label: 'evaluator', role: 'agent', position: [1.4, 0.25, -0.05], parent: 'root' },
  { id: 'mcp', label: 'mcp tools', role: 'tool', position: [-1.95, -0.85, 0.22], parent: 'plan' },
  { id: 'policy', label: 'policy', role: 'gate', position: [-0.4, -0.75, 0.08], parent: 'act' },
  { id: 'approve', label: 'human ok', role: 'gate', position: [0.55, -0.95, 0.12], parent: 'act' },
  { id: 'score', label: 'score', role: 'tool', position: [1.85, -0.8, 0], parent: 'eval' },
]

const ROLE_COLOR: Record<NodeDef['role'], string> = {
  root: '#7ee787',
  agent: '#9af0a1',
  tool: '#6ec8ff',
  gate: '#f0c674',
}

function nodeMap() {
  return Object.fromEntries(NODES.map((n) => [n.id, n]))
}

function EdgeBeams({ animate }: { animate: boolean }) {
  const map = useMemo(() => nodeMap(), [])
  const pulses = useRef<Mesh[]>([])

  const edges = useMemo(
    () =>
      NODES.filter((n) => n.parent).map((n) => {
        const parent = map[n.parent!]
        const a = new THREE.Vector3(...parent.position)
        const b = new THREE.Vector3(...n.position)
        const mid = a.clone().lerp(b, 0.5)
        mid.z += 0.25
        return { id: `${parent.id}-${n.id}`, points: [a, mid, b], color: ROLE_COLOR[n.role] }
      }),
    [map],
  )

  useFrame(({ clock }) => {
    if (!animate) return
    const t = clock.getElapsedTime()
    pulses.current.forEach((mesh, i) => {
      if (!mesh) return
      const edge = edges[i]
      if (!edge) return
      const [a, mid, b] = edge.points
      const u = (t * 0.35 + i * 0.17) % 1
      // Quadratic bezier along the edge
      const p = a
        .clone()
        .multiplyScalar((1 - u) * (1 - u))
        .add(mid.clone().multiplyScalar(2 * (1 - u) * u))
        .add(b.clone().multiplyScalar(u * u))
      mesh.position.copy(p)
      const mat = mesh.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.6 + Math.sin(t * 4 + i) * 0.35
    })
  })

  return (
    <group>
      {edges.map((edge) => (
        <Line
          key={edge.id}
          points={edge.points}
          color={edge.color}
          lineWidth={1.25}
          transparent
          opacity={0.55}
        />
      ))}
      {edges.map((edge, i) => (
        <mesh
          key={`pulse-${edge.id}`}
          ref={(el) => {
            if (el) pulses.current[i] = el
          }}
        >
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial
            color={edge.color}
            emissive={edge.color}
            emissiveIntensity={0.8}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function GraphNodes({ animate }: { animate: boolean }) {
  return (
    <>
      {NODES.map((node) => {
        const color = ROLE_COLOR[node.role]
        const scale = node.role === 'root' ? 0.22 : node.role === 'agent' ? 0.14 : 0.11
        return (
          <Float
            key={node.id}
            speed={animate ? (node.role === 'root' ? 1.4 : 1.1) : 0}
            floatIntensity={animate ? (node.role === 'root' ? 0.25 : 0.12) : 0}
            rotationIntensity={0}
          >
            <group position={node.position}>
              <mesh>
                <sphereGeometry args={[scale, 28, 28]} />
                <meshStandardMaterial
                  color="#101010"
                  emissive={color}
                  emissiveIntensity={node.role === 'root' ? 0.85 : 0.45}
                  metalness={0.55}
                  roughness={0.25}
                />
              </mesh>
              {node.role === 'root' && (
                <mesh>
                  <ringGeometry args={[scale * 1.35, scale * 1.55, 48]} />
                  <meshBasicMaterial color={color} transparent opacity={0.55} side={THREE.DoubleSide} />
                </mesh>
              )}
              <Html
                center
                distanceFactor={6.5}
                style={{
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                  fontFamily: '"Fira Code", monospace',
                  fontSize: '11px',
                  letterSpacing: '0.04em',
                  color: color,
                  textTransform: 'lowercase',
                  opacity: 0.95,
                  transform: 'translateY(18px)',
                }}
              >
                {node.label}
              </Html>
            </group>
          </Float>
        )
      })}
    </>
  )
}

function OrchestrationGraph({ animate }: { animate: boolean }) {
  const root = useRef<Group>(null)

  useFrame(({ clock, pointer }) => {
    if (!root.current) return
    const t = clock.getElapsedTime()
    const baseY = animate ? Math.sin(t * 0.35) * 0.04 : 0
    root.current.rotation.y = THREE.MathUtils.lerp(
      root.current.rotation.y,
      pointer.x * 0.35,
      0.04,
    )
    root.current.rotation.x = THREE.MathUtils.lerp(
      root.current.rotation.x,
      -pointer.y * 0.15,
      0.04,
    )
    root.current.position.y = baseY
  })

  return (
    <group ref={root}>
      <EdgeBeams animate={animate} />
      <GraphNodes animate={animate} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.15, 0]}>
        <circleGeometry args={[2.4, 64]} />
        <meshBasicMaterial color="#7ee787" transparent opacity={0.04} />
      </mesh>
    </group>
  )
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.28} />
      <directionalLight position={[3.5, 4, 2]} intensity={1.15} color="#f4fff6" />
      <pointLight position={[0, 2, 2]} intensity={0.9} color="#7ee787" />
      <pointLight position={[-2, 0, 2]} intensity={0.45} color="#6ec8ff" />
      <pointLight position={[2, -0.5, 1.5]} intensity={0.35} color="#f0c674" />
    </>
  )
}

export function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.05, 5.1], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#070807']} />
        <fog attach="fog" args={['#070807', 5.5, 11]} />
        <Suspense fallback={null}>
          <Lights />
          <OrchestrationGraph animate={!reducedMotion} />
        </Suspense>
      </Canvas>
      <div className="hero-canvas-caption mono">
        <span>agentic orchestration</span>
        <span className="hero-canvas-caption-sub">planner · executor · evaluator · policy</span>
      </div>
    </div>
  )
}
