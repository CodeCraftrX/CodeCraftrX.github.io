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
      detail: 'use the four agents to resolve security findings faster.',
    },
    context:
      'Engineering teams receive findings from several security scanners, and each type calls for a different fix. Resolving them by hand takes engineering time and leaves known vulnerabilities open for longer.',
    solution:
      'Four AI agents integrated into VS Code and IntelliJ, one per scanner. Each interprets its findings, applies the fix and re-scans to confirm the issue is resolved. The Checkmarx agent covers code, open source, API, container, infrastructure as code and supply chain findings.',
    decisions:
      'One agent per scanner keeps each set of instructions focused and lets the agents evolve independently. A developer reviews and approves every change, so accountability stays with the engineering team.',
    stack: [
      'AI agents',
      'prompt and context engineering',
      'SAST',
      'SCA',
      'Checkmarx',
      'SonarQube',
      'VS Code',
      'IntelliJ',
    ],
    diagram: {
      nodes: [
        {
          id: 'f',
          column: 1,
          lane: 2.5,
          label: 'Scan findings',
          detail: 'Shown in the editor',
        },
        {
          id: 's',
          column: 2,
          lane: 1,
          label: 'Code scan agent',
          detail: 'Injection, exposed secrets',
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
          detail: 'Open source libraries',
        },
        {
          id: 'q',
          column: 2,
          lane: 4,
          label: 'SonarQube agent',
          detail: 'Code quality issues',
        },
        {
          id: 'r',
          column: 3,
          lane: 2.5,
          label: 'Re-scan',
          detail: 'Verifies the fix',
        },
        {
          id: 'd',
          column: 4,
          lane: 2.5,
          label: 'Developer',
          detail: 'Reviews and approves',
        },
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
        {
          label: 'Findings received',
          highlights: ['f'],
        },
        {
          label: 'Agent applies the fix',
          highlights: ['s', 'c', 'l', 'q'],
        },
        {
          label: 'Re-scan verifies it',
          highlights: ['r'],
        },
        {
          label: 'Developer approves',
          highlights: ['d'],
        },
      ],
    },
  },
  {
    id: 'mcp',
    title: 'Shared MCP Platform for AI Agents',
    client: 'Bank of America',
    role: 'Agentic AI Engineer',
    result: {
      headline: '30+ tools',
      detail:
        'behind one access-controlled server, used by more than 10 AI agents, including our case investigation agent.',
    },
    context:
      'AI agents built by different teams need controlled access to internal tools. Integrating every agent with every tool separately duplicates effort and makes access harder to govern.',
    solution:
      'A Python MCP server built with FastMCP and integrated with the agent orchestrator. Our team operates it and adds tools for agents built by other teams. Our case investigation agent follows the same process as a human investigator: it reviews the case details, retrieves relevant past cases, notes, policies and procedures through RAG, weighs the evidence, and determines whether the case is valid.',
    decisions:
      'Each tool is integrated once and governed in one place, with token and role checks before every call. The investigation agent bases its decisions on retrieved evidence and cites its sources, so investigators can verify the outcome.',
    stack: [
      'Python',
      'FastMCP',
      'Model Context Protocol',
      'multi-agent orchestration',
      'RAG',
      'vector search',
      'LLM API integration',
    ],
    diagram: {
      nodes: [
        {
          id: 'i',
          column: 1,
          lane: 1,
          label: 'Investigation agent',
          detail: 'Our team',
        },
        {
          id: 'a',
          column: 1,
          lane: 2,
          label: 'Other agents',
          detail: 'Other teams',
        },
        {
          id: 'o',
          column: 2,
          lane: 1.5,
          label: 'Orchestrator',
          detail: 'Routes requests',
        },
        {
          id: 'm',
          column: 3,
          lane: 1.5,
          label: 'MCP server',
          detail: 'FastMCP, Python',
        },
        {
          id: 'k',
          column: 4,
          lane: 1.5,
          label: 'Access control',
          detail: 'Token and role',
        },
        {
          id: 'r',
          column: 5,
          lane: 1,
          label: 'RAG search',
          detail: 'Cases, notes, policies',
        },
        {
          id: 't',
          column: 5,
          lane: 2,
          label: 'Other tools',
          detail: '30+ in total',
        },
      ],
      edges: [
        ['i', 'o'],
        ['a', 'o'],
        ['o', 'm'],
        ['m', 'k'],
        ['k', 'r'],
        ['k', 't'],
      ],
      steps: [
        {
          label: 'Case details reviewed',
          highlights: ['i'],
        },
        {
          label: 'Agent requests a tool',
          highlights: ['i', 'o'],
        },
        {
          label: 'Access verified',
          highlights: ['m', 'k'],
        },
        {
          label: 'RAG retrieves evidence',
          highlights: ['r'],
        },
        {
          label: 'Case validity determined',
          highlights: ['i'],
        },
      ],
    },
  },
  {
    id: 'marketplace',
    title: 'Digital Services Marketplace',
    client: 'Verizon',
    role: 'Software Engineer',
    result: {
      headline: '1M+ requests a day',
      detail: 'served on AWS. Winner of a TM Forum Catalyst Best Innovation Award.',
    },
    context:
      'Verizon customers needed a single marketplace to order 5G services and have them provisioned, on a platform that could absorb changes in demand.',
    solution:
      'Java and Spring Boot microservices on AWS. Cognito manages sign-in and API Gateway routes each request to the right API. The Spring Boot applications run in containers on Fargate, Lambda runs the serverless functions, and data is stored in DynamoDB and S3.',
    decisions:
      'As traffic grows, auto scaling adds containers and the load balancer distributes requests across the healthy ones. CloudWatch provides the monitoring and logs needed to operate the platform.',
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
          detail: 'Verifies identity',
        },
        {
          id: 'g',
          column: 2,
          lane: 2,
          label: 'API Gateway',
          detail: 'Routes each request',
        },
        {
          id: 'l',
          column: 3,
          lane: 1,
          label: 'Lambda',
          detail: 'Serverless functions',
        },
        {
          id: 'b',
          column: 3,
          lane: 3,
          label: 'Load balancer',
          detail: 'Distributes traffic',
        },
        {
          id: 'f',
          column: 4,
          lane: 3,
          label: 'Fargate',
          detail: 'Runs the containers',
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
        { label: 'Request received', highlights: ['u'] },
        { label: 'Identity verified', highlights: ['c'] },
        { label: 'Routed to the right API', highlights: ['g'] },
        { label: 'Containers scale with traffic', highlights: ['b', 'f'] },
        { label: 'Data stored', highlights: ['d'] },
      ],
    },
  },
  {
    id: 'caching',
    title: 'Low-Latency Caching Microservice',
    client: 'Verizon',
    role: 'Software Engineer',
    result: {
      headline: 'Under 200 ms',
      detail: 'response time, down from 2.2 seconds: a reduction of more than 90%.',
    },
    context:
      'Applications relied on several third-party systems with slow response times, and every user request carried that delay.',
    solution:
      'A Java Spring Boot microservice that answers user requests directly from Redis instead of calling third-party systems. In the background, scheduled jobs collect data from those systems and keep the cache up to date.',
    decisions:
      'The request path and the refresh path are separate, so a slow third-party system never delays a user. Writes go to the Redis primary and reads to a replica, which isolates the two workloads. The trade-off is freshness: data is as current as the last scheduled run.',
    stack: ['Java', 'Spring Boot', 'cron jobs', 'Redis primary and replica'],
    diagram: {
      nodes: [
        { id: 'u', column: 1, lane: 1, label: 'User', detail: 'Through the application' },
        { id: 'a', column: 2, lane: 1, label: 'Service API', detail: 'Spring Boot' },
        { id: 'r', column: 3, lane: 1, label: 'Redis replica', detail: 'Serves reads' },
        {
          id: 's',
          column: 1,
          lane: 2,
          label: 'Third-party systems',
          detail: 'High response times',
        },
        { id: 'j', column: 2, lane: 2, label: 'Scheduled jobs', detail: 'Cron, Spring Boot' },
        { id: 'p', column: 3, lane: 2, label: 'Redis primary', detail: 'Handles writes' },
      ],
      edges: [
        ['s', 'j'],
        ['j', 'p'],
        ['p', 'r'],
      ],
      exchanges: [
        { from: 'u', to: 'a', request: 'Request', response: 'Response' },
        { from: 'a', to: 'r', request: 'Read', response: 'Cached data' },
      ],
      boundary: { label: 'Caching microservice', nodes: ['a', 'r', 'j', 'p'] },
      steps: [
        { label: 'User sends a request', highlights: ['u', 'a'] },
        { label: 'API reads the cache', highlights: ['a', 'r'] },
        { label: 'Response returns from cache', highlights: ['r', 'a', 'u'] },
        { label: 'Jobs collect new data', highlights: ['s', 'j'] },
        { label: 'Cache is refreshed', highlights: ['p', 'r'] },
      ],
    },
  },
  {
    id: 'reconciliation',
    title: 'Automated Payment Reconciliation',
    client: 'PNC Bank',
    role: 'Software Engineer',
    result: {
      headline: '73% less manual work',
      detail: 'in payment reconciliation.',
    },
    context:
      'In the Global Payments internet banking application, reconciling payments with ledger records depended on manual comparison.',
    solution:
      'Python FastAPI services that compare payment records with ledger records automatically, and a React interface where users review the results. Delivered end to end, from the API to the screen.',
    decisions:
      'Users sign in through OAuth 2.0, and the interface sends the signed JWT with every request. The API validates that token, then role-based access control decides which payment data and actions the user can reach. The check runs on the server, before any payment data is returned.',
    stack: ['Python', 'FastAPI', 'React', 'OAuth 2.0', 'JWT', 'role-based access control'],
    diagram: {
      nodes: [
        { id: 'u', column: 1, lane: 1, label: 'User', detail: 'Reviews payments' },
        { id: 'w', column: 2, lane: 1, label: 'React UI', detail: 'Global Payments' },
        { id: 'o', column: 2, lane: 2, label: 'OAuth 2.0', detail: 'Issues a JWT' },
        { id: 'a', column: 3, lane: 1, label: 'FastAPI', detail: 'Validates the JWT' },
        { id: 'r', column: 4, lane: 1, label: 'Role-based access', detail: 'To payment data' },
        { id: 'e', column: 4, lane: 2, label: 'Reconcile', detail: 'Compares records' },
        { id: 'p', column: 5, lane: 1, label: 'Payments', detail: 'Payment records' },
        { id: 'l', column: 5, lane: 2, label: 'Ledger', detail: 'Ledger records' },
      ],
      edges: [
        ['u', 'w'],
        ['p', 'e'],
        ['l', 'e'],
      ],
      exchanges: [
        { from: 'w', to: 'o', request: 'Sign in', response: 'JWT' },
        { from: 'w', to: 'a', request: 'Request', response: 'Results' },
        { from: 'a', to: 'r', request: 'Role', response: 'Results' },
        { from: 'r', to: 'e', request: 'Allowed', response: 'Results' },
      ],
      steps: [
        { label: 'User signs in', highlights: ['u', 'w', 'o'] },
        { label: 'API validates the token', highlights: ['w', 'a'] },
        { label: 'Role limits payment data', highlights: ['r'] },
        { label: 'Records compared', highlights: ['e', 'p', 'l'] },
        { label: 'Permitted results shown', highlights: ['r', 'a', 'w', 'u'] },
      ],
    },
  },
]
