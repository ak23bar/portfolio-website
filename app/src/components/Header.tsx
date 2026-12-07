import { Link, NavLink } from 'react-router-dom'
import { profile } from '../content/profile'

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="wordmark mono" to="/" aria-label="Akbar Aman, home">
          akbar@akaman
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <a href="/#about">about</a>
          <a href="/#work">work</a>
          <a href="/#impact">impact</a>
          <NavLink to="/now">now</NavLink>
          <a href={profile.links.resume} target="_blank" rel="noopener noreferrer">
            resume
          </a>
          <a className="matrix-link mono" href={profile.links.matrix}>
            <span className="caret" aria-hidden="true">
              &gt;_
            </span>
            <span className="matrix-label">matrix</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
