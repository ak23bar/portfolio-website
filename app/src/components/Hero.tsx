import { motion } from 'framer-motion'
import { lazy, Suspense } from 'react'

const HeroScene = lazy(() =>
  import('./HeroScene').then((m) => ({ default: m.HeroScene })),
)

type HeroProps = {
  reducedMotion: boolean
}

export function Hero({ reducedMotion }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="hero-bleed">
        <Suspense fallback={<div className="hero-canvas hero-canvas--fallback" />}>
          <HeroScene reducedMotion={reducedMotion} />
        </Suspense>
      </div>

      <div className="wrap hero-overlay">
        <motion.div
          className="hero-panel"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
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
            I orchestrate agentic systems — planning, tool use, evaluation, and human gates —
            so AI work stays explicit and production-safe.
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
        </motion.div>
      </div>
    </section>
  )
}
