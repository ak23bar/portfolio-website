import { profile } from '../content/profile'

export function AboutTeaser() {
  return (
    <section id="about" className="about-teaser">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-label">about</h2>
          <p className="section-lede">
            {profile.name}, {profile.anchor}. Engineering, research, entrepreneurship, education,
            and community are dimensions of one person, not competing brands.
          </p>
        </div>
        <p className="about-note">
          A fuller personal story is in progress. For current focus, see <a href="#now">Now</a>.
          For evidence, see <a href="#recognition">Recognition</a> and <a href="#work">Work</a>.
        </p>
      </div>
    </section>
  )
}
