import { CareerTree } from './components/CareerTree'
import { Contact } from './components/Contact'
import { Film } from './components/Film'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Principles } from './components/Principles'
import { ProjectGroup } from './components/ProjectGroup'
import { Recognition } from './components/Recognition'
import { Research } from './components/Research'
import { Skills } from './components/Skills'
import { Thread } from './components/Thread'
import { projects } from './data/projects'

export function App() {
  return (
    <>
      <Nav />
      <div className="page">
        <Thread />
        <main>
          <Hero />
          <CareerTree />
          <Recognition />
          <Skills />
          <ProjectGroup
            id="work"
            tone="night"
            title="Agentic AI systems"
            intro="Specialized agents and a shared MCP server, in use by teams across Bank of America. Diagrams are simplified for public sharing. Select a step to trace it."
            projects={projects.filter((project) => project.client === 'Bank of America')}
          />
          <ProjectGroup
            id="platforms"
            tone="day"
            title="Distributed cloud and payment systems"
            intro="A marketplace serving over a million requests a day, a cache that cut response times by more than 90%, and automated payment reconciliation, built for Verizon and PNC Bank."
            projects={projects.filter((project) => project.client !== 'Bank of America')}
          />
          <Research />
          <Principles />
          <Film />
        </main>
      </div>
      <Contact />
    </>
  )
}
