import { about } from '../content/about'
import { profile } from '../content/profile'

export function AboutTeaser() {
  return (
    <section id="about" className="about-teaser">
      <div className="wrap about-standalone">
        <h2 className="section-label">about</h2>
        <p className="about-lede">{about.lede}</p>
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="about-body">
            {p}
          </p>
        ))}
        <p className="about-signoff mono">
          {profile.shortName} · {profile.identityLine}
        </p>
        <p className="about-links mono">
          <a href={`mailto:${profile.email}`}>Email</a>
          <span aria-hidden="true"> · </span>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true"> · </span>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </div>
    </section>
  )
}
