import { recognition } from '../data/recognition'

export function Recognition() {
  return (
    <section id="recognition">
      <h2>Recognition</h2>
      <ul className="awards">
        {recognition.map((award) => (
          <li key={award.title}>
            <h3>{award.title}</h3>
            <p className="from">{award.from}</p>
            <p>
              {award.reason} {award.project && <a href={`#${award.project}`}>See the project</a>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
