import type { ResearchProject } from './types'

export const research: ResearchProject[] = [
  {
    title: 'Storm Narratives',
    summary:
      'The goal was to understand the destruction storms cause and to anticipate the next disaster from historical climate patterns. I built a Python pipeline that cleaned more than 2 million NOAA storm records, extracted text from newspaper articles and scored its tone. It gave the research a structured history of 25+ storm types to learn from.',
    stack: ['Python', 'Pandas', 'NLTK', 'VADER', 'pdfplumber'],
  },
  {
    title: 'Geospatial Analysis App',
    summary:
      'Researchers were preparing files, loading a database and running spatial models by hand. I built a web application that automates that process: they upload their data, and the app runs the analysis and presents the results on an interactive map. It supported studies of dengue and other diseases, and of housing prices across counties.',
    stack: ['Flask', 'PostgreSQL', 'GeoPandas', 'PySAL', 'MGWR'],
    codeUrl: 'https://github.com/CodeCraftrX/geospatialDataVisualization',
  },
]
