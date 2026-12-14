import { refreshProfiles } from '../server/profiles.js'

let latest = {}
let expires = 0
let pending

// Coalesce concurrent requests and retain successful records on partial outages.
export default async function activity(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    res.statusCode = 405
    return res.end()
  }
  if (Date.now() >= expires) {
    pending ??= refreshProfiles().then(fresh => {
      latest = { ...latest, ...fresh }
      expires = Date.now() + 3600000
    }).finally(() => { pending = null })
    await pending
  }
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=3600')
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(latest))
}
