import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { InteractiveDesk } from './InteractiveDesk'

type Props = {
  reducedMotion: boolean
  activeId: string | null
  seated: boolean
  onSelect: (id: string) => void
  onSit: () => void
  onReady?: () => void
  resizeNonce?: number
}

function CameraRig({
  seated,
  reducedMotion,
}: {
  seated: boolean
  reducedMotion: boolean
}) {
  const { camera } = useThree()
  const overview = useMemo(() => new THREE.Vector3(2.35, 1.85, 3.55), [])
  const seat = useMemo(() => new THREE.Vector3(0.25, 1.05, 1.85), [])
  const lookOverview = useMemo(() => new THREE.Vector3(0, 0.35, 0), [])
  const lookSeat = useMemo(() => new THREE.Vector3(0.15, 0.55, -0.2), [])
  const look = useRef(lookOverview.clone())
  const prevSeated = useRef(seated)

  useFrame(() => {
    const target = seated ? seat : overview
    const lookTarget = seated ? lookSeat : lookOverview
    const snapped = reducedMotion || prevSeated.current !== seated
    prevSeated.current = seated
    const alpha = snapped ? 1 : 0.08
    camera.position.lerp(target, alpha)
    look.current.lerp(lookTarget, alpha)
    camera.lookAt(look.current)
  })

  return null
}

function ResizeKick({ nonce }: { nonce: number }) {
  const { gl } = useThree()
  useEffect(() => {
    const canvas = gl.domElement
    const parent = canvas.parentElement
    if (!parent) return
    // Force R3F size sync after CSS / native fullscreen changes.
    window.dispatchEvent(new Event('resize'))
    const ro = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = parent
      if (w > 0 && h > 0) gl.setSize(w, h, false)
    })
    ro.observe(parent)
    return () => ro.disconnect()
  }, [gl, nonce])
  return null
}

export function HeroScene({
  reducedMotion,
  activeId,
  seated,
  onSelect,
  onSit,
  onReady,
  resizeNonce = 0,
}: Props) {
  return (
    <div className="hero-canvas-inner">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [2.35, 1.85, 3.55], fov: 40, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        style={{ width: '100%', height: '100%', display: 'block' }}
        onCreated={({ gl }) => {
          gl.setClearColor('#151920')
          // Wait two frames so the first desk draw is on screen before fade.
          requestAnimationFrame(() => {
            requestAnimationFrame(() => onReady?.())
          })
        }}
        onPointerMissed={() => onSelect('')}
      >
        <color attach="background" args={['#151920']} />
        <fog attach="fog" args={['#151920', 8, 16]} />
        <ambientLight intensity={0.42} />
        <directionalLight position={[3, 5, 2]} intensity={1.15} color="#f2f7fb" />
        <pointLight position={[-2, 2, 1.5]} intensity={0.45} color="#7eb6d9" />
        <ResizeKick nonce={resizeNonce} />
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
