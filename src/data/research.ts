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
      'A statewide average hides what happens in each county. I built a web application that reveals it: researchers choose a dataset, and it fits and compares two spatial regression models (GWR and MGWR), tunes them automatically, and returns county-level maps with full statistical summaries. It automated a manual workflow and supported studies of dengue and other diseases, and of housing prices by county.',
    stack: ['Flask', 'PostgreSQL', 'GeoPandas', 'PySAL', 'MGWR'],
    codeUrl: 'https://github.com/CodeCraftrX/geospatialDataVisualization',
  },
]
