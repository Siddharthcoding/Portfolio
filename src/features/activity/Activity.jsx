import { useState } from 'react'
import Icon from '../../components/Icon'
import data from '../../data/github-activity.json'
import { site } from '../../data/site'
import ContestProfiles from './ContestProfiles'

const lastDay = data.at(-1)[0]
const startDay = data[0][0]
const contributions = data.reduce((total, [, , count]) => total + (count ?? 0), 0)
const recent = data.filter(([, , count]) => count > 0).slice(-3).reverse()
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' })
const dateLabel = day => dateFormat.format(new Date(day))
const months = data.filter(([date], index) => Number(date.slice(-2)) <= 7 && index % 7 === 0)
const heatmapWidth = Math.ceil(data.length / 7) * 11

function GithubPanel() {
  const [selected, setSelected] = useState(lastDay)
  const count = data.find(([day]) => day === selected)?.[2]
  return <>
    <div className="activity-heading"><div><p className="meta">Public GitHub activity</p><h2>{contributions.toLocaleString('en')} contributions</h2></div><a className="text-link" href={site.github}>GitHub profile <Icon name="link" size={16} /></a></div>
    <div className="chart-scroll" tabIndex={0} role="region" aria-label="GitHub contribution heatmap">
      <svg preserveAspectRatio="none" className="heatmap" viewBox={`0 0 ${heatmapWidth} 100`} role="img" aria-label={`Daily public contributions from ${dateLabel(startDay)} to ${dateLabel(lastDay)}`}>
        {months.map(([day]) => <text x={Math.min(heatmapWidth - 20, Math.floor(data.findIndex(([date]) => date === day) / 7) * 11)} y="12" key={day}>{monthFormat.format(new Date(day))}</text>)}
        {data.map(([day, level, amount], index) => <rect key={day} className={`heat-${level}${day === selected ? ' heat-selected' : ''}`}
          x={Math.floor(index / 7) * 11 + 1} y={index % 7 * 11 + 19} width="8.5" height="8.5" rx="1" onClick={() => setSelected(day)}>
          <title>{`${day} · ${amount ?? 0} contributions`}</title>
        </rect>)}
      </svg>
    </div>
    <div className="activity-meta">
      <label>Inspect a date <input type="date" min={startDay} max={lastDay} value={selected} onChange={event => setSelected(event.target.value)} /></label>
      <p aria-live="polite">{count === undefined || count === null ? 'Select a date in the snapshot.' : `${count} ${count === 1 ? 'contribution' : 'contributions'} on ${dateLabel(selected)}`}</p>
      <span className="heat-legend" aria-label="Intensity scale from fewer to more contributions">Less
        <svg viewBox="0 0 57 12" width="57" height="12" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(level => <rect key={level} className={`heat-${level}`} x={12 * level} y="2" width="9" height="9" rx="1" />)}
        </svg>
        More
      </span>
    </div>
    <ul className="recent-activity" aria-label="Recent contribution dates">{recent.map(([day, , amount]) => <li key={day}><time dateTime={day}>{dateLabel(day)}</time><span>{amount} public {amount === 1 ? 'contribution' : 'contributions'}</span></li>)}</ul>
    <p className="tool-note">Snapshot captured on <time dateTime={lastDay}>{dateLabel(lastDay)}</time>. <a href="https://github.com/users/Siddharthcoding/contributions">Source calendar</a></p>
  </>
}

export default function Activity() {
  return <article className="spread activity-page">
    <header className="opening"><p className="label">05 / Open source & competitive programming</p>
      <h1 className="giant">Activity<span>.</span></h1>
      <p className="lede">Explore my contest ratings and practice stats across four platforms, then browse my GitHub contributions.</p>
    </header>
    <ContestProfiles/>
    <div className="activity-panel">
      <div className="activity-data"><GithubPanel /></div>
    </div>
    <p className="activity-foot">See how a learner’s practice history shapes the next recommendation in <a href="/work/cp-roadmap/">CP Roadmap Generator</a>.</p>
  </article>
}
