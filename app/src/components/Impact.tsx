import { impact } from '../content/impact'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Impact() {
  const root = useScrollReveal('.impact-item')

  return (
    <section id="impact" className="impact" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Impact</h2>
          <p className="section-lede">{impact.lede}</p>
        </div>

        <ul className="impact-list">
          {impact.items.map((item) => (
            <li key={item.id} className="impact-item">
              <p className="acc-kicker mono">{item.kicker}</p>
              <h3>{item.title}</h3>
              {item.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {'href' in item && item.href ? (
                <p className="acc-link mono">
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.linkLabel}
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
