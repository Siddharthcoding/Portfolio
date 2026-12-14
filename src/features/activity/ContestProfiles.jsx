import { useEffect, useState } from 'react'
import Icon from '../../components/Icon'
import snapshot from '../../data/coding-activity.json'
import { profiles } from '../../data/profiles'
import './contest-profiles.css'

const number = value => typeof value === 'number' ? value.toLocaleString('en-US') : value
const date = (value, time = false) => new Date(value).toLocaleString('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  ...(time ? { hour: '2-digit', minute: '2-digit' } : {}),
})

function useProfiles() {
  const [records, setRecords] = useState(snapshot)
  const [fresh, setFresh] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    async function refresh() {
      try {
        const response = await fetch('/api/activity', { signal: controller.signal })
        if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) throw new Error()
        const data = await response.json()
        const valid = Object.keys(profiles).filter(id =>
          Number.isFinite(data[id]?.solved) && Date.parse(data[id].updated) >= Date.parse(snapshot[id].updated)
          && (id === 'geeksforgeeks' ? Number.isFinite(data[id].score) : data[id].history?.length))
        setRecords(previous => {
          const next = { ...previous }
          for (const id of valid) if (data[id].updated > previous[id].updated) next[id] = data[id]
          return next
        })
        setFresh(valid)
      } catch {
        if (!controller.signal.aborted) setFresh([])
      }
    }
    refresh()
    const timer = setInterval(refresh, 3600000)
    return () => { clearInterval(timer); controller.abort() }
  }, [])
  return { records, fresh }
}

function Stats({ items }) {
  return <dl className="contest-stats">
    {Object.entries(items).map(([label,value]) =>
      <div key={label}><dt>{label}</dt><dd>{number(value)}</dd></div>
    )}
  </dl>
}

function RatingGraph({ history }) {
  const last = history.length - 1
  const [selection, select] = useState(null)
  const index = Math.min(selection ?? last, last)
  const current = history[index]
  const change = index ? current.rating - history[index-1].rating : null
  const ratings = history.map(event => event.rating)
  const low = Math.floor((Math.min(...ratings) - 20) / 100) * 100
  const high = Math.ceil((Math.max(...ratings) + 20) / 100) * 100
  const x = i => last ? i / last : .5
  const y = rating => (high - rating) / (high - low)
  const path = history.map(({rating},i) => (i ? 'L' : 'M') + x(i)*1000 + ' ' + y(rating)*250).join(' ')
  function inspect(event) {
    const box = event.currentTarget.getBoundingClientRect()
    select(Math.min(last, Math.max(0, Math.round((event.clientX - box.left) * last / box.width))))
  }
  function key(event) {
    const positions = { ArrowLeft:index-1, ArrowDown:index-1, ArrowUp:index+1, ArrowRight:index+1, Home:0, End:last }
    if (!(event.key in positions)) return
    event.preventDefault()
    select(Math.max(0, Math.min(last, positions[event.key])))
  }
  return <>
    <div className="graph-heading">
      <h3>Rating history</h3><span>One point per ranked contest</span>
    </div>
    <div className="rating-chart">
      <div className="chart-axis" aria-hidden="true">
        {[0,1,2,3,4].map(i => <span key={i}>{high-i*(high-low)/4}</span>)}
      </div>
      <div className="chart-plot" role="slider" tabIndex={0} aria-label="Inspect contest rating"
        aria-valuemin={1} aria-valuemax={history.length} aria-valuenow={index+1}
        aria-valuetext={current.name+', '+date(current.date)+', rating '+current.rating+', rank '+current.rank}
        onKeyDown={key} onPointerDown={event => {event.currentTarget.setPointerCapture(event.pointerId); inspect(event)}}
        onPointerMove={event => {if(event.pointerType === 'mouse' || event.buttons) inspect(event)}}>
        <svg viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="rating-fill" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".32"/><stop offset="1" stopColor="currentColor" stopOpacity=".01"/>
          </linearGradient></defs>
          <path d={path+' L1000 250 L0 250 Z'} fill="url(#rating-fill)" />
          <path className="rating-line" d={path} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" pathLength="1" />
        </svg>
        {history.map((event,i)=><i key={i} style={{left:x(i)*100+'%',top:y(event.rating)*100+'%'}}/>)}
        <span className="chart-cursor" style={{left:x(index)*100+'%'}}><b style={{top:y(current.rating)*100+'%'}}/></span>
      </div>
      <div className="chart-dates" aria-hidden="true">
        <span>{date(history[0].date)}</span><span>{date(history[last].date)}</span>
      </div>
    </div>
    <div className="contest-inspector">
      <button type="button" aria-label="Previous contest" disabled={!index} onClick={()=>select(index-1)}><Icon name="prev"/></button>
      <div aria-live="polite" aria-atomic="true">
        <div><strong>{current.name}</strong><small>{date(current.date)} · Rank #{number(current.rank)}</small></div>
        <div><strong>{number(current.rating)}</strong><small>{change===null?'First rating':(change>0?'+':'')+change+' pts'}</small></div>
      </div>
      <button type="button" aria-label="Next contest" disabled={index===last} onClick={()=>select(index+1)}><Icon name="next"/></button>
    </div>
  </>
}

function ContestPanel({ id, record, fresh }) {
  const profile = profiles[id]
  const { rating, peak, solved, history, score, institute, current, longest, daily } = record
  return <section className="contest-panel" style={{'--accent':profile.color}} aria-label={profile.name}>
    <header>
      <h2>{profile.name}</h2>
      <a href={profile.url}>@{profile.handle} <Icon name="external"/></a>
    </header>
    {history ? <>
      <Stats items={{'Current rating':rating, 'Peak rating':peak, Solved:solved, 'Ranked contests':history.length}}/>
      <RatingGraph history={history}/>
      <Stats items={record.stats}/>
    </> : <>
      <Stats items={{'Coding score':score, Solved:solved, 'Institute rank':'#'+number(institute)}}/>
      <h3>Problem of the Day</h3>
      <Stats items={{'Correct submissions':daily,'Longest streak':longest+' days','Current streak':current+' days'}}/>
      <p>GeeksforGeeks shares practice statistics here. Its public profile doesn’t provide a contest rating history.</p>
    </>}
    <footer>
      <span>{fresh?.includes(id)?'Updated':'Saved snapshot'} · <time dateTime={record.updated}>{date(record.updated,true)} UTC</time></span>
      <a href={profile.url}>View profile <Icon name="external" size={16}/></a>
    </footer>
  </section>
}

export default function ContestProfiles() {
  const { records, fresh } = useProfiles()
  const [id, setId] = useState('leetcode')
  return <div className="contest-profiles">
    <div className="profile-switch" role="group" aria-label="Coding platforms">
      {Object.entries(profiles).map(([key,platform],i)=>
        <button key={key} type="button" style={{'--accent':platform.color}} aria-pressed={key===id} onClick={()=>setId(key)}>
          <small>0{i+1}</small>{platform.name}
        </button>)}
    </div>
    <ContestPanel key={id} id={id} record={records[id]} fresh={fresh}/>
  </div>
}
