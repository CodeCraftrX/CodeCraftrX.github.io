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
        outcome: 'Code scan, Checkmarx, SCA and SonarQube, used by 20+ teams',
        target: 'remediation',
      },
      {
        label: 'MCP Server for AI Agents',
        outcome: '30+ tools, 10+ agents',
        target: 'mcp',
      },
      {
        label: 'Retrieval for Case Investigation',
        outcome: 'Answers with sources',
        target: 'rag',
      },
      {
        label: 'Recognition',
        outcome: 'Agents featured across the bank, with interest from other countries',
      },
    ],
  },
  {
    place: 'Georgia State University',
    title: 'Graduate Research Assistant',
    dates: 'Aug 2023 to May 2025',
    branches: [
      {
        label: 'Storm Narratives',
        outcome: '2M+ records analyzed',
        target: 'research',
      },
      {
        label: 'Geospatial Analysis App',
        outcome: 'Automated a manual research process',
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
        label: 'Payment Reconciliation',
        outcome: '73% less manual work',
        target: 'reconciliation',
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
        label: '5G Services Marketplace',
        outcome: '1M+ requests a day',
        target: 'marketplace',
      },
      {
        label: 'Caching Microservice',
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
    title: 'B.Tech in Computer Science',
    dates: '2015 to 2019',
    branches: [],
  },
]
