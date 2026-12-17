import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs), so hydrate them; the dev server renders fresh.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
