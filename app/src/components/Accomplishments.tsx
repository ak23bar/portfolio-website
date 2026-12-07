import { motion } from 'framer-motion'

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

type Props = { reducedMotion: boolean }

export function Accomplishments({ reducedMotion }: Props) {
  return (
    <section id="accomplishments" className="accomplishments">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">accomplishments</h2>
          <p className="section-lede">
            The branches under the orchestrator — ownership, evaluation, research, teaching, and
            community — before any project list.
          </p>
        </div>

        <ol className="acc-list">
          {items.map((item, index) => (
            <motion.li
              key={item.kicker}
              className="acc-item"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <p className="acc-kicker mono">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
