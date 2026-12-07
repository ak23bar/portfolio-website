import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { InteractiveDesk } from './InteractiveDesk'

type Props = {
  reducedMotion: boolean
  activeId: string | null
  seated: boolean
  onSelect: (id: string) => void
  onSit: () => void
}

function CameraRig({ seated, reducedMotion }: { seated: boolean; reducedMotion: boolean }) {
  const { camera } = useThree()
  const overview = useMemo(() => new THREE.Vector3(2.35, 1.85, 3.55), [])
  const seat = useMemo(() => new THREE.Vector3(0.25, 1.05, 1.85), [])
  const lookOverview = useMemo(() => new THREE.Vector3(0, 0.35, 0), [])
  const lookSeat = useMemo(() => new THREE.Vector3(0.15, 0.55, -0.2), [])
  const look = useRef(lookOverview.clone())

  useFrame(() => {
    const target = seated ? seat : overview
    const lookTarget = seated ? lookSeat : lookOverview
    const alpha = reducedMotion ? 1 : 0.06
    camera.position.lerp(target, alpha)
    look.current.lerp(lookTarget, alpha)
    camera.lookAt(look.current)
  })

  return null
}

export function HeroScene({ reducedMotion, activeId, seated, onSelect, onSit }: Props) {
  return (
    <div className="hero-canvas-inner" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [2.35, 1.85, 3.55], fov: 40, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onPointerMissed={() => onSelect('')}
      >
        <color attach="background" args={['#151920']} />
        <fog attach="fog" args={['#151920', 7, 14]} />
        <ambientLight intensity={0.42} />
        <directionalLight position={[3, 5, 2]} intensity={1.2} color="#f2f7fb" />
        <pointLight position={[-2, 2, 1.5]} intensity={0.55} color="#7eb6d9" />
        <pointLight position={[2, 1.2, -1]} intensity={0.25} color="#9cc9e6" />
        <CameraRig seated={seated} reducedMotion={reducedMotion} />
        <Suspense fallback={null}>
          <InteractiveDesk
            animate={!reducedMotion}
            activeId={activeId}
            seated={seated}
            onSelect={onSelect}
            onSit={onSit}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
