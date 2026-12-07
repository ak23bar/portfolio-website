import { Link } from 'react-router-dom'
import { nowPage } from '../content/now'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function NowSection() {
  const root = useScrollReveal('.now-card')

  return (
    <section id="now" className="now-section" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">now</h2>
          <p className="section-lede">{nowPage.intro}</p>
        </div>

        <ul className="now-grid">
          {nowPage.items.map((item) => (
            <li key={item.title} className="now-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>

        <p className="see-all mono">
          <Link to="/now">Full Now page →</Link>
          <span className="now-updated"> Updated {nowPage.lastUpdated}</span>
        </p>
      </div>
    </section>
  )
}
