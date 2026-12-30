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
    items: 'Microservice design, API development, Java, Spring Boot, Python, Flask, FastAPI',
    usedAt: 'Bank of America, PNC Bank, Verizon',
  },
  {
    area: 'Frontend',
    items: 'React, JavaScript, TypeScript',
    usedAt: 'PNC Bank',
  },
  {
    area: 'Cloud and data',
    items:
      'AWS (Lambda, Fargate, API Gateway, Cognito, DynamoDB, S3, CloudWatch), Redis, PostgreSQL',
    usedAt: 'Verizon, Georgia State',
  },
  {
    area: 'System design',
    items: 'Load balancing, auto scaling, caching, API gateways, monitoring and logging',
    usedAt: 'Verizon',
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
    name: 'Ownership',
    evidence: 'Built the remediation agents that 20+ teams now use.',
  },
  {
    name: 'Invent and Simplify',
    evidence: 'Turned hand reconciliation at PNC Bank into 73% less manual work.',
  },
  {
    name: 'Learn and Be Curious',
    evidence:
      'Moved from Java and AWS to AI agents, with a master’s degree and two years of research in between.',
  },
  {
    name: 'Insist on the Highest Standards',
    evidence: 'Every automated fix is scanned again and approved by a developer.',
  },
  {
    name: 'Deliver Results',
    evidence: 'Cut Verizon response times from 2.2 seconds to under 200 ms.',
  },
]
