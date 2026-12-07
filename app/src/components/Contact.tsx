import { profile } from '../content/profile'

export function Contact() {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap">
        <h2 className="section-label">contact</h2>
        <p className="footer-lede">
          Open to 2027 full-time roles, select consulting through{' '}
          <a href={profile.links.akaServices}>AKA Services</a>, research collaboration, speaking,
          and conversation.
        </p>
        <ul className="footer-links">
          <li>
            <a href={`mailto:${profile.email}`}>Email</a>
          </li>
          <li>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.links.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </li>
          <li>
            <a href={profile.links.akaServices} target="_blank" rel="noopener noreferrer">
              AKA Services
            </a>
          </li>
        </ul>
        <p className="alt-interface mono">
          Prefer the terminal-inspired surface?{' '}
          <a href={profile.links.matrix}>Open the Matrix interface →</a>
        </p>
      </div>
    </footer>
  )
}
