import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { getRoute } from './routes'
import './styles/base.css'
import './styles/instrument.css'
import './styles/editorial.css'
import './styles/pages.css'
import './styles/project-motion.css'
import './styles/interactive-objects.css'

const pathname = window.location.pathname
const root = document.getElementById('root')
const application = <App pathname={pathname} />
const route = getRoute(pathname)

if (root.dataset.prerenderedPath === route.path) {
  hydrateRoot(root, application)
} else {
  document.title = route.title
  createRoot(root).render(application)
}
