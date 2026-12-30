import { useState } from 'react'
import Icon from '../../components/Icon'
import Tags from '../../components/Tags'
import { casePath, projects } from '../../data/projects'
import { site } from '../../data/site'
import Disk from './Disk'
import TitleWords from './TitleWords'
import useScrollReveals from '../../hooks/useScrollReveals'

export default function CaseStudy({project,motionAllowed}) {
  const article = useScrollReveals(motionAllowed)
  const i=projects.indexOf(project)
  const next=projects[(i+1)%projects.length]
  const [step,select]=useState(0)
  return <article className="casebook" ref={article} style={{'--tint':project.accent}}>
    <header className="case-lead">
      <div><a className="label" href="/projects/">All projects / 0{i+1}</a>
        <h1>{project.name}</h1><p>{project.summary}</p>
        <div className="hero-actions" data-reveal="actions">
          {project.live && <a href={project.live}>Live project <Icon name="external"/></a>}
          {project.repo && <a href={project.repo}>GitHub <Icon name="external"/></a>}
          {project.source && <a href={project.source}>{project.source===site.resume?'Resume':'Write-up'} <Icon name="external"/></a>}
        </div>
      </div>
      <Disk project={project}/>
    </header>
    <div className="spread">
      <section className="story">
        <div><p className="label">01 / The question</p><h2 data-reveal="title"><TitleWords>{project.question}</TitleWords></h2></div>
        <div>
          <p data-reveal="copy">{project.problem}</p>
          <h3 data-reveal="copy">Design decision</h3>
          <p data-reveal="copy">{project.choice}</p>
          <div data-reveal="tags"><Tags items={project.tech}/></div>
        </div>
      </section>
      {project.image && <figure className="product-screen" data-reveal="screen">
        <img loading="lazy" src={project.image[0]} width={project.image[1]} height={project.image[2]} alt={project.image[3]}/>
        <figcaption>{project.name} / Product interface</figcaption>
      </figure>}
      <section className="flow">
        <div>
          <p className="label">02 / How it works</p>
          <h2 data-reveal="title"><TitleWords>{project.title}</TitleWords></h2>
          <p data-reveal="copy">{project.description}</p>
          <p data-reveal="copy">{project.detail}</p>
        </div>
        <div data-reveal="stages">
          <div className="stage-controls">{project.steps.map(([name],j)=><button key={name} type="button" aria-pressed={j===step} onClick={()=>select(j)}>0{j+1} {name}</button>)}</div>
          <div className="stage-detail" aria-live="polite" style={{'--progress':(step+1)/project.steps.length}}><span key={step}>{project.steps[step][1]}</span></div>
        </div>
        {project.metrics && <div className="project-results" data-reveal="results">
          <dl>
            {project.metrics.map(([value,label])=>
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            )}
          </dl>
          {project.source && <a className="label" href={project.source}>
            {project.source===site.resume?'View resume':'View launch post'} <Icon name="external" size={16}/>
          </a>}
        </div>}
      </section>
      <a className="next-record" data-reveal="copy" href={casePath(next)}><small className="label">Next project</small>{next.name}<Icon name="right" size={44}/></a>
    </div>
  </article>
}
