import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { StackSculpture } from './StackSculpture'

export function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [2.8, 1.6, 4.2], fov: 40, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#070807']} />
        <fog attach="fog" args={['#070807', 9, 18]} />
        <ambientLight intensity={0.36} />
        <directionalLight position={[4, 5, 3]} intensity={1.35} color="#f4fff6" />
        <pointLight position={[-3, 2, 2]} intensity={0.4} color="#8fd4ff" />
        <pointLight position={[1.5, 0.5, -2]} intensity={0.55} color="#7ee787" />
        <Suspense fallback={null}>
          <StackSculpture animate={!reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}
