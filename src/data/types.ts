export interface DiagramNode {
  id: string
  column: number
  lane: number
  label: string
  detail?: string
}

export interface DiagramStep {
  label: string
  /** Ids of the nodes that do the work in this step. */
  highlights: string[]
}

export interface Diagram {
  nodes: DiagramNode[]
  /** Pairs of node ids: [from, to]. */
  edges: string[][]
  steps: DiagramStep[]
}

export interface Project {
  id: string
  title: string
  client: string
  role: string
  result: { headline: string; detail: string }
  problem: string
  built: string
  reasoning: string
  stack: string[]
  diagram: Diagram
}

export interface Branch {
  label: string
  outcome: string
  target?: string
}

export interface Role {
  place: string
  title: string
  dates: string
  employer?: string
  branches: Branch[]
}

export interface SkillArea {
  area: string
  items: string
  usedAt: string
}

export interface Principle {
  name: string
  evidence: string
}

export interface ResearchProject {
  title: string
  summary: string
  stack: string[]
  codeUrl?: string
}

export interface Award {
  title: string
  from: string
  reason: string
  /** Id of the project the award was for. */
  project?: string
}
