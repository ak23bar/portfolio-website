export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark mono" href="#top" aria-label="Akbar Aman, home">
          akbar@akaman
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#accomplishments">accomplishments</a>
          <a href="#work">work</a>
          <a href="#contact">contact</a>
          <a href="/Akbar_Resume.pdf" target="_blank" rel="noopener noreferrer">
            resume
          </a>
          <a
            className="matrix-link mono"
            href="https://akaman.dev/matrix/"
            aria-label="Open Matrix portfolio interface"
          >
            <span className="caret" aria-hidden="true">
              &gt;_
            </span>
            <span className="matrix-label"> matrix</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
