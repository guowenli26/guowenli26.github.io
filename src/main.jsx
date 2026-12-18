import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './App.css'

// React mounts after initial URL processing. Preserve deep links when sharing sections.
if (location.hash) {
  requestAnimationFrame(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
