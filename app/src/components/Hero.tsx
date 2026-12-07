import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { lazy, Suspense, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const HeroScene = lazy(() =>
  import('./HeroScene').then((m) => ({ default: m.HeroScene })),
)

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      const ctx = gsap.context(() => {
        gsap.from('.hero-copy > *', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
        })
        gsap.from('.hero-3d', {
          x: 40,
          opacity: 0,
          duration: 1.1,
          delay: 0.15,
          ease: 'power3.out',
        })
      }, root)
      return () => ctx.revert()
    },
    { dependencies: [reducedMotion] },
  )

  return (
    <section id="top" className="hero" ref={root}>
      <div className="wrap hero-layout">
        <header className="hero-copy">
          <p className="hero-eyebrow mono">Enterprise AI · AHEAD</p>
          <div className="hero-identity-row">
            <figure className="hero-portrait">
              <img
                src="/akbar-headshot.png"
                alt="Portrait of Akbar Aman"
                width={400}
                height={400}
                decoding="async"
              />
            </figure>
            <div>
              <h1 className="hero-brand">Akbar Aman</h1>
              <p className="hero-identity mono">Computer Engineer / AI &amp; Systems</p>
            </div>
          </div>
          <p className="hero-thesis">
            I design agentic systems where planning, tool use, evaluation, and human gates stay
            explicit — so AI work holds up in production.
          </p>
          <ul className="hero-actions">
            <li>
              <a className="btn btn-primary" href="#accomplishments">
                Accomplishments
              </a>
            </li>
            <li>
              <a className="btn" href="/Akbar_Resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
            <li>
              <a className="btn-quiet" href="#contact">
                Contact
              </a>
            </li>
          </ul>
          <p className="hero-hint mono">Move your cursor — the console responds</p>
        </header>

        <figure className="hero-3d">
          <Suspense fallback={<div className="hero-canvas hero-canvas--fallback" />}>
            <HeroScene reducedMotion={reducedMotion} />
          </Suspense>
          <figcaption className="hero-3d-caption mono">
            orchestrator console · planner · executor · policy · evaluator
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
