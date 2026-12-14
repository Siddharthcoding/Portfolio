import { renderToString } from 'react-dom/server'
import App from './App'
import { site } from './data/site'
import { routes } from './routes'

export { routes, site }
export const render = pathname => renderToString(<App pathname={pathname} />)
