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
      'What drives disease or housing prices in one county may not matter in the next. I built a web application that shows researchers where each factor matters most. They choose a dataset, and it runs two spatial models, compares them and maps the results for every county. A workflow once done by hand now takes a few clicks, and it supported studies of dengue, other diseases and housing prices.',
    stack: ['Flask', 'PostgreSQL', 'GeoPandas', 'PySAL', 'GWR and MGWR spatial models'],
    codeUrl: 'https://github.com/CodeCraftrX/geospatialDataVisualization',
  },
]
