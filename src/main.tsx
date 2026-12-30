import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './styles/site.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build already contains the page's HTML, so React attaches to it.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
