import { useEffect, useRef } from 'react'

const HS_KEY = 'akaman-arcade-cache-hs'
const LINES = 6
const WAYS = 4

type Props = { active: boolean }

export function CacheHitGame({ active }: Props) {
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
    let misses = 0
    let high = Number(localStorage.getItem(HS_KEY) || 0)
    let over = false
    let cursor = 0
    let last = performance.now()
    let nextIn = 900
    let acc = 0
    let target = 0

    // cache[line][way] = tag or -1
    const cache: number[][] = Array.from({ length: LINES }, () => Array(WAYS).fill(-1))
    const lru: number[][] = Array.from({ length: LINES }, () => Array(WAYS).fill(0))
    let clock = 1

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

    const reset = () => {
      score = 0
      misses = 0
      over = false
      cursor = 0
      nextIn = 900
      acc = 0
      for (let i = 0; i < LINES; i++) {
        cache[i].fill(-1)
        lru[i].fill(0)
      }
      issue()
    }

    const issue = () => {
      // Bias toward recent lines so hits are possible
      if (Math.random() < 0.55 && score > 0) {
        const warm = Math.floor(Math.random() * Math.min(8, score + 2))
        target = warm % (LINES * 3)
      } else {
        target = Math.floor(Math.random() * 24)
      }
      cursor = Math.floor(LINES / 2)
    }

    const lineOf = (addr: number) => addr % LINES
    const tagOf = (addr: number) => Math.floor(addr / LINES)

    const access = () => {
      if (over) return
      const line = cursor
      const want = lineOf(target)
      const tag = tagOf(target)
      if (line !== want) {
        misses += 1
      } else {
        const ways = cache[line]
        const hitAt = ways.findIndex((t) => t === tag)
        if (hitAt >= 0) {
          score += 2
          lru[line][hitAt] = clock++
        } else {
          // miss but correct set: install
          let slot = ways.findIndex((t) => t < 0)
          if (slot < 0) {
            let oldest = 0
            for (let i = 1; i < WAYS; i++) if (lru[line][i] < lru[line][oldest]) oldest = i
            slot = oldest
          }
          ways[slot] = tag
          lru[line][slot] = clock++
          score += 1
          misses += 1
        }
      }
      if (misses >= 8) {
        over = true
        high = Math.max(high, score)
        localStorage.setItem(HS_KEY, String(high))
        return
      }
      nextIn = Math.max(480, 900 - score * 12)
      issue()
      acc = 0
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        cursor = (cursor - 1 + LINES) % LINES
      }
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault()
        cursor = (cursor + 1) % LINES
      }
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        if (over) reset()
        else access()
      }
    }

    const onPointer = (e: PointerEvent) => {
      if (over) {
        reset()
        return
      }
      const rect = canvas.getBoundingClientRect()
      const y = e.clientY - rect.top
      const top = 70
      const rowH = (h - top - 20) / LINES
      cursor = Math.max(0, Math.min(LINES - 1, Math.floor((y - top) / rowH)))
      access()
    }

    const draw = (now: number) => {
      const dt = Math.min(32, now - last)
      last = now
      if (!over) {
        acc += dt
        if (acc >= nextIn) {
          misses += 1
          acc = 0
          if (misses >= 8) {
            over = true
            high = Math.max(high, score)
            localStorage.setItem(HS_KEY, String(high))
          } else issue()
        }
      }

      ctx.fillStyle = '#12151a'
      ctx.fillRect(0, 0, w, h)

      ctx.fillStyle = '#eef2f7'
      ctx.font = '600 13px "Fira Code", ui-monospace, monospace'
      ctx.fillText(`hits ${score}`, 12, 22)
      ctx.fillStyle = '#93a0b4'
      ctx.fillText(`miss ${misses}/8 · best ${high}`, 12, 40)
      ctx.fillText(`req addr ${target} → set ${lineOf(target)}`, 12, 58)

      const top = 70
      const rowH = (h - top - 16) / LINES
      for (let line = 0; line < LINES; line++) {
        const y = top + line * rowH
        ctx.fillStyle = line === cursor ? 'rgba(126,182,217,0.16)' : '#151a22'
        ctx.fillRect(10, y, w - 20, rowH - 4)
        ctx.strokeStyle = line === lineOf(target) ? '#7eb6d9' : '#2c3442'
        ctx.strokeRect(10, y, w - 20, rowH - 4)
        ctx.fillStyle = '#93a0b4'
        ctx.font = '11px "Fira Code", ui-monospace, monospace'
        ctx.fillText(`L${line}`, 18, y + rowH / 2 + 4)
        for (let way = 0; way < WAYS; way++) {
          const tag = cache[line][way]
          const x = 56 + way * ((w - 80) / WAYS)
          ctx.fillStyle = tag < 0 ? '#1e2430' : '#2f5168'
          ctx.fillRect(x, y + 6, (w - 90) / WAYS - 6, rowH - 16)
          if (tag >= 0) {
            ctx.fillStyle = '#eef2f7'
            ctx.fillText(`t${tag}`, x + 6, y + rowH / 2 + 4)
          }
        }
      }

      if (over) {
        ctx.fillStyle = '#eef2f7'
        ctx.fillText('cold cache · tap to retry', w / 2 - 80, h / 2)
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    reset()
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', onKey)
    canvas.addEventListener('pointerdown', onPointer)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKey)
      canvas.removeEventListener('pointerdown', onPointer)
    }
  }, [active])

  return <canvas ref={canvasRef} className="arcade-canvas" aria-label="Cache Hit mini-game" />
}
