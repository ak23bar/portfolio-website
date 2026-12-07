import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Tiny agent that runs across the sticky header as the page scrolls.
 */
export function TopBarRunner() {
  const reducedMotion = usePrefersReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const agentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    const track = trackRef.current
    const agent = agentRef.current
    if (!track || !agent) return

    let raf = 0
    let lastY = window.scrollY
    let dir = 1
    let idleTimer = 0

    const paint = () => {
      raf = 0
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, window.scrollY / max))
      const span = Math.max(0, track.clientWidth - agent.offsetWidth)
      const x = span * progress
      agent.style.transform = `translate3d(${x}px, 0, 0) scaleX(${dir})`
      track.style.setProperty('--runner-progress', `${(progress * 100).toFixed(2)}%`)
    }

    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - lastY) > 1) {
        dir = y > lastY ? 1 : -1
        agent.dataset.running = 'true'
        lastY = y
        window.clearTimeout(idleTimer)
        idleTimer = window.setTimeout(() => {
          agent.dataset.running = 'false'
        }, 160)
      }
      if (!raf) raf = requestAnimationFrame(paint)
    }

    paint()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', paint, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(idleTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', paint)
    }
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <div className="header-runner header-runner--static" aria-hidden="true">
        <div className="header-runner-track" />
      </div>
    )
  }

  return (
    <div className="header-runner" aria-hidden="true">
      <div className="header-runner-track" ref={trackRef}>
        <div className="header-runner-agent" ref={agentRef} data-running="false">
          <svg viewBox="0 0 32 28" width="28" height="24" focusable="false">
            <rect className="runner-body" x="10" y="8" width="12" height="10" rx="2" />
            <rect className="runner-screen" x="12" y="10" width="8" height="5" rx="1" />
            <circle className="runner-led" cx="22" cy="7" r="1.4" />
            <path className="runner-leg runner-leg--l" d="M13 18v6" />
            <path className="runner-leg runner-leg--r" d="M19 18v6" />
            <path className="runner-arm runner-arm--l" d="M10 11h-4" />
            <path className="runner-arm runner-arm--r" d="M22 11h4" />
          </svg>
        </div>
      </div>
    </div>
  )
}
