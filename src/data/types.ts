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

/** A call and its answer, drawn as two labelled arrows between neighbouring nodes. */
export interface Exchange {
  from: string
  to: string
  request: string
  response: string
}

/** A dashed outline around the nodes that belong to one service. */
export interface Boundary {
  label: string
  nodes: string[]
}

export interface Diagram {
  nodes: DiagramNode[]
  /** Pairs of node ids: [from, to]. */
  edges: string[][]
  exchanges?: Exchange[]
  boundary?: Boundary
  steps: DiagramStep[]
}

export interface Project {
  id: string
  title: string
  client: string
  role: string
  result: { headline: string; detail: string }
  context: string
  solution: string
  decisions: string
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
  title?: string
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
