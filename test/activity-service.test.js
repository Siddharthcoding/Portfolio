import assert from 'node:assert/strict'
import { once } from 'node:events'
import test from 'node:test'
import { createActivityServer } from '../server/activity-service.js'
import { site } from '../src/data/site.js'
import { profiles } from '../src/data/profiles.js'

test('the standalone API serves the portfolio and refreshes past the GET cache', async t => {
  const server = createActivityServer()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const base = `http://127.0.0.1:${server.address().port}`
  const client = globalThis.fetch
  const request = (method, origin = site.url) => client(base + '/api/activity', {
    method, headers: { Origin: origin },
  })
  let imports = 0
  t.mock.method(console, 'warn', () => {})
  t.mock.method(globalThis, 'fetch', async url => {
    if (url !== profiles.geeksforgeeks.url) return new Response(null, { status: 503 })
    return Response.json({
      username: profiles.geeksforgeeks.handle, articleCount: 0,
      total_problems_solved: ++imports, score: 20, institute_rank: 1,
      pod_solved_longest_streak: 5, pod_solved_current_streak: 2, pod_correct_submissions_count: 7,
    })
  })

  assert.equal(await (await client(base + '/health')).text(), 'OK')
  assert.equal((await request('GET', 'https://other.example')).status, 403)
  assert.equal((await request('OPTIONS')).status, 204)
  assert.equal((await request('PUT')).status, 405)
  assert.equal(imports, 0)

  const first = await request('GET')
  assert.equal(first.headers.get('access-control-allow-origin'), site.url)
  assert.equal(first.headers.get('cache-control'), 'no-store')
  assert.equal((await first.json()).geeksforgeeks.solved, 1)
  assert.equal((await (await request('GET')).json()).geeksforgeeks.solved, 1)
  const latest = await (await request('POST')).json()
  assert.deepEqual(latest.refreshed, ['geeksforgeeks'])
  assert.equal(latest.geeksforgeeks.solved, 2)
  assert.deepEqual(await (await request('GET')).json(), latest)
})
