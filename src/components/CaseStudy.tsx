import type { Project } from '../data/types'
import { ArchitectureDiagram } from './ArchitectureDiagram'

export function CaseStudy({ project }: { project: Project }) {
  return (
    <article className="case" id={project.id}>
      <header>
        <div>
          <h3 data-loop>{project.title}</h3>
          <p>
            {project.client}, {project.role}
          </p>
        </div>
        <p className="res">
          <b>{project.result.headline}</b> {project.result.detail}
        </p>
      </header>
      <ArchitectureDiagram title={project.title} diagram={project.diagram} />
      <div className="why">
        <div>
          <h4>Context</h4>
          <p>{project.context}</p>
        </div>
        <div>
          <h4>Solution</h4>
          <p>{project.solution}</p>
        </div>
        <div>
          <h4>Design decisions</h4>
          <p>{project.decisions}</p>
        </div>
      </div>
      <p className="stack">
        <b>Technologies</b> {project.stack.join(', ')}
      </p>
    </article>
  )
}
