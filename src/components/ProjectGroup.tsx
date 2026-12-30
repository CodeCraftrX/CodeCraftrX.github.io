import type { Project } from '../data/types'
import { CaseStudy } from './CaseStudy'

interface Props {
  id: string
  tone: 'day' | 'night'
  title: string
  intro?: string
  projects: Project[]
}

export function ProjectGroup({ id, tone, title, intro, projects }: Props) {
  return (
    <section id={id} className={tone}>
      <h2>{title}</h2>
      {intro && <p className="sub">{intro}</p>}
      {projects.map((project) => (
        <CaseStudy key={project.id} project={project} />
      ))}
    </section>
  )
}
