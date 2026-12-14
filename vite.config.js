import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import activity from './api/activity.js'

function serveActivity(server) {
  server.middlewares.use('/api/activity', (req, res, next) => activity(req, res).catch(next))
}

export default defineConfig({
  plugins: [react(), {
    name: 'coding-activity',
    configureServer: serveActivity,
    configurePreviewServer: serveActivity,
  }],
  build: {
    manifest: true,
  },
  server: {
    port: 5173,
    host: '127.0.0.1',
  }
})
