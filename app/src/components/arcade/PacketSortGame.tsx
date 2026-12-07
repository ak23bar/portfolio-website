import { useEffect, useRef } from 'react'

const HS_KEY = 'akaman-arcade-packets-hs'
const KINDS = ['TCP', 'UDP', 'RPC', 'AGT'] as const
type Kind = (typeof KINDS)[number]

type Props = { active: boolean }

export function PacketSortGame({ active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let dpr = 1
    let w = 0
    let h = 0
    let score = 0
    let lives = 3
    let high = Number(localStorage.getItem(HS_KEY) || 0)
    let over = false
    let spawnAcc = 0
    let last = performance.now()
    let speed = 1.35

    type Pkt = { x: number; y: number; kind: Kind; lane: number }
    const packets: Pkt[] = []
    const laneOf = (k: Kind) => KINDS.indexOf(k)

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(280, parent.clientWidth)
      h = Math.max(180, parent.clientHeight)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const spawn = () => {
      const kind = KINDS[Math.floor(Math.random() * KINDS.length)]
      const lane = Math.floor(Math.random() * 4)
      packets.push({ x: (lane + 0.5) * (w / 4), y: -18, kind, lane })
    }

    const shift = (dir: -1 | 1) => {
      if (over || !packets.length) return
      const p = packets[0]
      p.lane = (p.lane + dir + 4) % 4
      p.x = (p.lane + 0.5) * (w / 4)
    }

    const restart = () => {
      score = 0
      lives = 3
      over = false
      speed = 1.35
      packets.length = 0
      spawnAcc = 0
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault()
        shift(-1)
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault()
        shift(1)
      }
      if ((e.key === ' ' || e.key === 'Enter') && over) {
        e.preventDefault()
        restart()
      }
    }

    const onPointer = (e: PointerEvent) => {
      if (over) {
        restart()
        return
      }
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      shift(x < rect.width / 2 ? -1 : 1)
    }

    const tick = (now: number) => {
      const dt = Math.min(32, now - last)
      last = now

      ctx.fillStyle = '#12151a'
      ctx.fillRect(0, 0, w, h)

      const laneW = w / 4
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? '#151a22' : '#12151a'
        ctx.fillRect(i * laneW, 0, laneW, h)
        ctx.fillStyle = '#7eb6d9'
        ctx.font = '600 11px "Fira Code", ui-monospace, monospace'
        ctx.fillText(KINDS[i], i * laneW + 10, h - 14)
        ctx.strokeStyle = '#2c3442'
        ctx.beginPath()
        ctx.moveTo((i + 1) * laneW, 0)
        ctx.lineTo((i + 1) * laneW, h)
        ctx.stroke()
      }

      if (!over) {
        spawnAcc += dt
        const every = Math.max(420, 900 - score * 8)
        if (spawnAcc >= every) {
          spawnAcc = 0
          spawn()
        }
        speed = 1.35 + score * 0.03

        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i]
          p.y += speed * (dt / 16)
          if (p.y >= h - 36) {
            if (p.lane === laneOf(p.kind)) {
              score += 1
            } else {
              lives -= 1
              if (lives <= 0) {
                over = true
                high = Math.max(high, score)
                localStorage.setItem(HS_KEY, String(high))
              }
            }
            packets.splice(i, 1)
          }
        }
      }

      for (const p of packets) {
        ctx.fillStyle = p.lane === laneOf(p.kind) ? '#9cc9e6' : '#93a0b4'
        ctx.fillRect(p.x - 22, p.y - 12, 44, 24)
        ctx.fillStyle = '#12151a'
        ctx.font = '700 11px "Fira Code", ui-monospace, monospace'
        ctx.fillText(p.kind, p.x - 12, p.y + 4)
      }

      ctx.fillStyle = '#eef2f7'
      ctx.font = '600 13px "Fira Code", ui-monospace, monospace'
      ctx.fillText(`routed ${score}`, 12, 22)
      ctx.fillStyle = '#93a0b4'
      ctx.fillText(`buf ${lives} · best ${high}`, 12, 40)
      ctx.fillText('← → move lead packet', 12, 58)

      if (over) {
        ctx.fillStyle = '#eef2f7'
        ctx.fillText('buffer overflow · tap to retry', w / 2 - 100, h / 2)
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', onKey)
    canvas.addEventListener('pointerdown', onPointer)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKey)
      canvas.removeEventListener('pointerdown', onPointer)
    }
  }, [active])

  return <canvas ref={canvasRef} className="arcade-canvas" aria-label="Packet Sort mini-game" />
}
