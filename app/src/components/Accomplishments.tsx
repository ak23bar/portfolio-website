import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const items = [
  {
    kicker: 'AHEAD',
    title: 'Made AI skills reusable across the enterprise',
    body: 'Built an internal Skills Marketplace after spotting gaps in how teams shared and governed AI skills. CI validates submissions, runs model evaluations, and routes approvals before skills reach Glean and Claude — ownership that earned a year-round extension.',
  },
  {
    kicker: 'LinkedIn',
    title: 'Evaluated models for capability and safety',
    body: 'Designed software engineering and information systems tasks for model training and evaluation, and ran adversarial safety work that documented failures in reasoning, coding, safety, and instruction following.',
  },
  {
    kicker: 'UIC',
    title: 'Led research and taught at scale',
    body: 'Led a Vision Mamba prototyping team that improved edge inference accuracy by 30% over baselines. Served two terms as a CS TA and four terms as Engineering Success Mentor and Lecturer supporting 200+ students.',
  },
  {
    kicker: 'Presence',
    title: 'Brought industry AI conversation to campus',
    body: 'Organized and panelled an AI careers event with AHEAD and Claude Community Chicago. Contributing to WEF Global Shapers research on how AI reshapes young people’s education and work.',
  },
  {
    kicker: 'Credentials',
    title: 'Agent-stack certifications',
    body: 'Anthropic Claude Architect and Developer Foundations, Google multi-agent deployment, and AWS Agentic AI demonstrated — proof behind the systems work, not a substitute for it.',
  },
]

export function Accomplishments() {
  const reducedMotion = usePrefersReducedMotion()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reducedMotion || !root.current) return
      const itemsEl = gsap.utils.toArray<HTMLElement>('.acc-item')
      itemsEl.forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        })
      })
    },
    { dependencies: [reducedMotion], scope: root },
  )

  return (
    <section id="accomplishments" className="accomplishments" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">accomplishments</h2>
          <p className="section-lede">
            Proof under the orchestrator — ownership, evaluation, research, teaching, and community —
            before any project list.
          </p>
        </div>

        <ol className="acc-list">
          {items.map((item) => (
            <li key={item.kicker} className="acc-item">
              <p className="acc-kicker mono">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
