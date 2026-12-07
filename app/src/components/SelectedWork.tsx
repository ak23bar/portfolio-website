import { motion } from 'framer-motion'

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

type Props = { reducedMotion: boolean }

export function SelectedWork({ reducedMotion }: Props) {
  return (
    <section id="work" className="work">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">selected work</h2>
          <p className="section-lede">
            Supporting evidence — systems that illustrate the accomplishments above. Not the whole story.
          </p>
        </div>

        <ul className="work-list">
          {work.map((item, index) => (
            <motion.li
              key={item.title}
              className="work-item"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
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
            </motion.li>
          ))}
        </ul>

        <p className="see-all mono">
          <a href="https://akaman.dev/matrix/#projects">View archive on matrix →</a>
        </p>
      </div>
    </section>
  )
}
