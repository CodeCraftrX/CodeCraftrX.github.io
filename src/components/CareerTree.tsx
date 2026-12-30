import { career } from '../data/career'

/** The trunk is time, each role is a branch, and each branch ends in a result. */
export function CareerTree() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <p className="sub">
        Each role branches into what I built there and what came of it. Select a project to see its
        architecture.
      </p>
      <i data-spine aria-hidden="true" />
      <ol className="tree">
        {career.map((role) => (
          <li className="role" key={role.place}>
            <div className="who">
              <h3>{role.place}</h3>
              <p>{role.title}</p>
              <p className="d">
                {role.dates}
                {role.employer && (
                  <>
                    <br />
                    Through {role.employer}
                  </>
                )}
              </p>
            </div>
            {role.branches.length > 0 && (
              <ul>
                {role.branches.map((branch) => (
                  <li key={branch.label}>
                    {branch.target ? (
                      <a href={`#${branch.target}`}>{branch.label}</a>
                    ) : (
                      <strong>{branch.label}</strong>
                    )}
                    <span>{branch.outcome}</span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
