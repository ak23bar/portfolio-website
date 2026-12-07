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
      <div className="wrap hero-stage">
        <div className="hero-copy">
          <motion.p
            className="hero-eyebrow mono"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            Enterprise AI · AHEAD
          </motion.p>
          <motion.h1
            className="hero-brand"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            Akbar Aman
          </motion.h1>
          <motion.p
            className="hero-identity mono"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            Computer Engineer / AI &amp; Systems
          </motion.p>
          <motion.p
            className="hero-thesis"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            I build systems that keep AI, software, and hardware honest in production.
          </motion.p>
          <motion.ul
            className="hero-actions"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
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
          </motion.ul>
        </div>

        <aside className="hero-visual" aria-label="Interactive stack signature">
          <figure className="hero-portrait">
            <img
              src="/akbar-headshot.png"
              alt="Portrait of Akbar Aman"
              width={400}
              height={400}
              decoding="async"
            />
          </figure>
          <Suspense fallback={<div className="hero-canvas hero-canvas--fallback" />}>
            <HeroScene reducedMotion={reducedMotion} />
          </Suspense>
          <p className="hero-visual-caption mono">stack signature</p>
        </aside>
      </div>
    </section>
  )
}
