import type { Principle, SkillArea } from './types'

export const skills: SkillArea[] = [
  {
    area: 'AI engineering',
    items:
      'AI agents, multi-agent orchestration, MCP servers with FastMCP, RAG, vector search, prompt engineering, context engineering, LLM API integration',
    usedAt: 'Bank of America',
  },
  {
    area: 'Microservices and APIs',
    items: 'Python, FastAPI, Flask, Java, Spring Boot, microservice design, API development',
    usedAt: 'Bank of America, PNC Bank, Verizon, Georgia State',
  },
  {
    area: 'Frontend',
    items: 'React, JavaScript, TypeScript',
    usedAt: 'PNC Bank',
  },
  {
    area: 'Cloud and data',
    items:
      'AWS (Lambda, Fargate, API Gateway, Cognito, DynamoDB, S3, CloudWatch), Redis, PostgreSQL, Oracle',
    usedAt: 'Verizon, PNC Bank, Georgia State',
  },
  {
    area: 'System design',
    items: 'Load balancing, auto scaling, caching, API gateways, monitoring and logging',
    usedAt: 'Verizon',
  },
  {
    area: 'Delivery',
    items: 'Docker, Kubernetes, CI/CD, GitHub Actions, Jenkins, Git',
    usedAt: 'Across roles',
  },
  {
    area: 'Security',
    items:
      'Authentication, authorization, OAuth 2.0, JWT, role-based access, vulnerability remediation across SAST, SCA (open source), IaC, API, container and supply chain findings, Checkmarx, SonarQube',
    usedAt: 'Bank of America, PNC Bank',
  },
]

export const principles: Principle[] = [
  {
    name: 'Own the outcome',
    evidence: 'Delivered four remediation agents that 20+ teams now use.',
  },
  {
    name: 'Automate the manual work',
    evidence: 'Automated payment reconciliation at PNC Bank, reducing manual work by 73%.',
  },
  {
    name: 'Keep learning',
    evidence:
      'Progressed from Java and AWS to agentic AI, with a master’s degree and two years of research along the way.',
  },
  {
    name: 'Verify before release',
    evidence: 'Automated fixes are re-scanned, then approved by a developer.',
  },
  {
    name: 'Measure the result',
    evidence: 'Reduced response times at Verizon from 2.2 seconds to under 200 ms.',
  },
]
