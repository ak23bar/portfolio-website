import { featuredAccomplishments, recognitionIntro } from '../content/accomplishments'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Recognition() {
  const root = useScrollReveal('.acc-item')

  return (
    <section id="recognition" className="recognition" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Recognition &amp; Features</h2>
          <p className="section-lede">{recognitionIntro}</p>
        </div>

        <ol className="acc-list">
          {featuredAccomplishments.map((item) => (
            <li key={item.id} className="acc-item">
              <p className="acc-kicker mono">
                {item.organization} · {item.date}
              </p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.href ? (
                <p className="acc-link mono">
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.linkLabel ?? 'Learn more →'}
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
