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
            title="AI engineering at Bank of America"
            intro="Simplified to what I can share publicly. Select a step to see which part does the work."
            projects={projects.filter((project) => project.client === 'Bank of America')}
          />
          <ProjectGroup
            id="platforms"
            tone="day"
            title="Cloud and payments at Verizon and PNC Bank"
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
