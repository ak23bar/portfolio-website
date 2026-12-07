import { useCallback, useEffect, useState } from 'react'

const HS_KEY = 'akaman-arcade-tiles-hs'
const SIZE = 4

type Grid = number[][]

const emptyGrid = (): Grid => Array.from({ length: SIZE }, () => Array(SIZE).fill(0))

const clone = (g: Grid): Grid => g.map((row) => [...row])

const gridsEqual = (a: Grid, b: Grid) => {
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (a[r][c] !== b[r][c]) return false
  return true
}

const spawn = (g: Grid): Grid => {
  const free: Array<[number, number]> = []
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) if (g[r][c] === 0) free.push([r, c])
  }
  if (!free.length) return g
  const [r, c] = free[Math.floor(Math.random() * free.length)]
  const next = clone(g)
  next[r][c] = Math.random() < 0.9 ? 2 : 4
  return next
}

const slideLeft = (g: Grid): { grid: Grid; gained: number } => {
  const next = emptyGrid()
  let gained = 0
  for (let r = 0; r < SIZE; r++) {
    const nums = g[r].filter((n) => n !== 0)
    const row: number[] = []
    for (let i = 0; i < nums.length; i++) {
      if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
        const v = nums[i] * 2
        row.push(v)
        gained += v
        i++
      } else row.push(nums[i])
    }
    while (row.length < SIZE) row.push(0)
    next[r] = row
  }
  return { grid: next, gained }
}

const transpose = (g: Grid): Grid => {
  const n = emptyGrid()
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) n[c][r] = g[r][c]
  return n
}

const reverseRows = (g: Grid): Grid => g.map((row) => [...row].reverse())

const move = (g: Grid, dir: 'left' | 'right' | 'up' | 'down'): { grid: Grid; gained: number; moved: boolean } => {
  let work = clone(g)
  if (dir === 'right') work = reverseRows(work)
  if (dir === 'up') work = transpose(work)
  if (dir === 'down') work = reverseRows(transpose(work))

  const slid = slideLeft(work)
  work = slid.grid

  if (dir === 'right') work = reverseRows(work)
  if (dir === 'up') work = transpose(work)
  if (dir === 'down') work = transpose(reverseRows(work))

  return { grid: work, gained: slid.gained, moved: !gridsEqual(g, work) }
}

const canMove = (g: Grid) => (['left', 'right', 'up', 'down'] as const).some((d) => move(g, d).moved)

const tileTone = (n: number) => {
  if (n === 0) return 'is-empty'
  if (n <= 4) return 'is-low'
  if (n <= 16) return 'is-mid'
  if (n <= 64) return 'is-high'
  return 'is-peak'
}

type Props = { active: boolean }

export function TilesGame({ active }: Props) {
  const [grid, setGrid] = useState<Grid>(() => spawn(spawn(emptyGrid())))
  const [score, setScore] = useState(0)
  const [high, setHigh] = useState(() => Number(localStorage.getItem(HS_KEY) || 0))
  const [over, setOver] = useState(false)

  const restart = useCallback(() => {
    setGrid(spawn(spawn(emptyGrid())))
    setScore(0)
    setOver(false)
  }, [])

  const apply = useCallback(
    (dir: 'left' | 'right' | 'up' | 'down') => {
      if (over) return
      setGrid((g) => {
        const { grid: next, gained, moved } = move(g, dir)
        if (!moved) return g
        const withSpawn = spawn(next)
        setScore((s) => {
          const ns = s + gained
          setHigh((h) => {
            if (ns <= h) return h
            localStorage.setItem(HS_KEY, String(ns))
            return ns
          })
          return ns
        })
        if (!canMove(withSpawn)) setOver(true)
        return withSpawn
      })
    },
    [over],
  )

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, 'left' | 'right' | 'up' | 'down'> = {
        ArrowLeft: 'left',
        ArrowRight: 'right',
        ArrowUp: 'up',
        ArrowDown: 'down',
        a: 'left',
        d: 'right',
        w: 'up',
        s: 'down',
        A: 'left',
        D: 'right',
        W: 'up',
        S: 'down',
      }
      const dir = map[e.key]
      if (!dir) return
      e.preventDefault()
      apply(dir)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, apply])

  useEffect(() => {
    if (active) restart()
  }, [active, restart])

  return (
    <div className="tiles-game">
      <div className="tiles-hud mono">
        <span>score {score}</span>
        <span>best {high}</span>
        <button type="button" className="desk-tool-btn mono" onClick={restart}>
          Restart
        </button>
      </div>
      <div className="tiles-board" aria-label="Merge Board mini-game">
        {grid.flatMap((row, r) =>
          row.map((n, c) => (
            <div key={`${r}-${c}`} className={`tiles-cell ${tileTone(n)}`}>
              {n || ''}
            </div>
          )),
        )}
      </div>
      <div className="tiles-controls" aria-label="Move tiles">
        <button type="button" className="desk-tool-btn mono" onClick={() => apply('up')}>
          ↑
        </button>
        <div className="tiles-controls-row">
          <button type="button" className="desk-tool-btn mono" onClick={() => apply('left')}>
            ←
          </button>
          <button type="button" className="desk-tool-btn mono" onClick={() => apply('down')}>
            ↓
          </button>
          <button type="button" className="desk-tool-btn mono" onClick={() => apply('right')}>
            →
          </button>
        </div>
      </div>
      {over ? <p className="tiles-over mono">board locked · restart</p> : null}
      <p className="tiles-hint mono">arrows / WASD to merge</p>
    </div>
  )
}
