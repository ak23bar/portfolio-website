import { NavLink } from 'react-router-dom'
import { profile } from '../content/profile'
import { TopBarRunner } from './TopBarRunner'

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-shell">
        <div className="header-inner">
          <a
            className="wordmark mono"
            href="/#top"
            aria-label="Akbar Aman, home"
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault()
                document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
                window.history.replaceState(null, '', '/#top')
              }
            }}
          >
            akbar@akaman
          </a>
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
        <TopBarRunner />
      </div>
    </header>
  )
}
