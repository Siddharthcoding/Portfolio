import { createServer } from 'node:http'
import activity from '../api/activity.js'
import { site } from '../src/data/site.js'

// A static deployment can use this service without moving the portfolio domain.
export function createActivityServer(origin = site.url) {
  return createServer(async (req, res) => {
    const path = req.url.split('?')[0]
    if (path === '/health') return res.writeHead(200).end('OK')
    if (path !== '/api/activity') return res.writeHead(404).end()

    res.setHeader('Vary', 'Origin')
    if (req.headers.origin && req.headers.origin !== origin) {
      return res.writeHead(403).end()
    }
    res.setHeader('Access-Control-Allow-Origin', origin)
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST')
      return res.writeHead(204).end()
    }
    try {
      await activity(req, res)
    } catch (error) {
      console.error('Activity service error', error)
      res.writeHead(500).end()
    }
  })
}
