import { profile } from '../data/profile'

export function Contact() {
  return (
    <footer id="contact">
      <h2>Let’s talk</h2>
      <p className="sub">
        I’m interested in agentic AI and full stack engineering roles, and happy to walk through any
        of these systems.
      </p>
      <a className="mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="act">
        <a className="btn o" href={profile.resume} target="_blank" rel="noopener">
          Resume
        </a>
        <a className="btn o" href={profile.linkedin}>
          LinkedIn
        </a>
        <a className="btn o" href={profile.github}>
          GitHub
        </a>
      </div>
    </footer>
  )
}
