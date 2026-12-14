import { useEffect, useRef, useState } from 'react'
import Computer from '../../components/Computer'
import Icon from '../../components/Icon'
import { channels, pagePath } from '../../data/channels'
import { casePath, projects } from '../../data/projects'
import { site } from '../../data/site'
import FeaturedProjects from '../projects/FeaturedProjects'
import Dial from './Dial'
import { useSynth } from './useSynth'

function Cable() {
  return <svg className="cord" viewBox="0 0 600 720" aria-hidden="true">
    <defs>
      <path id="lead" d="M570 708 C570 420 60 740 60 370 C60 160 340 190 340 -5"/>
      <linearGradient id="rubber" x1="0" y1="0" x2="1" y2=".6">
        <stop stopColor="#f34105"/><stop offset=".42" stopColor="#ff5b16"/><stop offset="1" stopColor="#ae2304"/>
      </linearGradient>
    </defs>
    <g strokeWidth="21" fill="none">
      <use href="#lead" stroke="#5a1601" transform="translate(0 4)"/>
      <use href="#lead" stroke="url(#rubber)"/>
      <use href="#lead" stroke="#ff945a" strokeWidth="5" transform="translate(-3 -4)" opacity=".6" style={{filter:'blur(2px)'}}/>
    </g>
    <g transform="translate(570 690)">
      <rect x="-16" y="-49" width="32" height="64" fill="#171717" rx="6" />
      {[0,1,2,3,4].map(i=><path key={i} d={'M-16 '+(-42+i*7)+'h32'} stroke="#454545" strokeWidth="3" />)}
      <rect x="-21" y="-12" width="42" height="45" fill="#272727" rx="4" stroke="#000" strokeWidth="2" />
    </g>
  </svg>
}


export default function Instrument({motionAllowed,reduced,toggleMotion}) {
  const [active,set] = useState(0)
  const [hover,peek] = useState(null)
  const {play,sound,toggle,message}=useSynth()
  const screen = hover ?? active
  const anchor = useRef(null)
  const eyes = useRef(null)
  function glance(event) {
    if (!eyes.current || event.pointerType !== 'mouse') return
    const box = eyes.current.ownerSVGElement.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - .445
    const y = (event.clientY - box.top) / box.height - .34
    const scale = Math.max(.45, Math.hypot(x, y))
    eyes.current.style.translate = Math.round(4*x/scale)+'px '+Math.round(2*y/scale)+'px'
  }
  function centerEyes() {
    if (eyes.current) eyes.current.style.translate = ''
  }
  function choose(i) {
    const next=(i+channels.length)%channels.length
    peek(null)
    set(next)
    play(next)
  }
  useEffect(()=>{
    const hash = location.hash.slice(1)
    const record = projects.find(p=>p.slug===hash)
    const section = channels.findIndex(([id])=>id===hash)
    if (record || section>0) location.replace(record ? casePath(record) : pagePath(section))
  },[])
  useEffect(()=>{
    function key(e) {
      if(e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented || document.querySelector('dialog[open]'))return
      if(/^[1-9]$/.test(e.key) && Number(e.key)<=channels.length) anchor.current.querySelectorAll('a')[Number(e.key)-1].click()
      else if(['ArrowLeft','ArrowRight'].includes(e.key)) choose(active+(e.key==='ArrowLeft'?-1:1))
      else if(e.key==='Enter' && !e.target.closest('a,button')) anchor.current.querySelectorAll('a')[active].click()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  })
  return <>
    <section className="instrument-home" aria-label="Portfolio instrument">
    <div className="bench">
      <div className="station">
        <Cable/>
        <div className="device" onPointerMove={motionAllowed && !screen ? glance : undefined} onPointerLeave={centerEyes}>
          <div className="engraving" aria-hidden="true">
            <span className="model"><i/>SM–08</span><span>Portfolio synthesizer</span>
            <b/><i className="lamp"/>Power
          </div>
          <div className="chassis">
            <div className="bezel">
              <div className="glass" data-view={screen}>
                <div className="scope-grid" aria-hidden="true"/>
                <a className="crt-link" href={pagePath(screen || 1)} aria-label={'Open '+channels[screen||1][1]}>
                  <Computer index={screen} eyesRef={eyes}/>
                  {!screen && <span aria-hidden="true">Open projects ↗</span>}
                </a>
                <div key={'readout-'+channels[screen][0]} className="readout">
                  <div className="station-id"><i/>CH 0{screen+1} / {channels[screen][1]}</div>
                  {!screen ? <>
                    <h1 aria-label={site.name}>Siddharth<br/>Mishra<em>.</em></h1>
                    <p className="role-line">AI / ML Engineer <span>+</span> Full Stack Developer</p>
                  </> : <>
                    <h1>{channels[screen][1]}</h1>
                    <p className="detail">{channels[screen][3]}</p>
                    <div className="actions"><a href={pagePath(screen)}>Open page <Icon name="right"/></a></div>
                  </>}
                </div>
                {motionAllowed && <i className="scan" key={'scan-'+active} aria-hidden="true"/>}
              </div>
            </div>
            <Dial index={active} choose={choose}/>
          </div>
          <nav className="pads" style={{'--pad-count':channels.length}} ref={anchor} aria-label="Portfolio pages" onMouseLeave={()=>peek(null)}>
            {channels.map(([id,label,icon],i)=>
              <a key={id} href={i?pagePath(i):'#intro'} aria-keyshortcuts={String(i+1)}
                data-lit={screen===i} onMouseEnter={()=>{if(matchMedia('(hover:hover)').matches)peek(i)}}
                onFocus={()=>peek(i)} onBlur={()=>peek(null)} onClick={()=>choose(i)}>
                <span className="keycap">
                  <span className="stamp" aria-hidden="true">0{i+1}<i/></span>
                  <Icon name={icon} size={28}/><span>{label}</span>
                </span>
              </a>
            )}
          </nav>
          {[1,2,3,4].map(i=><i className={'bolt bolt-'+i} key={i}/>)}
        </div>
      </div>
    </div>
    <footer className="transport">
      <nav aria-label="Social profiles">
        <a href={site.github} aria-label="GitHub"><Icon name="github" size={21}/><span>GitHub</span></a>
        <a href={site.linkedin} aria-label="LinkedIn"><Icon name="linkedin" size={20}/><span>LinkedIn</span></a>
      </nav>
      <a href="#featured" className="hint"><Icon name="mouse" size={18}/><span>Scroll for work or press</span> <kbd>1</kbd> – <kbd>{channels.length}</kbd></a>
      <div className="settings">
        <button className="sound" type="button" onClick={()=>toggle(active)} aria-pressed={sound}>
          <span className="equalizer" aria-hidden="true">{[1,2,3,4,5,6,7].map(i=><i key={i}/>)}</span>
          {message || (sound?'Sound on':'Sound off')}
        </button>
        {!reduced && <button className="motion" type="button" aria-label={motionAllowed?'Pause motion':'Enable motion'}
          title={motionAllowed?'Pause motion':'Enable motion'} onClick={toggleMotion}><Icon name={motionAllowed?'pause':'play'}/></button>}
      </div>
    </footer>

    </section>
    <FeaturedProjects motionAllowed={motionAllowed}/>
  </>
}
