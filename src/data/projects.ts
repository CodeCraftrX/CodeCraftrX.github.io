import type { Project } from './types'

// Each project draws its own architecture diagram.
// column: position from left to right. lane: position from top to bottom (halves are allowed).
export const projects: Project[] = [
  {
    id: 'remediation',
    title: 'Vulnerability Remediation Agents',
    client: 'Bank of America',
    role: 'Agentic AI Engineer',
    result: {
      headline: '20+ teams',
      detail:
        'use all four agents to fix security findings faster. Colleagues in other countries have reached out about them too.',
    },
    problem:
      'Security scans report problems faster than teams can fix them, and each type needs a different fix: a SQL injection risk, an exposed password, an unsafe library or a code quality issue.',
    built:
      'Four agents inside VS Code and IntelliJ. The Checkmarx agent covers code, open source, API, container, infrastructure as code and supply chain findings. The SCA agent upgrades the unsafe library, then re-scans to confirm the vulnerability is gone.',
    reasoning:
      'The findings come from separate scanners, so each scanner has its own agent. Its instructions stay focused, and it can improve without affecting the others. A developer approves every change.',
    stack: [
      'AI agents',
      'prompt and context engineering',
      'SAST',
      'Checkmarx',
      'SCA',
      'SonarQube',
      'VS Code',
      'IntelliJ',
    ],
    diagram: {
      nodes: [
        { id: 'f', column: 1, lane: 2.5, label: 'Scan findings', detail: 'Opened in the IDE' },
        {
          id: 's',
          column: 2,
          lane: 1,
          label: 'Code scan agent',
          detail: 'SQL injection, exposed secrets',
        },
        {
          id: 'c',
          column: 2,
          lane: 2,
          label: 'Checkmarx agent',
          detail: 'Code, API, container, IaC',
        },
        {
          id: 'l',
          column: 2,
          lane: 3,
          label: 'SCA agent',
          detail: 'Upgrades open source libraries',
        },
        { id: 'q', column: 2, lane: 4, label: 'SonarQube agent', detail: 'Fixes flagged issues' },
        { id: 'r', column: 3, lane: 2.5, label: 'Re-scan', detail: 'Confirms it is gone' },
        { id: 'd', column: 4, lane: 2.5, label: 'Developer', detail: 'Approves the change' },
      ],
      edges: [
        ['f', 's'],
        ['f', 'c'],
        ['f', 'l'],
        ['f', 'q'],
        ['s', 'r'],
        ['c', 'r'],
        ['l', 'r'],
        ['q', 'r'],
        ['r', 'd'],
      ],
      steps: [
        { label: 'Read the findings', highlights: ['f'] },
        { label: 'The right agent makes the fix', highlights: ['s', 'c', 'l', 'q'] },
        { label: 'Scan again', highlights: ['r'] },
        { label: 'Developer approves', highlights: ['d'] },
      ],
    },
  },
  {
    id: 'mcp',
    title: 'MCP Server for AI Agents',
    client: 'Bank of America',
    role: 'Agentic AI Engineer',
    result: {
      headline: '30+ tools',
      detail: 'available to more than 10 AI agents through one server.',
    },
    problem:
      'Every agent needs access to internal tools. Connecting each agent to each tool separately repeats the work and the security risk.',
    built:
      'I set up an MCP server in Python with FastMCP and integrated it with the agent orchestrator, so other teams’ agents can discover its tools and call them.',
    reasoning:
      'A tool is added once and every permitted agent can use it. The server checks the caller’s token and role in one place, before any tool runs.',
    stack: [
      'Python',
      'FastMCP',
      'Model Context Protocol',
      'multi-agent orchestration',
      'token and role checks',
    ],
    diagram: {
      nodes: [
        {
          id: 'a',
          column: 1,
          lane: 1,
          label: 'AI agents',
          detail: '10+ connected',
        },
        {
          id: 'o',
          column: 2,
          lane: 1,
          label: 'Orchestrator',
          detail: 'Routes the work',
        },
        {
          id: 'k',
          column: 4,
          lane: 1,
          label: 'Access check',
          detail: 'Token and role',
        },
        {
          id: 'm',
          column: 3,
          lane: 1,
          label: 'MCP server',
          detail: 'FastMCP, Python',
        },
        {
          id: 't',
          column: 5,
          lane: 1,
          label: 'Tools',
          detail: '30+ registered',
        },
      ],
      edges: [
        ['a', 'o'],
        ['o', 'm'],
        ['m', 'k'],
        ['k', 't'],
      ],
      steps: [
        {
          label: 'Agent needs a tool',
          highlights: ['a'],
        },
        {
          label: 'Orchestrator routes it',
          highlights: ['o'],
        },
        {
          label: 'Server finds the tool',
          highlights: ['m'],
        },
        {
          label: 'Token and role checked',
          highlights: ['k'],
        },
        {
          label: 'Tool runs, result returns',
          highlights: ['t'],
        },
      ],
    },
  },
  {
    id: 'rag',
    title: 'Retrieval for Case Investigation',
    client: 'Bank of America',
    role: 'Agentic AI Engineer',
    result: {
      headline: 'Sourced answers',
      detail: 'so investigators can check where each one came from.',
    },
    problem:
      'The answer to a new case is often spread across past cases, notes, policies and procedures. Keyword search can miss the ones that are worded differently.',
    built:
      'A retrieval-augmented generation (RAG) flow that searches those documents by meaning and gives the model only the relevant passages.',
    reasoning:
      'The model answers from retrieved documents instead of its own memory, and shows its sources. That makes an answer something a person can verify.',
    stack: [
      'RAG',
      'vector search',
      'embeddings',
      'LLM API integration',
      'prompt and context engineering',
    ],
    diagram: {
      nodes: [
        {
          id: 'c',
          column: 1,
          lane: 1,
          label: 'Past cases',
          detail: 'And notes',
        },
        {
          id: 'g',
          column: 1,
          lane: 2,
          label: 'Policies',
          detail: 'And procedures',
        },
        {
          id: 'q',
          column: 1,
          lane: 3,
          label: 'Question',
          detail: 'From a new case',
        },
        {
          id: 'v',
          column: 2,
          lane: 1.5,
          label: 'Vector index',
          detail: 'Search by meaning',
        },
        {
          id: 'r',
          column: 3,
          lane: 1.5,
          label: 'Retrieve',
          detail: 'Closest passages',
        },
        {
          id: 'm',
          column: 4,
          lane: 1.5,
          label: 'LLM',
          detail: 'Writes from passages',
        },
        {
          id: 'o',
          column: 5,
          lane: 1.5,
          label: 'Answer',
          detail: 'With its sources',
        },
      ],
      edges: [
        ['c', 'v'],
        ['g', 'v'],
        ['v', 'r'],
        ['q', 'r'],
        ['r', 'm'],
        ['m', 'o'],
      ],
      steps: [
        {
          label: 'Index the documents',
          highlights: ['c', 'g', 'v'],
        },
        {
          label: 'Case raises a question',
          highlights: ['q'],
        },
        {
          label: 'Find close passages',
          highlights: ['r'],
        },
        {
          label: 'Write from those only',
          highlights: ['m'],
        },
        {
          label: 'Answer with sources',
          highlights: ['o'],
        },
      ],
    },
  },
  {
    id: 'marketplace',
    title: '5G Digital Services Marketplace',
    client: 'Verizon',
    role: 'Software Engineer',
    result: {
      headline: '1M+ requests a day',
      detail: 'served on AWS. Won a Best Innovation Award at TM Forum Catalyst.',
    },
    problem:
      'Customers needed one place to sign up for 5G services and have them provisioned, on a platform that holds up when demand jumps.',
    built:
      'Java and Spring Boot services on AWS, using Lambda and Fargate, with health checks, auto scaling and monitoring in CloudWatch.',
    reasoning:
      'Containers scale with demand behind a load balancer, which stops sending traffic to any container that fails its health check.',
    stack: [
      'Java',
      'Spring Boot',
      'API Gateway',
      'Cognito',
      'Lambda',
      'Fargate',
      'load balancer',
      'DynamoDB',
      'S3',
      'CloudWatch',
    ],
    diagram: {
      nodes: [
        {
          id: 'u',
          column: 1,
          lane: 2,
          label: 'Customer',
        },
        {
          id: 'c',
          column: 2,
          lane: 1,
          label: 'Cognito',
          detail: 'Sign-in',
        },
        {
          id: 'g',
          column: 2,
          lane: 2,
          label: 'API Gateway',
          detail: 'One entry point',
        },
        {
          id: 'l',
          column: 3,
          lane: 1,
          label: 'Lambda',
          detail: 'Short tasks',
        },
        {
          id: 'b',
          column: 3,
          lane: 3,
          label: 'Load balancer',
          detail: 'Health checks',
        },
        {
          id: 'f',
          column: 4,
          lane: 3,
          label: 'Fargate',
          detail: 'Auto scaling',
        },
        {
          id: 'd',
          column: 5,
          lane: 2,
          label: 'Data',
          detail: 'DynamoDB, S3',
        },
      ],
      edges: [
        ['u', 'g'],
        ['g', 'c'],
        ['g', 'l'],
        ['g', 'b'],
        ['b', 'f'],
        ['l', 'd'],
        ['f', 'd'],
      ],
      steps: [
        {
          label: 'Request arrives',
          highlights: ['u', 'g'],
        },
        {
          label: 'Identity is checked',
          highlights: ['c'],
        },
        {
          label: 'Lambda runs short tasks',
          highlights: ['l'],
        },
        {
          label: 'Containers share the load',
          highlights: ['b', 'f'],
        },
        {
          label: 'Data is stored',
          highlights: ['d'],
        },
      ],
    },
  },
  {
    id: 'caching',
    title: 'Caching Microservice',
    client: 'Verizon',
    role: 'Software Engineer',
    result: {
      headline: 'Under 200 ms',
      detail: 'response time, down from 2.2 seconds.',
    },
    problem:
      'Applications waited on several slow third-party systems every time they needed data, so users waited too.',
    built:
      'A Java Spring Boot microservice that collects the data on a schedule with cron jobs and keeps it ready in Redis.',
    reasoning:
      'Slow systems are called in the background, never while a user waits. Writes go to the primary and reads to the replica, so neither slows the other. The trade-off is that data is only as fresh as the last scheduled run.',
    stack: ['Java', 'Spring Boot', 'cron jobs', 'Redis primary and replica', 'microservices'],
    diagram: {
      nodes: [
        {
          id: 's',
          column: 1,
          lane: 1,
          label: 'Third-party systems',
          detail: 'Slow to respond',
        },
        {
          id: 'j',
          column: 2,
          lane: 1,
          label: 'Cron jobs',
          detail: 'Spring Boot',
        },
        {
          id: 'p',
          column: 3,
          lane: 1,
          label: 'Redis primary',
          detail: 'Writes',
        },
        {
          id: 'r',
          column: 3,
          lane: 2,
          label: 'Redis replica',
          detail: 'Reads',
        },
        {
          id: 'a',
          column: 2,
          lane: 2,
          label: 'Service API',
          detail: 'Spring Boot',
        },
        {
          id: 'u',
          column: 1,
          lane: 2,
          label: 'Applications',
          detail: 'Ask for data',
        },
      ],
      edges: [
        ['s', 'j'],
        ['j', 'p'],
        ['p', 'r'],
        ['r', 'a'],
        ['a', 'u'],
      ],
      steps: [
        {
          label: 'Collect on a schedule',
          highlights: ['s', 'j'],
        },
        {
          label: 'Write to the primary',
          highlights: ['p'],
        },
        {
          label: 'Copy to the replica',
          highlights: ['r'],
        },
        {
          label: 'Read from the replica',
          highlights: ['a'],
        },
        {
          label: 'Reply in under 200 ms',
          highlights: ['u'],
        },
      ],
    },
  },
  {
    id: 'reconciliation',
    title: 'Payment Reconciliation',
    client: 'PNC Bank',
    role: 'Software Engineer',
    result: {
      headline: '73% less manual work',
      detail: 'in reconciling payments.',
    },
    problem:
      'In the Global Payments internet banking application, comparing payments with ledger records took a lot of work by hand.',
    built:
      'Python and Flask APIs for reconciliation, and the React screens that use them, owned from the endpoint through to the interface.',
    reasoning:
      'Every request carries a signed token that the API verifies, and role-based access then limits what that user can see or do. Payment data needs both checks.',
    stack: ['Python', 'Flask', 'React', 'OAuth 2.0', 'JWT', 'role-based access control'],
    diagram: {
      nodes: [
        {
          id: 'u',
          column: 1,
          lane: 1.5,
          label: 'React UI',
          detail: 'Reconciliation screens',
        },
        {
          id: 'o',
          column: 2,
          lane: 1.5,
          label: 'Sign-in',
          detail: 'OAuth 2.0, JWT',
        },
        {
          id: 'a',
          column: 3,
          lane: 1.5,
          label: 'Flask APIs',
          detail: 'Token and role checked',
        },
        {
          id: 'p',
          column: 4,
          lane: 1,
          label: 'Payments',
        },
        {
          id: 'l',
          column: 4,
          lane: 2,
          label: 'Ledger',
        },
      ],
      edges: [
        ['u', 'o'],
        ['o', 'a'],
        ['a', 'p'],
        ['a', 'l'],
      ],
      steps: [
        {
          label: 'User opens a screen',
          highlights: ['u'],
        },
        {
          label: 'Signed token is issued',
          highlights: ['o'],
        },
        {
          label: 'API checks token and role',
          highlights: ['a'],
        },
        {
          label: 'Records are compared',
          highlights: ['p', 'l'],
        },
      ],
    },
  },
]
