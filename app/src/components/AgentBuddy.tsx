import { useEffect } from 'react'
import { createBuddy } from 'scroll-buddy'
import 'scroll-buddy/style.css'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Scroll-driven agent mascot (scroll-buddy "bit").
 * https://github.com/ali-saad-khan/scroll-buddy
 */
export function AgentBuddy() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion || window.innerWidth < 750) return

    // Defer mascot so the hero desk can mount first.
    let buddy: ReturnType<typeof createBuddy> | undefined
    const timer = window.setTimeout(() => {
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
    }, 1200)

    return () => {
      window.clearTimeout(timer)
      buddy?.destroy()
    }
  }, [reducedMotion])

  return null
}
