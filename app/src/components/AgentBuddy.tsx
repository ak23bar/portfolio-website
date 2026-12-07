import { useEffect } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type BuddyHandle = { destroy: () => void; refresh: () => void }

const COLORS = {
  main: '#7eb6d9',
  accent: '#9cc9e6',
  ink: '#12151a',
  bg: '#1e2430',
  warn: '#9cc9e6',
  trace: 'transparent',
} as const

const REACTIONS = [
  { selector: '.now-card', effect: 'tilt' as const },
  { selector: '.acc-item', effect: 'nudge' as const },
  { selector: '.impact-item', effect: 'pop' as const },
  { selector: '.work-item', effect: 'tilt' as const },
  { selector: '.hero-aside', effect: 'nudge' as const },
]

/**
 * Scroll-driven agent mascot (scroll-buddy "bit").
 * Desktop: full zig-zag crawl. Mobile: tighter edge path + smaller bit.
 */
export function AgentBuddy() {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    let buddy: BuddyHandle | undefined
    let cancelled = false
    let bootTimer = 0

    const start = async () => {
      buddy?.destroy()
      buddy = undefined
      if (cancelled) return

      try {
        const [{ createBuddy }] = await Promise.all([
          import('scroll-buddy'),
          import('scroll-buddy/style.css'),
        ])
        if (cancelled) return

        const mobile = window.matchMedia('(max-width: 749px)').matches
        buddy = createBuddy({
          character: 'bit',
          // Library defaults to 750px off; keep Bit on phones with a quieter path.
          minWidth: 0,
          swings: mobile ? 3 : 5,
          edge: mobile ? 28 : 10,
          bend: mobile ? 0.35 : 0.45,
          trace: false,
          size: mobile ? 30 : 42,
          idleWaveMs: mobile ? 3200 : 2800,
          wake: mobile ? 'none' : null,
          zIndex: 25,
          colors: COLORS,
          reactions: REACTIONS,
        })
        document.documentElement.dataset.buddyMode = mobile ? 'mobile' : 'desktop'
      } catch (err) {
        console.warn('AgentBuddy failed to start', err)
      }
    }

    bootTimer = window.setTimeout(() => {
      void start()
    }, 900)

    const onResize = () => {
      window.clearTimeout(bootTimer)
      bootTimer = window.setTimeout(() => {
        void start()
      }, 220)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      window.clearTimeout(bootTimer)
      window.removeEventListener('resize', onResize)
      buddy?.destroy()
      delete document.documentElement.dataset.buddyMode
    }
  }, [reducedMotion])

  return null
}
