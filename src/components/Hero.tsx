import { profile } from '../data/profile'

export function Hero() {
  return (
    <div className="hero" id="top">
      <div className="intro">
        <h1>
          <span>Abheesht Reddy</span> Yanamala
        </h1>
        <p className="role1">{profile.headline}</p>
        <p className="pitch">{profile.pitch}</p>
        <div className="act">
          <a className="btn" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <a className="btn o" href={profile.resume} target="_blank" rel="noopener">
            Resume
          </a>
          <a className="btn o" href={profile.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a className="btn o" href={profile.github} target="_blank" rel="noopener">
            GitHub
          </a>
        </div>
        <dl className="glance">
          {profile.glance.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <img
        data-portrait
        src="media/portrait.webp"
        width="1156"
        height="1243"
        alt={`${profile.name} in a blue suit and magenta tie`}
      />
    </div>
  )
}
