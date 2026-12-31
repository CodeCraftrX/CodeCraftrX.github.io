import type { ResearchProject } from './types'

export const research: ResearchProject[] = [
  {
    title: 'Storm Narratives Pipeline',
    summary:
      'Research into the damage storms cause and how historical climate patterns can help anticipate future disasters. I built a Python pipeline that processes more than 2 million NOAA storm records alongside newspaper articles, with text extraction and sentiment analysis, producing a structured dataset across 25+ storm types.',
    stack: ['Python', 'Pandas', 'NLTK', 'VADER', 'pdfplumber'],
  },
  {
    title: 'Automated Geospatial Analysis',
    summary:
      'Researchers studying dengue, other diseases and housing prices prepared files, loaded databases and ran every model by hand. I built the software that automated it. The application reads the available datasets from the database, validates uploaded map files, tunes two spatial models automatically, and delivers side-by-side county maps with full statistical reports. Hands-on analysis became a few clicks.',
    stack: ['Python', 'Flask', 'PostgreSQL', 'GeoPandas', 'PySAL', 'GWR and MGWR spatial models'],
    codeUrl: 'https://github.com/CodeCraftrX/geospatialDataVisualization',
  },
]
