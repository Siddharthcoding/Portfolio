import { useState } from 'react'
import Icon from '../../components/Icon'
import { casePath, projects } from '../../data/projects'
import Disk from './Disk'
import useScrollReveals from '../../hooks/useScrollReveals'

const groups = ['All', ...new Set(projects.map(project => project.group))]

function DiskRack({items}) {
  const [position, setPosition] = useState(0)
  const current = items[position]
  const last = items.length - 1
  const turn = delta => setPosition(i => (i + delta + items.length) % items.length)

  function inspect(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const distance = (event.clientX - box.left) / box.width - .5
    setPosition(Math.min(last, Math.max(0, Math.round(last * (.5 + distance / .66)))))
  }
  function onKey(event) {
    const keys = {ArrowRight:position+1, ArrowUp:position+1, ArrowDown:position-1, ArrowLeft:position-1, Home:0, End:last}
    if (!(event.key in keys)) return
    event.preventDefault()
    setPosition(Math.max(0, Math.min(last, keys[event.key])))
  }
  return <div className="disk-rack">
    <div className="rack-stack" role="slider" tabIndex={0} aria-label="Browse project disks"
      aria-valuenow={position+1} aria-valuemin={1} aria-valuemax={items.length} aria-valuetext={current.name}
      onKeyDown={onKey}
      onPointerDown={event=>{
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        inspect(event)
      }}
      onPointerMove={event=>{if (event.currentTarget.hasPointerCapture(event.pointerId)) inspect(event)}}>
      {items.map((item,i)=>{
        const offset = last ? i/last - .5 : 0
        return <div key={item.slug} className="rack-slot" data-selected={position===i}
          style={{left:50+offset*66+'%', '--angle':offset*38+'deg', '--drop':offset*offset*25+'cqw', zIndex:items.length-Math.abs(position-i)}}>
          <Disk project={item} preview/>
        </div>
      })}
    </div>
    <div className="rack-controls">
      <button type="button" onClick={()=>turn(-1)} aria-label="Previous project"><Icon name="prev"/></button>
      <a href={casePath(current)}>
        <span key={current.slug} aria-live="polite"><small>0{projects.indexOf(current)+1}</small>{current.name}</span>
        <Icon name="external"/>
      </a>
      <button type="button" onClick={()=>turn(1)} aria-label="Next project"><Icon name="next"/></button>
    </div>
  </div>
}

export default function ProjectArchive({motionAllowed}) {
  const [filter,setFilter]=useState('All')
  const [compact,compactView]=useState(false)
  const collection = useScrollReveals(motionAllowed, { revision: filter })
  const matches = projects.filter(project => filter === 'All' || filter === project.group)
  return <article className="archive spread">
    <header className="opening">
      <div>
        <p className="label">02 / Project archive</p>
        <h1 className="giant">Projects<span>.</span></h1>
        <p className="lede">Explore {projects.length} projects in AI and full-stack engineering. Slide across the disks to pick a case study.</p>
      </div>
      <DiskRack items={matches} key={filter}/>
    </header>
    <div className="filters">
      {groups.map(value=><button key={value} type="button" aria-pressed={value===filter} onClick={()=>setFilter(value)}>{value==='All' ? 'All ' + projects.length : value}</button>)}
      <button type="button" className="view-switch" onClick={()=>compactView(!compact)}><Icon name={compact?'layers':'menu'}/>{compact?'Gallery':'List'}</button>
    </div>
    <div className={'collection'+(compact?' list':'')} ref={collection}>
      {matches.map(project=>{
        const i=projects.indexOf(project)
        return <a key={project.slug} href={casePath(project)} data-reveal="card" style={{'--tint':project.accent}}>
          <div className="cover"><Disk project={project}/></div>
          <div className="caption">
            <small className="label">0{i+1} / {project.category}</small>
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
            <Icon name="external" size={24}/>
          </div>
        </a>
      })}
    </div>
  </article>
}
