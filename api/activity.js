import { refreshProfiles } from '../server/profiles.js'

let latest = {}
let refreshed = []
let expires = 0
let pending

// Coalesce concurrent requests and retain successful records on partial outages.
export default async function activity(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    res.statusCode = 405
    return res.end()
  }
  if (req.method === 'POST' || Date.now() >= expires) {
    pending ??= refreshProfiles().then(fresh => {
      latest = { ...latest, ...fresh }
      refreshed = Object.keys(fresh)
      // Retry a failed refresh soon, without discarding the last good records.
      expires = Date.now() + (refreshed.length ? 3600000 : 30000)
    }).finally(() => { pending = null })
    await pending
  }
  // Keep the hourly cache here so a manual update is visible on the next GET.
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify({ ...latest, refreshed }))
}
