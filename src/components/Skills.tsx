import { skills } from '../data/skills'

export function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Area</th>
            <th scope="col">What I use</th>
            <th scope="col">Where I used it</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill.area}>
              <th scope="row">{skill.area}</th>
              <td>{skill.items}</td>
              <td>{skill.usedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
