import { selectedWork } from '../content/work'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function SelectedWork() {
  const root = useScrollReveal('.work-item')

  return (
    <section id="work" className="work" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">selected work &amp; research</h2>
          <p className="section-lede">
            A curated slice across the stack: governance and agents, applied research, and hardware
            acceleration. Archive lives on Matrix.
          </p>
        </div>

        <ul className="work-list">
          {selectedWork.map((item) => (
            <li key={item.title} className="work-item">
              <span className="work-index mono">{item.index}</span>
              <div className="work-body">
                <p className="work-layer mono">{item.layer}</p>
                <h3>{item.title}</h3>
                <p>{item.blurb}</p>
                <p className="work-status mono">{item.status}</p>
              </div>
              <div className="work-links">
                <a
                  className="work-link mono"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  repo →
                </a>
                {'posterHref' in item && item.posterHref ? (
                  <a
                    className="work-link mono"
                    href={item.posterHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    poster →
                  </a>
                ) : null}
              </div>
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
