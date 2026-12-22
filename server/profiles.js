import { setTimeout as wait } from 'node:timers/promises'
import { profiles } from '../src/data/profiles.js'
import { site } from '../src/data/site.js'

async function request(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(7500) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response
}

// Reject incomplete responses so a challenge page or changed markup never replaces good data.
function number(value) {
  if (value == null || value === '' || !Number.isFinite(Number(value))) throw new Error('Missing profile value')
  return Math.round(Number(value))
}

function event(date, name, rank, rating) {
  if (!name || !Number.isFinite(Date.parse(date))) throw new Error('Invalid contest')
  return { date, name, rank: number(rank), rating: number(rating) }
}
const day = seconds => new Date(seconds * 1000).toISOString().slice(0, 10)

async function leetcode({ handle, url }) {
  const query = `query ($username: String!) {
    matchedUser(username: $username) { username submitStatsGlobal { acSubmissionNum { difficulty count } } }
    userContestRanking(username: $username) { rating globalRanking topPercentage }
    userContestRankingHistory(username: $username) { attended rating ranking contest { title startTime } }
  }`
  const response = await request('https://leetcode.com/graphql/', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Referer: url },
    body: JSON.stringify({ query, variables: { username: handle } }),
  })
  const { data } = await response.json()
  if (data.matchedUser.username !== handle) throw new Error('Unexpected LeetCode user')
  const solved = difficulty => number(data.matchedUser.submitStatsGlobal.acSubmissionNum.find(row => row.difficulty === difficulty)?.count)
  const { rating, globalRanking, topPercentage } = data.userContestRanking
  const history = data.userContestRankingHistory.filter(row => row.attended && row.ranking > 0)
    .map(row => event(day(row.contest.startTime), row.contest.title, row.ranking, row.rating))
  return {
    rating: number(rating), solved: solved('All'), history,
    stats: { Easy: solved('Easy'), Medium: solved('Medium'), Hard: solved('Hard'),
      'Global rank': number(globalRanking), 'Top percentile': Number(topPercentage.toFixed(2)) + '%' },
  }
}

async function codechef({ url, handle }) {
  const html = await (await request(url)).text()
  if (!html.includes(handle)) throw new Error('Unexpected CodeChef user')
  const history = JSON.parse(html.match(/var all_rating\s*=\s*(\[.*?\])\s*;/s)?.[1] || '[]')
    .map(row => event(row.end_date.slice(0, 10), row.name, row.rank, row.rating))
  const ranks = html.split('class="rating-ranks"')[1]?.split('</ul>')[0]
  const [global, country] = [...(ranks || '').matchAll(/<strong>\s*([\d,]+)\s*<\/strong>/g)]
    .map(match => number(match[1].replaceAll(',', '')))
  const stars = html.split('class="rating-star"')[1]?.split('</div>')[0].match(/&#9733;/g)?.length
  return {
    history, rating: number(html.match(/class="rating-number">\s*(\d+)/)?.[1]),
    peak: number(html.match(/Highest Rating\s+(\d+)/)?.[1]),
    solved: number(html.match(/Total Problems Solved:\s*(\d+)/i)?.[1]),
    stats: { 'Global rank': number(global), 'Country rank': number(country), 'Stars': number(stars) },
  }
}

async function codeforces({ handle }) {
  async function get(method, key = 'handle') {
    const response = await request(`https://codeforces.com/api/user.${method}?${key}=${handle}`)
    const data = await response.json()
    if (data.status !== 'OK') throw new Error('Codeforces unavailable')
    return data.result
  }
  // Space out calls to the shared public API.
  const [user] = await get('info', 'handles')
  await wait(2100)
  const contests = await get('rating')
  await wait(2100)
  const submissions = await get('status')
  const accepted = submissions.filter(row => row.verdict === 'OK')
  return {
    rating: number(user.rating), peak: number(user.maxRating),
    solved: new Set(accepted.map(({ problem }) => problem.contestId + '/' + problem.index)).size,
    history: contests.map(row => event(day(row.ratingUpdateTimeSeconds), row.contestName, row.rank, row.newRating)),
    stats: { Rank: user.rank, 'Best rank': user.maxRank, Submissions: submissions.length },
  }
}

async function geeksforgeeks({ url, handle }) {
  const html = (await (await request(url)).text()).replaceAll('\\"', '"')
  const profile = html.split(`"username":"${handle}"`).at(-1).split('"articleCount":')[1]?.split('}')[0]
  const field = key => number(profile?.match(new RegExp('"' + key + '":(\\d+)'))?.[1])
  return {
    solved: field('total_problems_solved'), score: field('score'), institute: field('institute_rank'),
    longest: field('pod_solved_longest_streak'), current: field('pod_solved_current_streak'),
    daily: field('pod_correct_submissions_count'),
  }
}

async function github() {
  const handle = new URL(site.github).pathname.slice(1)
  const html = await (await request(`https://github.com/users/${handle}/contributions`, {
    headers: { 'Accept-Language': 'en' },
  })).text()
  // GitHub renders the grid by weekday. Match each count to its cell before sorting.
  const counts = new Map()
  for (const [, id, count] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi)) {
    counts.set(id, count.toLowerCase() === 'no' ? 0 : number(count.replaceAll(',', '')))
  }
  const days = []
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1]
    const level = number(cell.match(/data-level="([0-4])"/)?.[1])
    const id = cell.match(/\bid="([^"]+)"/)?.[1]
    days.push([date, level, number(counts.get(id))])
  }
  days.sort(([a], [b]) => a.localeCompare(b))
  if (days.length < 365 || days.some(([date], i) => i && Date.parse(date) - Date.parse(days[i-1][0]) !== 86400000)) {
    throw new Error('Incomplete GitHub calendar')
  }
  return { days }
}

const loaders = { leetcode, codechef, codeforces, geeksforgeeks, github }

export async function refreshProfiles() {
  const results = {}
  await Promise.all(Object.entries(loaders).map(async ([id, load]) => {
    try {
      const record = await load(profiles[id])
      if (id !== 'geeksforgeeks' && id !== 'github') {
        if (!record.history.length) throw new Error('Missing rating history')
        record.history.sort((a,b) => a.date.localeCompare(b.date))
        record.peak = Math.max(record.peak || 0, record.rating, ...record.history.map(row => row.rating))
      }
      results[id] = { ...record, updated: new Date().toISOString() }
    } catch (error) {
      console.warn(`Activity refresh skipped for ${id}: ${error.message}`)
    }
  }))
  return results
}
