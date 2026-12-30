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
          <h4>Problem</h4>
          <p>{project.problem}</p>
        </div>
        <div>
          <h4>What I built</h4>
          <p>{project.built}</p>
        </div>
        <div>
          <h4>Why this design</h4>
          <p>{project.reasoning}</p>
        </div>
      </div>
      <p className="stack">
        <b>Built with</b> {project.stack.join(', ')}
      </p>
    </article>
  )
}
