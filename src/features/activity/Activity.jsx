import { useEffect, useRef, useState } from 'react'
import Icon from '../../components/Icon'
import { site } from '../../data/site'
import ContestProfiles from './ContestProfiles'
import useActivity from './useActivity'

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' })
const dateLabel = day => dateFormat.format(new Date(day))

function YearScroller({ label, selected, children }) {
  const viewport = useRef(null)
  const slider = useRef(null)
  const hideTimer = useRef(null)

  function showSlider() {
    slider.current.classList.add('is-visible')
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => slider.current.classList.remove('is-visible'), 1500)
  }

  function syncSlider() {
    const chart = viewport.current
    const distance = chart.scrollWidth - chart.clientWidth
    slider.current.value = distance ? chart.scrollLeft / distance * 100 : 0
    showSlider()
  }

  useEffect(() => {
    const chart = viewport.current
    const control = slider.current
    function measure() {
      const atEnd = control.hidden || Number(control.value) >= 99.9
      control.hidden = chart.scrollWidth <= chart.clientWidth
      control.style.setProperty('--thumb-width', `${100 * chart.clientWidth / chart.scrollWidth}%`)
      if (atEnd) chart.scrollLeft = chart.scrollWidth
      syncSlider()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(chart)
    resize.observe(chart.firstElementChild)
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) showSlider()
    }, { threshold: .75 })
    visibility.observe(chart)
    measure()
    return () => {
      clearTimeout(hideTimer.current)
      resize.disconnect()
      visibility.disconnect()
    }
  }, [])

  useEffect(() => {
    const chart = viewport.current
    const cell = chart.querySelector('.heat-selected')
    if (!cell) return
    const bounds = chart.getBoundingClientRect()
    const day = cell.getBoundingClientRect()
    if (day.left < bounds.left || day.right > bounds.right) {
      chart.scrollLeft += day.left - bounds.left - (bounds.width - day.width) / 2
    }
  }, [selected])

  return <div className="year-scroller" onPointerEnter={showSlider} onPointerDown={showSlider} onPointerMove={showSlider}>
    <div className="chart-scroll" ref={viewport} role="region" aria-label={label} tabIndex={0}
      onScroll={syncSlider} onFocus={showSlider}>
      {children}
    </div>
    <input ref={slider} className="heat-slider" type="range" hidden aria-label="Scroll through the contribution year"
      min="0" max="100" step="0.1" defaultValue="100" onInput={event => {
        const chart = viewport.current
        chart.scrollLeft = event.currentTarget.valueAsNumber / 100 * (chart.scrollWidth - chart.clientWidth)
      }} />
  </div>
}

function ContributionHeatmap({ data, selected, onSelect }) {
  const weeks = Array.from({ length: Math.ceil(data.length / 7) }, (_, i) => data.slice(i * 7, i * 7 + 7))
  return <YearScroller selected={selected} label={`GitHub contributions from ${dateLabel(data[0][0])} to ${dateLabel(data.at(-1)[0])}`}>
    <div className="heatmap" style={{ '--weeks': weeks.length }}>
      {weeks.map(week => {
        const start = week[0][0]
        return <div className="heat-week" key={start}>
          <span>{Number(start.slice(-2)) <= 7 && monthFormat.format(new Date(start))}</span>
          <svg viewBox="0 0 11 77" aria-hidden="true">
            {week.map(([day, level, amount], index) => <rect key={day} className={`heat-${level}${day === selected ? ' heat-selected' : ''}`}
              x="1.25" y={index * 11 + 1.25} width="8.5" height="8.5" rx="1" onClick={() => onSelect(day)}>
              <title>{`${day} · ${amount ?? 0} contributions`}</title>
            </rect>)}
          </svg>
        </div>
      })}
    </div>
  </YearScroller>
}

function GithubPanel({ data }) {
  const lastDay = data.at(-1)[0]
  const startDay = data[0][0]
  const contributions = data.reduce((total, [, , count]) => total + (count ?? 0), 0)
  const recent = data.filter(([, , count]) => count > 0).slice(-3).reverse()
  const [selection, setSelected] = useState(null)
  const selected = selection && selection < startDay ? lastDay : selection ?? lastDay
  const count = data.find(([day]) => day === selected)?.[2]
  return <>
    <div className="activity-heading"><div><p className="meta">Public GitHub activity</p><h2>{contributions.toLocaleString('en')} contributions</h2></div><a className="text-link" href={site.github}>GitHub profile <Icon name="link" size={16} /></a></div>
    <ContributionHeatmap data={data} selected={selected} onSelect={setSelected} />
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
    <p className="tool-note">Contributions through <time dateTime={lastDay}>{dateLabel(lastDay)}</time>. <a href="https://github.com/users/Siddharthcoding/contributions">Source calendar</a></p>
  </>
}

export default function Activity() {
  const { records, fresh, busy, message, refresh } = useActivity()
  return <article className="spread activity-page">
    <header className="opening"><p className="label">05 / Open source & competitive programming</p>
      <h1 className="giant">Activity<span className="activity-period">.<button type="button" aria-label="Refresh activity" disabled={busy} onClick={refresh} /></span></h1>
      <p className="lede">Explore my contest ratings and practice stats across four platforms, then browse my GitHub contributions.</p>
      <p className="activity-status" role="status">{message}</p>
    </header>
    <ContestProfiles records={records} fresh={fresh}/>
    <div className="activity-panel">
      <div className="activity-data"><GithubPanel data={records.github.days} /></div>
    </div>
    <p className="activity-foot">See how a learner’s practice history shapes the next recommendation in <a href="/work/cp-roadmap/">CP Roadmap Generator</a>.</p>
  </article>
}
