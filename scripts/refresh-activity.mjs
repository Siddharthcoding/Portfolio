import { readFile, writeFile } from 'node:fs/promises'
import { refreshProfiles } from '../server/profiles.js'
import { profiles } from '../src/data/profiles.js'

const file = new URL('../src/data/coding-activity.json', import.meta.url)
const previous = await readFile(file, 'utf8').then(JSON.parse).catch(error => {
  if (error.code !== 'ENOENT') throw error
  return {}
})
const fresh = await refreshProfiles()
const snapshot = {}
for (const key of Object.keys(profiles)) {
  const data = fresh[key] || previous[key]
  if (!data) throw new Error('No profile data for ' + key)
  snapshot[key] = data
  console.log(key, fresh[key] ? 'updated' : 'retained', data.solved, 'solved', data.history?.length || 0, 'ranked contests')
}
if (Object.keys(profiles).some(id => fresh[id])) await writeFile(file, JSON.stringify(snapshot, null, 2) + '\n')
if (fresh.github) {
  const calendar = new URL('../src/data/github-activity.json', import.meta.url)
  await writeFile(calendar, JSON.stringify(fresh.github.days) + '\n')
  console.log('github updated through', fresh.github.days.at(-1)[0])
} else {
  console.log('github retained')
}
