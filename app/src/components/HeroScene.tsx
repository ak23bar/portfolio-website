import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { OrchestratorConsole } from './OrchestratorConsole'

export function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [3.2, 2.6, 4.6], fov: 40, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#070807']} />
        <fog attach="fog" args={['#070807', 10, 20]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 2]} intensity={1.55} color="#f4fff6" />
        <pointLight position={[-3, 2, 2]} intensity={0.7} color="#6ec8ff" />
        <pointLight position={[2, 1.5, -2]} intensity={0.55} color="#7ee787" />
        <Suspense fallback={null}>
          <OrchestratorConsole animate={!reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}
