import { skills } from '../data/skills'

export function Skills() {
  return (
    <section id="skills">
      <h2>Technical skills</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Area</th>
            <th scope="col">Technologies and practices</th>
            <th scope="col">Applied at</th>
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
