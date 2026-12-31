import { principles } from '../data/skills'

export function Principles() {
  return (
    <section id="lead">
      <h2>Engineering principles</h2>
      <dl>
        {principles.map((principle) => (
          <div key={principle.name}>
            <dt>{principle.name}</dt>
            <dd>{principle.evidence}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
