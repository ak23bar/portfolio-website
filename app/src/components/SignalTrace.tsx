import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const ANCHORS = ['#top', '#now', '#recognition', '#impact', '#work', '#contact'] as const

export function SignalTrace() {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const packetRef = useRef<SVGCircleElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion || !svgRef.current || !pathRef.current || !packetRef.current) return

      const progress = { value: 0 }

      const layout = () => {
        const svg = svgRef.current
        const path = pathRef.current
        const packet = packetRef.current
        if (!svg || !path || !packet) return

        const points: Array<[number, number]> = []
        for (const sel of ANCHORS) {
          const el = document.querySelector(sel)
          if (!el) continue
          const r = el.getBoundingClientRect()
          const y = r.top + window.scrollY + Math.min(80, r.height * 0.15)
          const x = window.innerWidth > 900 ? 28 : 14
          points.push([x, y])
        }
        if (points.length < 2) return

        const height = Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight,
        )
        svg.setAttribute('viewBox', `0 0 48 ${height}`)
        svg.style.height = `${height}px`

        let d = `M ${points[0][0]} ${points[0][1]}`
        for (let i = 1; i < points.length; i++) {
          const [x0, y0] = points[i - 1]
          const [x1, y1] = points[i]
          const mid = (y0 + y1) / 2
          d += ` C ${x0} ${mid}, ${x1} ${mid}, ${x1} ${y1}`
        }
        path.setAttribute('d', d)

        const len = path.getTotalLength()
        path.style.strokeDasharray = `${len}`
        path.style.strokeDashoffset = `${len * (1 - progress.value)}`

        const pt = path.getPointAtLength(len * progress.value)
        packet.setAttribute('cx', String(pt.x))
        packet.setAttribute('cy', String(pt.y))

        ScrollTrigger.getAll()
          .filter((t) => {
            const id = (t.vars as { id?: string }).id
            return id === 'signal-trace'
          })
          .forEach((t) => t.kill())

        gsap.to(progress, {
          value: 1,
          ease: 'none',
          scrollTrigger: {
            id: 'signal-trace',
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            onUpdate: () => {
              const L = path.getTotalLength()
              path.style.strokeDashoffset = `${L * (1 - progress.value)}`
              const p = path.getPointAtLength(L * progress.value)
              packet.setAttribute('cx', String(p.x))
              packet.setAttribute('cy', String(p.y))
            },
          },
        })
      }

      const timer = window.setTimeout(layout, 120)
      const onResize = () => layout()
      window.addEventListener('resize', onResize)
      return () => {
        window.clearTimeout(timer)
        window.removeEventListener('resize', onResize)
        ScrollTrigger.getAll()
          .filter((t) => (t.vars as { id?: string }).id === 'signal-trace')
          .forEach((t) => t.kill())
      }
    },
    { dependencies: [reducedMotion] },
  )

  if (reducedMotion) return null

  return (
    <svg
      ref={svgRef}
      className="signal-trace"
      aria-hidden="true"
      width="48"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        ref={pathRef}
        fill="none"
        stroke="rgba(126, 231, 135, 0.35)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle ref={packetRef} r="3.5" fill="#7ee787" opacity="0.9" cx="28" cy="0" />
    </svg>
  )
}
