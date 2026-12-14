import { useRef } from 'react'
import mark from '../assets/brand/mark.svg'
import { channels, pagePath } from '../data/channels'
import { site } from '../data/site'
import Icon from './Icon'

export function Header({reduced,motionAllowed,toggleMotion}) {
  const menu=useRef(null)
  return <header className="mast" id="intro">
    <a href="/" aria-label="Siddharth Mishra home"><img width="62" height="33" src={mark} alt=""/></a>
    <nav aria-label="Shortcuts">
      <a href="/projects/">Projects</a>
      <a className="nav-extra" href="/about/">About</a>
      <a className="nav-extra" href="/resume/">Resume <Icon name="external" size={15}/></a>
      <a className="nav-extra" href="/contact/">Contact</a>
      <button type="button" aria-label="Page index" className="menu-switch" onClick={()=>menu.current.showModal()}><Icon name="menu" size={22}/></button>
    </nav>
    <dialog ref={menu} className="page-menu" aria-label="Page index" onClick={e=>{if(e.target===menu.current)menu.current.close()}}>
      <div>
        <button type="button" onClick={()=>menu.current.close()} aria-label="Close index"><Icon name="close" size={26}/></button>
        {channels.map(([id,label],i)=><a href={pagePath(i)} key={id}><small>0{i+1}</small>{label}<Icon name="external" size={20}/></a>)}
        {!reduced && <button type="button" className="menu-motion" onClick={toggleMotion}><Icon name={motionAllowed?'pause':'play'}/>{motionAllowed?'Pause motion':'Enable motion'}</button>}
      </div>
    </dialog>
  </header>
}

export function Footer({path}) {
  const next = (channels.findIndex((_,i)=>pagePath(i)===path)+1)%channels.length
  return <footer className="endroll">
    <a className="turn" href={pagePath(next)}><small>Next / 0{next+1}</small>{next?channels[next][1]:'Back to the studio'} <Icon name="right" size={76}/></a>
    <nav aria-label="Footer">{channels.map(([id,label],i)=><a key={id} href={pagePath(i)}>{label}</a>)}<a href={site.github}>GitHub ↗</a></nav>
  </footer>
}
