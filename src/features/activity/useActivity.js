import { useEffect, useRef, useState } from 'react'
import snapshot from '../../data/coding-activity.json'
import days from '../../data/github-activity.json'
import { profiles } from '../../data/profiles'

const sources = [...Object.keys(profiles), 'github']
const apiOrigin = (import.meta.env.VITE_ACTIVITY_API_ORIGIN || '').replace(/\/+$/, '')

function isCurrent(id, record, previous) {
  if (!record || !Number.isFinite(Date.parse(record.updated))) return false
  if (previous.updated && Date.parse(record.updated) < Date.parse(previous.updated)) return false
  if (id === 'github') return Array.isArray(record.days) && record.days.at(-1)?.[0] >= previous.days.at(-1)[0]
  return Number.isFinite(record.solved) &&
    (id === 'geeksforgeeks' ? Number.isFinite(record.score) : record.history?.length)
}

function resultMessage(fresh) {
  if (!fresh.length) return 'Refresh failed. Kept saved data.'
  const missing = sources.filter(id => !fresh.includes(id)).map(id => profiles[id]?.name ?? 'GitHub')
  if (missing.length > 1) return `Updated ${fresh.length} of ${sources.length} sources.`
  return missing.length ? 'Kept saved data for ' + missing.join(', ') + '.' : 'All activity updated.'
}

export default function useActivity() {
  const [{ records, fresh, busy, message }, setActivity] = useState({
    records: { ...snapshot, github: { days } }, fresh: [], busy: false, message: '',
  })
  const pending = useRef(null)

  async function refresh(manual = false) {
    if (pending.current && (!manual || pending.current.manual)) return
    pending.current?.controller.abort()
    const controller = new AbortController()
    pending.current = { controller, manual }
    if (manual) setActivity(previous => ({ ...previous, busy: true, message: '' }))
    let data
    let failure
    const timeout = setTimeout(() => controller.abort('timeout'), 90000)
    try {
      const response = await fetch(`${apiOrigin}/api/activity`, {
        method: manual ? 'POST' : 'GET', cache: 'no-store', signal: controller.signal,
      })
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        failure = 'Activity API unavailable.'
      } else {
        data = await response.json()
        if (!Array.isArray(data?.refreshed)) failure = 'Invalid activity response.'
      }
    } catch {
      failure = controller.signal.reason === 'timeout' ? 'Refresh timed out. Try again.' : 'Activity API unreachable.'
    } finally {
      clearTimeout(timeout)
    }
    if (pending.current?.controller !== controller) return
    pending.current = null
    setActivity(previous => {
      if (failure) return { ...previous, busy: false, message: manual ? failure : previous.message }
      const records = { ...previous.records }
      const fresh = []
      for (const id of sources) {
        if (!isCurrent(id, data?.[id], records[id])) continue
        records[id] = data[id]
        if (data.refreshed?.includes(id)) fresh.push(id)
      }
      return { records, fresh, busy: false, message: manual ? resultMessage(fresh) : previous.message }
    })
  }

  useEffect(() => {
    refresh()
    const timer = setInterval(refresh, 3600000)
    return () => {
      clearInterval(timer)
      pending.current?.controller.abort()
      pending.current = null
    }
  }, [])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setActivity(previous => ({ ...previous, message: '' })), 5000)
    return () => clearTimeout(timer)
  }, [message])

  return { records, fresh, busy, message: busy ? 'Updating activity…' : message, refresh: () => refresh(true) }
}
