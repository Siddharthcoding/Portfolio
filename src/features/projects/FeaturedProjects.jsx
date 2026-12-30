import Icon from '../../components/Icon'
import { casePath, projects } from '../../data/projects'
import Disk from './Disk'
import useScrollReveals from '../../hooks/useScrollReveals'

export default function FeaturedProjects({motionAllowed}){
  const section = useScrollReveals(motionAllowed)
  return <section id="featured" className="featured" ref={section}>
    <div className="spread feature-head" data-reveal="heading"><p className="label">Siddharth Mishra / Selected projects</p>
      <h2 className="giant">Selected work<span>.</span></h2>
    </div>
    <div className="stacked">
    {projects.slice(0,4).map((project,i)=><a key={project.slug} href={casePath(project)} className="feature" data-reveal="card" style={{'--tint':project.accent, '--order':i}}>
      <div><small className="label">0{i+1} / {project.category}</small><h3>{project.name}</h3>
      <p>{project.summary}</p><strong>View case study <Icon name="external"/></strong></div>
      <Disk project={project}/>
    </a>)}
    </div>
    <a href="/projects/" className="more-work">Browse all {projects.length} projects <Icon name="right" size={36}/></a>
  </section>
}
