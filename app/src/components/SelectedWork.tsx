import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const work = [
  {
    index: '01',
    title: 'SAGE',
    blurb: 'Governed agent orchestration with explicit permissions, MCP tools, and human approval.',
    href: 'https://github.com/AKA-Services/SAGE',
  },
  {
    index: '02',
    title: 'Chess & search research',
    blurb: 'UIC faculty-supervised benchmarks of Minimax vs MCTS across verified positions.',
    href: 'https://github.com/ak23bar/murl-chess',
  },
  {
    index: '03',
    title: 'PocketFilter',
    blurb: 'FPGA accelerator for real-time DNA target detection — 278/278 RTL match at 100 MHz.',
    href: 'https://github.com/Team-12R/PocketFilter',
  },
]

export function SelectedWork() {
  const reducedMotion = usePrefersReducedMotion()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reducedMotion || !root.current) return
      gsap.from('.work-item', {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 80%',
        },
      })
    },
    { dependencies: [reducedMotion], scope: root },
  )

  return (
    <section id="work" className="work" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">selected work</h2>
          <p className="section-lede">
            Supporting evidence — systems that illustrate the accomplishments above. Not the whole
            story.
          </p>
        </div>

        <ul className="work-list">
          {work.map((item) => (
            <li key={item.title} className="work-item">
              <span className="work-index mono">{item.index}</span>
              <div className="work-body">
                <h3>{item.title}</h3>
                <p>{item.blurb}</p>
              </div>
              <a
                className="work-link mono"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                repo →
              </a>
            </li>
          ))}
        </ul>

        <p className="see-all mono">
          <a href="https://akaman.dev/matrix/#projects">View archive on matrix →</a>
        </p>
      </div>
    </section>
  )
}
