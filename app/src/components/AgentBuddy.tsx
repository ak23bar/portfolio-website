import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Scroll-driven agent mascot (scroll-buddy "bit").
 * Loaded dynamically so a buddy failure cannot blank the homepage.
 */
export function AgentBuddy() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion || window.innerWidth < 750) return

    let buddy: { destroy: () => void } | undefined
    let cancelled = false
    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const [{ createBuddy }] = await Promise.all([
            import('scroll-buddy'),
            import('scroll-buddy/style.css'),
          ])
          if (cancelled) return
          buddy = createBuddy({
            character: 'bit',
            swings: 5,
            edge: 10,
            bend: 0.45,
            trace: false,
            size: 42,
            idleWaveMs: 2800,
            colors: {
              main: '#7eb6d9',
              accent: '#9cc9e6',
              ink: '#12151a',
              bg: '#1e2430',
              warn: '#9cc9e6',
              trace: 'transparent',
            },
            reactions: [
              { selector: '.now-card', effect: 'tilt' },
              { selector: '.acc-item', effect: 'nudge' },
              { selector: '.impact-item', effect: 'pop' },
              { selector: '.work-item', effect: 'tilt' },
            ],
          })
        } catch (err) {
          console.warn('AgentBuddy failed to start', err)
        }
      })()
    }, 1200)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      buddy?.destroy()
    }
  }, [reducedMotion])

  return null
}
