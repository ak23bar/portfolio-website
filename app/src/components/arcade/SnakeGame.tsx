import { useEffect, useRef } from 'react'

const HS_KEY = 'akaman-arcade-snake-hs'
const CELL = 16

type Props = { active: boolean }

export function SnakeGame({ active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let dpr = 1
    let cols = 0
    let rows = 0
    let tickAcc = 0
    let stepMs = 110
    let last = performance.now()
    let alive = true
    let started = false
    let score = 0
    let high = Number(localStorage.getItem(HS_KEY) || 0)
    let dir: [number, number] = [1, 0]
    let pending: [number, number] | null = null
    let snake: Array<[number, number]> = []
    let food: [number, number] = [0, 0]

    const placeFood = () => {
      for (let i = 0; i < 200; i++) {
        const x = Math.floor(Math.random() * cols)
        const y = Math.floor(Math.random() * rows)
        if (!snake.some(([sx, sy]) => sx === x && sy === y)) {
          food = [x, y]
          return
        }
      }
      food = [0, 0]
    }

    const reset = () => {
      snake = [
        [Math.floor(cols / 2) - 1, Math.floor(rows / 2)],
        [Math.floor(cols / 2), Math.floor(rows / 2)],
      ]
      dir = [1, 0]
      pending = null
      score = 0
      stepMs = 110
      alive = true
      started = false
      placeFood()
    }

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
      cols = Math.max(12, Math.floor(w / CELL))
      rows = Math.max(8, Math.floor(h / CELL))
      reset()
    }

    const setDir = (nx: number, ny: number) => {
      if (!alive && started) {
        reset()
        started = true
        return
      }
      started = true
      const [dx, dy] = dir
      if (nx === -dx && ny === -dy) return
      pending = [nx, ny]
    }

    const onKey = (e: KeyboardEvent) => {
      const k = e.key
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(k)) {
        e.preventDefault()
      }
      if (k === 'ArrowUp' || k === 'w' || k === 'W') setDir(0, -1)
      if (k === 'ArrowDown' || k === 's' || k === 'S') setDir(0, 1)
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') setDir(-1, 0)
      if (k === 'ArrowRight' || k === 'd' || k === 'D') setDir(1, 0)
      if (k === ' ' && !alive) {
        e.preventDefault()
        reset()
        started = true
      }
    }

    let touchStart: { x: number; y: number } | null = null
    const onTouchStart = (e: TouchEvent) => {
      const t = e.changedTouches[0]
      touchStart = { x: t.clientX, y: t.clientY }
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (!touchStart) return
      const t = e.changedTouches[0]
      const dx = t.clientX - touchStart.x
      const dy = t.clientY - touchStart.y
      touchStart = null
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
        if (!alive) {
          reset()
          started = true
        }
        return
      }
      if (Math.abs(dx) > Math.abs(dy)) setDir(dx > 0 ? 1 : -1, 0)
      else setDir(0, dy > 0 ? 1 : -1)
    }

    const step = () => {
      if (pending) {
        dir = pending
        pending = null
      }
      const head = snake[snake.length - 1]
      const next: [number, number] = [head[0] + dir[0], head[1] + dir[1]]
      if (next[0] < 0 || next[1] < 0 || next[0] >= cols || next[1] >= rows) {
        alive = false
        high = Math.max(high, score)
        localStorage.setItem(HS_KEY, String(high))
        return
      }
      if (snake.some(([x, y]) => x === next[0] && y === next[1])) {
        alive = false
        high = Math.max(high, score)
        localStorage.setItem(HS_KEY, String(high))
        return
      }
      snake.push(next)
      if (next[0] === food[0] && next[1] === food[1]) {
        score += 1
        stepMs = Math.max(70, 110 - score * 2)
        placeFood()
      } else {
        snake.shift()
      }
    }

    const draw = (now: number) => {
      const dt = now - last
      last = now
      const w = canvas.width / dpr
      const h = canvas.height / dpr

      if (started && alive) {
        tickAcc += dt
        while (tickAcc >= stepMs) {
          tickAcc -= stepMs
          step()
        }
      }

      ctx.fillStyle = '#12151a'
      ctx.fillRect(0, 0, w, h)

      const ox = (w - cols * CELL) / 2
      const oy = (h - rows * CELL) / 2

      ctx.fillStyle = '#1a2029'
      ctx.fillRect(ox, oy, cols * CELL, rows * CELL)

      ctx.fillStyle = '#7eb6d9'
      ctx.fillRect(ox + food[0] * CELL + 3, oy + food[1] * CELL + 3, CELL - 6, CELL - 6)

      snake.forEach(([x, y], i) => {
        ctx.fillStyle = i === snake.length - 1 ? '#9cc9e6' : '#5f93b5'
        ctx.fillRect(ox + x * CELL + 1, oy + y * CELL + 1, CELL - 2, CELL - 2)
      })

      ctx.fillStyle = '#eef2f7'
      ctx.font = '600 13px "Fira Code", ui-monospace, monospace'
      ctx.fillText(`score ${score}`, 12, 22)
      ctx.fillStyle = '#93a0b4'
      ctx.fillText(`best ${high}`, 12, 40)

      ctx.font = '12px "Fira Code", ui-monospace, monospace'
      if (!started) {
        ctx.fillText('arrows / swipe to trace', w / 2 - 78, h / 2)
      } else if (!alive) {
        ctx.fillStyle = '#eef2f7'
        ctx.fillText('trace broken — tap to retry', w / 2 - 88, h / 2)
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', onKey)
    const onPointer = () => {
      if (!alive) {
        reset()
        started = true
      } else if (!started) started = true
    }
    canvas.addEventListener('touchstart', onTouchStart, { passive: true })
    canvas.addEventListener('touchend', onTouchEnd, { passive: true })
    canvas.addEventListener('pointerdown', onPointer)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKey)
      canvas.removeEventListener('touchstart', onTouchStart)
      canvas.removeEventListener('touchend', onTouchEnd)
      canvas.removeEventListener('pointerdown', onPointer)
    }
  }, [active])

  return <canvas ref={canvasRef} className="arcade-canvas" aria-label="Trace Snake mini-game" />
}
