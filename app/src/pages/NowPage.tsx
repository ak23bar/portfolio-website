import { Link } from 'react-router-dom'
import { nowPage } from '../content/now'

export function NowPage() {
  return (
    <main className="now-page">
      <div className="wrap">
        <p className="mono now-back">
          <Link to="/">← akaman.dev</Link>
        </p>
        <header className="now-page-head">
          <h1>What I&rsquo;m doing now</h1>
          <p>{nowPage.intro}</p>
          <p className="mono now-updated-line">Updated {nowPage.lastUpdated}</p>
        </header>
        <ol className="now-page-list">
          {nowPage.items.map((item) => (
            <li key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
        <p className="now-page-foot mono">
          Inspired by the{' '}
          <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">
            Now page
          </a>{' '}
          idea.
        </p>
      </div>
    </main>
  )
}
