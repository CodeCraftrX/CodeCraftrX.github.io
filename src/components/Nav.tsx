import { profile } from '../data/profile'

export function Nav() {
  return (
    <nav aria-label="Main">
      <a href="#top">{profile.name}</a>
      <a href="#experience">Experience</a>
      <a href="#skills">Skills</a>
      <a href="#work">Projects</a>
      <a className="btn" href={`mailto:${profile.email}`}>
        Email me
      </a>
    </nav>
  )
}
