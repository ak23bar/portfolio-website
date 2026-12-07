import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { InteractiveDesk } from './InteractiveDesk'

type Props = {
  reducedMotion: boolean
  activeId: string | null
  onSelect: (id: string) => void
}

export function HeroScene({ reducedMotion, activeId, onSelect }: Props) {
  return (
    <div className="hero-canvas-inner" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [1.55, 1.45, 2.35], fov: 38, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onPointerMissed={() => onSelect('')}
      >
        <color attach="background" args={['#16181e']} />
        <fog attach="fog" args={['#16181e', 6, 12]} />
        <ambientLight intensity={0.45} />
        <directionalLight position={[3, 5, 2]} intensity={1.25} color="#fff6ea" />
        <pointLight position={[-2, 2, 1.5]} intensity={0.4} color="#7eb6d9" />
        <pointLight position={[2, 1, -1]} intensity={0.35} color="#d4a574" />
        <Suspense fallback={null}>
          <InteractiveDesk
            animate={!reducedMotion}
            activeId={activeId}
            onSelect={(id) => onSelect(id)}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
