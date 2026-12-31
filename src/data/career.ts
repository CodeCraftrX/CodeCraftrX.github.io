import type { Role } from './types'

// Newest first. A branch with a target links to that section or project id.
export const career: Role[] = [
  {
    place: 'Bank of America',
    title: 'Agentic AI Engineer',
    dates: 'Aug 2025 to present',
    employer: 'Synechron',
    branches: [
      {
        label: 'Vulnerability Remediation Agents',
        outcome: 'Used by 20+ teams',
        target: 'remediation',
      },
      {
        label: 'Shared MCP Platform',
        outcome: '30+ tools shared across teams',
        target: 'mcp',
      },
      {
        label: 'Case Investigation Agent',
        outcome: 'Evidence-based decisions with RAG',
        target: 'mcp',
      },
      {
        label: 'Recognition',
        outcome: 'Featured on the bank’s internal website',
      },
    ],
  },
  {
    place: 'Georgia State University',
    title: 'Graduate Research Assistant',
    dates: 'Aug 2023 to May 2025',
    branches: [
      {
        label: 'Storm Narratives Pipeline',
        outcome: '2M+ records processed',
        target: 'research',
      },
      {
        label: 'Automated Geospatial Analysis',
        outcome: 'From manual analysis to a few clicks',
        target: 'research',
      },
      {
        label: 'MS in Computer Science',
        outcome: 'Completed 2025',
      },
    ],
  },
  {
    place: 'PNC Bank',
    title: 'Software Engineer',
    dates: 'Jun 2022 to Jul 2023',
    employer: 'CGI',
    branches: [
      {
        label: 'Automated Payment Reconciliation',
        outcome: '73% less manual work',
        target: 'reconciliation',
      },
      {
        label: 'Legacy Application Modernization',
        outcome: 'From one codebase to an independent React frontend and backend',
      },
    ],
  },
  {
    place: 'Verizon',
    title: 'Software Engineer',
    dates: 'Jul 2019 to May 2022',
    employer: 'Cognizant',
    branches: [
      {
        label: 'Digital Services Marketplace',
        outcome: '1M+ requests a day',
        target: 'marketplace',
      },
      {
        label: 'Low-Latency Caching Microservice',
        outcome: '2.2 s to under 200 ms',
        target: 'caching',
      },
      {
        label: 'Best Innovation Award',
        outcome: 'TM Forum Catalyst',
      },
      {
        label: 'Star Performer Award',
        outcome: 'Cognizant',
      },
    ],
  },
  {
    place: 'Sree Vidyanikethan Engineering College',
    dates: 'Jun 2015 to May 2019',
    branches: [{ label: 'B.Tech in Computer Science', outcome: 'Completed 2019' }],
  },
]
