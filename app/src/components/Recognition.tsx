import { featuredAccomplishments } from '../content/accomplishments'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Recognition() {
  const root = useScrollReveal('.acc-item')

  return (
    <section id="recognition" className="recognition" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">recognition</h2>
          <p className="section-lede">
            Selected milestones: public speaking and competitive research programs.
          </p>
        </div>

        <ol className="acc-list">
          {featuredAccomplishments.map((item) => (
            <li key={item.id} className="acc-item">
              <p className="acc-kicker mono">
                {item.organization ?? item.category}
                {item.date ? ` · ${item.date}` : ''}
              </p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.href ? (
                <p className="acc-link mono">
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    Learn more →
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
