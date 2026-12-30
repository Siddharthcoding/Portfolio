import { projects } from '../../data/projects'

function Emblem({number}) {
  const series = (n,render)=>Array.from({length:n},(_,i)=>render(i))
  return <svg viewBox="0 0 100 100" className="emblem" aria-hidden="true" fill="currentColor">
    {[
      <path key="applicord" d="M4 19h92L50 55ZM4 30l46 36 46-36v51H4Z"/>,
      series(9,i=><rect key={i} x={5+i*10} y={46-i*5} width="7" height="49" />),
      series(4,i=><path key={i} transform={'translate(0 '+i*17+')'} d="M2 25 50 3 98 25 50 45Z" stroke="var(--tint)" strokeWidth="4"/>),
      series(5,i=><circle key={i} cx="50" cy="50" r={46-i*9} fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray={(220-i*44)+' 90'} transform={'rotate('+i*100+' 50 50)'}/>),
      series(7,i=><path key={i} d={'M4 '+(6+i*14)+'h'+[90,62,75,91,52,84,70][i]+'v9H4Z'}/>),
      <path key="code" d="M42 16 6 50l36 34V61L29 50l13-11zm16 0 36 34-36 34V61l13-11-13-11z"/>,
      series(12,i=><ellipse key={i} cx="50" cy="50" rx="20" ry="47" stroke="currentColor" strokeWidth="2" fill="none" transform={'rotate('+i*15+' 50 50)'}/>),
      series(11,i=><rect key={i} x={3+i*8.6} y={50-[9,16,32,23,38,48,32,40,21,13,7][i]} width="6" height={2*[9,16,32,23,38,48,32,40,21,13,7][i]} rx="3"/>),
      <path key="search" fillRule="evenodd" d="M40 1a39 39 0 1 1-1 0Zm0 15a24 24 0 1 0 1 0Zm19 55 12-12 28 28-12 12Z"/>
    ][number]}
  </svg>
}

export default function Disk({ project, preview = false }) {
  const index = projects.indexOf(project)
  return <div className="disk" aria-hidden="true" style={{'--tint':project.accent,viewTransitionName:preview?'none':'disk-'+index}}>
    <div className="shutter"><i/></div>
    <div className="disk-print">
      <div><span>SM / 0{index+1}</span><span>HD</span></div>
      <Emblem number={index}/>
      <b>{project.diskLabel ?? project.name}</b>
      <div><span>{project.group}</span><i/></div>
    </div>
    <i className="write-lock"/>
  </div>
}
