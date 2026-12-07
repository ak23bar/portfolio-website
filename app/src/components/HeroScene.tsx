import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { LatticeSculpture } from './LatticeSculpture'

export function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [2.6, 1.9, 3.8], fov: 40, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#070807']} />
        <fog attach="fog" args={['#070807', 9, 18]} />
        <ambientLight intensity={0.38} />
        <directionalLight position={[4, 5, 3]} intensity={1.4} color="#f4fff6" />
        <pointLight position={[-3, 2, 2]} intensity={0.45} color="#8fd4ff" />
        <pointLight position={[1.5, 1, -2]} intensity={0.5} color="#7ee787" />
        <Suspense fallback={null}>
          <LatticeSculpture animate={!reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}
