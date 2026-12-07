import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { deskDefault, deskHotspots } from '../content/desk'
import { profile } from '../content/profile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { DeskArcade } from './arcade/DeskArcade'
import { HeroScene } from './HeroScene'

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const root = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string | null>('agents')
  const [fullscreen, setFullscreen] = useState(false)
  const [seated, setSeated] = useState(false)
  const [ready, setReady] = useState(false)
  const [resizeNonce, setResizeNonce] = useState(0)

  const detail = useMemo(() => {
    if (!activeId) return deskDefault
    return deskHotspots.find((h) => h.id === activeId) ?? deskDefault
  }, [activeId])

  useGSAP(
    () => {
      if (reducedMotion) return
      const ctx = gsap.context(() => {
        gsap.from('.hero-copy > *', {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
        })
      }, root)
      return () => ctx.revert()
    },
    { dependencies: [reducedMotion] },
  )

  useEffect(() => {
    const sync = () => {
      const el = document.fullscreenElement
      const active = !!el && el === stageRef.current
      setFullscreen(active)
      setResizeNonce((n) => n + 1)
      window.setTimeout(() => window.dispatchEvent(new Event('resize')), 50)
    }
    document.addEventListener('fullscreenchange', sync)
    document.addEventListener('webkitfullscreenchange', sync as EventListener)
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      document.removeEventListener('webkitfullscreenchange', sync as EventListener)
    }
  }, [])

  useEffect(() => {
    if (!fullscreen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.fullscreenElement) {
        void document.exitFullscreen().catch(() => undefined)
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [fullscreen])

  const toggleFullscreen = useCallback(async () => {
    const stage = stageRef.current
    if (!stage) return

    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void> | void
      webkitFullscreenElement?: Element | null
    }
    const el = stage as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void
    }
    const active = doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null

    try {
      if (active) {
        if (doc.exitFullscreen) await doc.exitFullscreen()
        else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen()
        else {
          setFullscreen(false)
          setResizeNonce((n) => n + 1)
        }
      } else if (el.requestFullscreen) {
        await el.requestFullscreen()
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen()
      } else {
        setFullscreen(true)
        setResizeNonce((n) => n + 1)
      }
    } catch {
      // API denied / unavailable — CSS fixed fullscreen fallback
      setFullscreen((v) => !v)
      setResizeNonce((n) => n + 1)
    }
  }, [])

  const select = (id: string) => {
    setActiveId(id || null)
  }

  const panel = (
    <div className={fullscreen ? 'desk-panel desk-panel--overlay' : 'desk-panel'}>
      <p className="desk-panel-kicker mono">{'label' in detail ? detail.label : 'Explore'}</p>
      <h2 className="desk-panel-title">{detail.title}</h2>
      <p className="desk-panel-body">{detail.body}</p>
      <ul className="desk-hotspot-list" aria-label="Desk layers">
        {deskHotspots.map((h) => (
          <li key={h.id}>
            <button
              type="button"
              className={activeId === h.id ? 'is-active' : undefined}
              onClick={() => select(h.id)}
            >
              {h.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <section id="top" className="hero" ref={root}>
      <div className="wrap hero-layout">
        <header className="hero-copy">
          <div className="hero-identity-row">
            <figure className="hero-portrait">
              <img
                src="/akbar-headshot.png"
                alt="Portrait of Akbar Aman"
                width={400}
                height={400}
                decoding="async"
                fetchPriority="high"
              />
            </figure>
            <div>
              <h1 className="hero-brand">{profile.headline}</h1>
              <p className="hero-identity">{profile.identityLine}</p>
            </div>
          </div>
          <p className="hero-thesis">{profile.thesis}</p>
          <p className="hero-support">{profile.support}</p>
          <p className="hero-closing">{profile.closing}</p>
          <aside className="hero-aside">
            <h2 className="hero-aside-kicker">At this desk</h2>
            <p className="hero-aside-body">{profile.deskInvite}</p>
            <p className="hero-principles-intro">
              <strong>{profile.principlesIntro}</strong>
            </p>
            <ol className="hero-principles">
              {profile.principles.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </aside>
          <div className="hero-connect">
            <p className="hero-connect-label">{profile.askLabel}</p>
            <ul className="hero-actions">
              <li>
                <a className="btn btn-primary" href="#now">
                  What I&rsquo;m doing now
                </a>
              </li>
              <li>
                <a className="btn" href={profile.links.resume} target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </li>
              <li>
                <a className="btn-quiet" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
            <p className="hero-ask">
              {profile.askAbout.map((item, i) => (
                <span key={item.href} className="hero-ask-item">
                  {i > 0 ? <span className="hero-ask-sep" aria-hidden="true"> · </span> : null}
                  <a href={item.href}>{item.label}</a>
                </span>
              ))}
            </p>
          </div>
        </header>

        <figure className="hero-3d">
          <div
            ref={stageRef}
            className={fullscreen ? 'hero-stage hero-stage--full' : 'hero-stage'}
          >
            <div className="hero-stage-toolbar">
              <button
                type="button"
                className="desk-tool-btn mono"
                onClick={() => setSeated((v) => !v)}
                aria-pressed={seated}
              >
                {seated ? 'Step back' : 'Sit at desk'}
              </button>
              <button
                type="button"
                className="desk-tool-btn mono"
                onClick={() => void toggleFullscreen()}
                aria-pressed={fullscreen}
              >
                {fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              </button>
            </div>
            <div className={`hero-canvas${ready ? ' is-ready' : ''}`}>
              <HeroScene
                reducedMotion={reducedMotion}
                activeId={activeId}
                seated={seated}
                onSelect={select}
                onSit={() => setSeated(true)}
                onReady={() => setReady(true)}
                resizeNonce={resizeNonce}
              />
              <div className="hero-canvas-loading mono" aria-hidden={ready} aria-live="polite">
                Loading desk…
              </div>
              <DeskArcade open={seated} onClose={() => setSeated(false)} />
            </div>
            {fullscreen ? panel : null}
          </div>
          {!fullscreen ? <figcaption>{panel}</figcaption> : null}
        </figure>
      </div>
    </section>
  )
}
