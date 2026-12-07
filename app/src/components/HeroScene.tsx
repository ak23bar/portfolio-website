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
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [2.4, 2.0, 3.6], fov: 40, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onPointerMissed={() => onSelect('')}
      >
        <color attach="background" args={['#070807']} />
        <fog attach="fog" args={['#070807', 8, 16]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 3]} intensity={1.35} color="#f4fff6" />
        <pointLight position={[-2.5, 2, 2]} intensity={0.45} color="#8fd4ff" />
        <pointLight position={[2, 1.2, -1.5]} intensity={0.5} color="#7ee787" />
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
