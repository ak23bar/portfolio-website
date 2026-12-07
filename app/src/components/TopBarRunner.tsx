import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type Pose = 'point' | 'run' | 'car'

/**
 * Header Bit: points at the wordmark at the top, runs the rail,
 * then hops into a tiny car mid-scroll for the rest of the trip.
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
    let lastPose: Pose = 'point'

    const nameAnchorX = () => {
      const mark = document.querySelector('.wordmark') as HTMLElement | null
      if (!mark) return 8
      const trackBox = track.getBoundingClientRect()
      const markBox = mark.getBoundingClientRect()
      // Sit under the start of "akbar@akaman" and point up at the name.
      const target = markBox.left + Math.min(36, markBox.width * 0.28) - trackBox.left
      return Math.max(4, target - agent.offsetWidth * 0.35)
    }

    const poseFor = (progress: number): Pose => {
      if (progress < 0.035) return 'point'
      if (progress < 0.42) return 'run'
      return 'car'
    }

    // Foot segment: name → near mid. Car segment: mid → end (with a tiny hop).
    const xFor = (progress: number, span: number, startX: number) => {
      const mid = span * 0.48
      if (progress < 0.035) return startX
      if (progress < 0.42) {
        const t = (progress - 0.035) / (0.42 - 0.035)
        const eased = t * t * (3 - 2 * t)
        return startX + (mid - startX) * eased
      }
      // Brief pause/hop into the car around 0.42–0.48, then cruise.
      if (progress < 0.48) return mid
      const t = (progress - 0.48) / (1 - 0.48)
      const eased = t * t * (3 - 2 * t)
      return mid + (span - mid) * eased
    }

    const paint = () => {
      raf = 0
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, window.scrollY / max))
      const span = Math.max(0, track.clientWidth - agent.offsetWidth)
      const startX = Math.min(nameAnchorX(), span * 0.2)
      const x = xFor(progress, span, startX)
      const pose = poseFor(progress)

      // Pointing pose faces the wordmark (leftish); otherwise follow travel.
      const face = pose === 'point' ? 1 : dir
      agent.dataset.pose = pose
      agent.dataset.running = pose === 'run' && agent.dataset.moving === 'true' ? 'true' : 'false'
      agent.dataset.driving = pose === 'car' && agent.dataset.moving === 'true' ? 'true' : 'false'
      if (pose === 'car' && lastPose !== 'car') {
        agent.dataset.hop = 'true'
        window.setTimeout(() => {
          agent.dataset.hop = 'false'
        }, 450)
      }
      lastPose = pose
      agent.style.transform = `translate3d(${x}px, 0, 0) scaleX(${face})`
      track.style.setProperty('--runner-progress', `${(progress * 100).toFixed(2)}%`)
    }

    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - lastY) > 1) {
        dir = y > lastY ? 1 : -1
        agent.dataset.moving = 'true'
        lastY = y
        window.clearTimeout(idleTimer)
        idleTimer = window.setTimeout(() => {
          agent.dataset.moving = 'false'
          agent.dataset.running = 'false'
          agent.dataset.driving = 'false'
        }, 180)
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
        <div
          className="header-runner-agent"
          ref={agentRef}
          data-pose="point"
          data-running="false"
          data-driving="false"
          data-moving="false"
        >
          {/* On foot */}
          <svg className="runner-on-foot" viewBox="0 0 32 28" width="28" height="24" focusable="false">
            <rect className="runner-body" x="10" y="8" width="12" height="10" rx="2" />
            <rect className="runner-screen" x="12" y="10" width="8" height="5" rx="1" />
            <circle className="runner-led" cx="22" cy="7" r="1.4" />
            <path className="runner-leg runner-leg--l" d="M13 18v6" />
            <path className="runner-leg runner-leg--r" d="M19 18v6" />
            <path className="runner-arm runner-arm--l" d="M10 11h-4" />
            <path className="runner-arm runner-arm--r" d="M22 11h4" />
            <path className="runner-point" d="M16 8 L16 1 M16 1 L13 4 M16 1 L19 4" />
          </svg>

          {/* Bit in a goofy little roadster */}
          <svg className="runner-in-car" viewBox="0 0 44 26" width="40" height="24" focusable="false">
            <path
              className="runner-car-body"
              d="M6 16 h28 c2 0 3-1.2 3-2.5 V12 c0-1.4-1-2.5-2.4-2.5 H24 L20 7 H12 L9 9.5 H8.2 C6.4 9.5 5 11 5 12.8 V16 Z"
            />
            <rect className="runner-car-window" x="18" y="9" width="8" height="4.5" rx="1" />
            <rect className="runner-body runner-car-bit" x="19.5" y="8.2" width="7" height="6" rx="1.2" />
            <rect className="runner-screen" x="20.5" y="9.2" width="5" height="3" rx="0.6" />
            <circle className="runner-led" cx="26" cy="7.4" r="1" />
            <circle className="runner-wheel runner-wheel--l" cx="12" cy="17.5" r="3.1" />
            <circle className="runner-wheel runner-wheel--r" cx="30" cy="17.5" r="3.1" />
            <circle className="runner-hub" cx="12" cy="17.5" r="1.1" />
            <circle className="runner-hub" cx="30" cy="17.5" r="1.1" />
            <path className="runner-car-fin" d="M34 11 h5 l-2 4 h-3 Z" />
          </svg>
        </div>
      </div>
    </div>
  )
}
