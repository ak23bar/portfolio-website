import { lazy, Suspense, useEffect, useState } from 'react'
import { arcadeDefaultId, arcadeGames, type ArcadeGameId } from '../../content/arcade'

const RunnerGame = lazy(() =>
  import('./RunnerGame').then((m) => ({ default: m.RunnerGame })),
)
const SnakeGame = lazy(() =>
  import('./SnakeGame').then((m) => ({ default: m.SnakeGame })),
)
const TilesGame = lazy(() =>
  import('./TilesGame').then((m) => ({ default: m.TilesGame })),
)

type Props = {
  open: boolean
  onClose: () => void
}

export function DeskArcade({ open, onClose }: Props) {
  const [selected, setSelected] = useState<ArcadeGameId>(arcadeDefaultId)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (document.fullscreenElement) return
      e.preventDefault()
      onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const meta = arcadeGames.find((g) => g.id === selected) ?? arcadeGames[0]

  return (
    <div className="desk-arcade" role="dialog" aria-label="Desk arcade">
      <div className="desk-arcade-bar">
        <p className="desk-arcade-title mono">akbar@desk · arcade</p>
        <button type="button" className="desk-tool-btn mono" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="desk-arcade-body">
        <ul className="desk-arcade-games" aria-label="Arcade games">
          {arcadeGames.map((g) => (
            <li key={g.id}>
              <button
                type="button"
                className={selected === g.id ? 'is-active' : undefined}
                disabled={g.status === 'soon'}
                onClick={() => setSelected(g.id)}
              >
                <span className="desk-arcade-game-title">{g.title}</span>
                <span className="desk-arcade-game-meta mono">
                  {g.status === 'live' ? 'play' : 'soon'}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="desk-arcade-stage">
          <p className="desk-arcade-blurb">{meta.blurb}</p>
          {meta.status === 'live' ? (
            <Suspense fallback={<p className="mono desk-arcade-loading">booting cabinet…</p>}>
              {meta.id === 'runner' ? <RunnerGame active={open && selected === 'runner'} /> : null}
              {meta.id === 'snake' ? <SnakeGame active={open && selected === 'snake'} /> : null}
              {meta.id === 'tiles' ? <TilesGame active={open && selected === 'tiles'} /> : null}
            </Suspense>
          ) : (
            <p className="mono desk-arcade-loading">cabinet reserved — coming soon</p>
          )}
        </div>
      </div>
    </div>
  )
}
