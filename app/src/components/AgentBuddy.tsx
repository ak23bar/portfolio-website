import { useEffect } from 'react'
import { createBuddy } from 'scroll-buddy'
import 'scroll-buddy/style.css'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Scroll-driven agent mascot (scroll-buddy "bit": tiny server/agent unit).
 * Inspired by https://github.com/ali-saad-khan/scroll-buddy
 */
export function AgentBuddy() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion || window.innerWidth < 750) return

    const buddy = createBuddy({
      character: 'bit',
      swings: 5,
      edge: 10,
      bend: 0.45,
      trace: false,
      size: 42,
      idleWaveMs: 2800,
      colors: {
        main: '#d4a574',
        accent: '#7eb6d9',
        ink: '#14161a',
        bg: '#22262e',
        warn: '#e8b886',
        trace: 'transparent',
      },
      reactions: [
        { selector: '.now-card', effect: 'tilt' },
        { selector: '.acc-item', effect: 'nudge' },
        { selector: '.impact-item', effect: 'pop' },
        { selector: '.work-item', effect: 'tilt' },
      ],
    })

    return () => buddy.destroy()
  }, [reducedMotion])

  return null
}
