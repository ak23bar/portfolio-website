import { useEffect, useRef } from 'react'

const HS_KEY = 'akaman-arcade-runner-hs'

type Props = {
  active: boolean
}

export function RunnerGame({ active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let running = false
    let dead = false
    let score = 0
    let high = Number(localStorage.getItem(HS_KEY) || 0)
    let speed = 4.2
    let spawn = 0
    let groundY = 0
    let dpr = 1

    const player = { x: 56, y: 0, w: 22, h: 28, vy: 0, onGround: true }
    type Obs = { x: number; w: number; h: number }
    const obstacles: Obs[] = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(280, parent.clientWidth)
      const h = Math.max(160, parent.clientHeight)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      groundY = h - 36
      if (player.onGround) player.y = groundY - player.h
    }

    const jump = () => {
      if (dead) {
        score = 0
        speed = 4.2
        spawn = 0
        obstacles.length = 0
        player.vy = 0
        player.onGround = true
        player.y = groundY - player.h
        dead = false
        running = true
        return
      }
      if (!running) {
        running = true
        return
      }
      if (player.onGround) {
        player.vy = -9.8
        player.onGround = false
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        jump()
      }
    }
    const onPointer = (e: Event) => {
      e.preventDefault()
      jump()
    }

    const tick = () => {
      const w = canvas.width / dpr
      const h = canvas.height / dpr

      ctx.fillStyle = '#12151a'
      ctx.fillRect(0, 0, w, h)

      // soft horizon
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, 'rgba(126,182,217,0.08)')
      g.addColorStop(1, 'rgba(18,21,26,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      // ground line
      ctx.strokeStyle = '#2c3442'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, groundY + 1)
      ctx.lineTo(w, groundY + 1)
      ctx.stroke()

      if (running && !dead) {
        score += 0.12
        speed = 4.2 + score * 0.015
        spawn -= 1
        if (spawn <= 0) {
          const tall = Math.random() > 0.55
          obstacles.push({
            x: w + 10,
            w: tall ? 16 + Math.random() * 10 : 22 + Math.random() * 18,
            h: tall ? 34 + Math.random() * 18 : 18 + Math.random() * 10,
          })
          spawn = 55 + Math.random() * 55 - Math.min(25, score * 0.2)
        }

        player.vy += 0.55
        player.y += player.vy
        if (player.y >= groundY - player.h) {
          player.y = groundY - player.h
          player.vy = 0
          player.onGround = true
        }

        for (let i = obstacles.length - 1; i >= 0; i--) {
          const o = obstacles[i]
          o.x -= speed
          if (o.x + o.w < -20) obstacles.splice(i, 1)
          const px = player.x
          const py = player.y
          if (
            px < o.x + o.w - 4 &&
            px + player.w > o.x + 4 &&
            py < groundY - 2 &&
            py + player.h > groundY - o.h
          ) {
            dead = true
            running = false
            high = Math.max(high, Math.floor(score))
            localStorage.setItem(HS_KEY, String(high))
          }
        }
      }

      // player
      ctx.fillStyle = '#7eb6d9'
      ctx.fillRect(player.x, player.y, player.w, player.h)
      ctx.fillStyle = '#9cc9e6'
      ctx.fillRect(player.x + 4, player.y + 6, 8, 6)

      // obstacles
      ctx.fillStyle = '#445066'
      for (const o of obstacles) {
        ctx.fillRect(o.x, groundY - o.h, o.w, o.h)
        ctx.fillStyle = '#93a0b4'
        ctx.fillRect(o.x + 2, groundY - o.h + 2, Math.max(2, o.w - 4), 4)
        ctx.fillStyle = '#445066'
      }

      // HUD
      ctx.fillStyle = '#eef2f7'
      ctx.font = '600 13px "Fira Code", ui-monospace, monospace'
      ctx.fillText(`score ${Math.floor(score)}`, 12, 22)
      ctx.fillStyle = '#93a0b4'
      ctx.fillText(`best ${high}`, 12, 40)

      ctx.fillStyle = '#93a0b4'
      ctx.font = '12px "Fira Code", ui-monospace, monospace'
      if (!running && !dead) {
        ctx.fillText('Space / tap to run', w / 2 - 70, h / 2)
      } else if (dead) {
        ctx.fillStyle = '#eef2f7'
        ctx.fillText('signal lost · tap to retry', w / 2 - 90, h / 2)
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    player.y = groundY - player.h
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

  return <canvas ref={canvasRef} className="arcade-canvas" aria-label="Signal Run mini-game" />
}
