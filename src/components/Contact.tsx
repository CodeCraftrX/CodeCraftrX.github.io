import { profile } from '../data/profile'

export function Contact() {
  return (
    <footer id="contact">
      <h2>Get in touch</h2>
      <p className="sub">
        I am interested in agentic AI and full stack engineering roles, and would be glad to discuss
        any of these systems in more detail.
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
