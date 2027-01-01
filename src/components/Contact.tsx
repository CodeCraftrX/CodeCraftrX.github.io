import { profile } from '../data/profile'

export function Contact() {
  return (
    <footer id="contact">
      <h2>What should we build next?</h2>
      <p className="sub">
        I enjoy talking about agentic AI and full stack engineering. If you are building something
        interesting, I would love to hear about it.
      </p>
      <a className="mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="act">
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
    </footer>
  )
}
