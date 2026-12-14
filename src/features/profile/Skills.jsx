import Icon from '../../components/Icon'
import Tags from '../../components/Tags'
import { skills } from '../../data/profile'
import { casePath, projects } from '../../data/projects'
import Disk from '../projects/Disk'

export default function Skills() {
  return <article className="spread skills-page">
    <header className="opening">
      <p className="label">03 / Engineering toolkit</p>
      <h1 className="giant">Skills<span>.</span></h1>
      <p className="lede">Follow a skill from the tools I use to a decision I made in a project.</p>
      <nav className="subjects">{skills.map(skill=><a key={skill.short} href={'#'+skill.short}>{skill.name}<Icon name="down"/></a>)}</nav>
    </header>
    {skills.map((skill,i)=>{
      const project=projects.find(p=>p.slug===skill.project)
      return <section className="track-entry" id={skill.short} key={skill.short} style={{'--tint':project.accent}}>
        <div><p className="label">Discipline / 0{i+1}</p>
          <h2>{skill.name}</h2><p>{skill.summary}</p><Tags items={skill.tools}/>
          <h3>{project.name}</h3><p>{project.choice}</p>
          <a className="ink-button" href={casePath(project)}>Read the case study <Icon name="external"/></a>
        </div>
        <div className="sleeve"><Disk project={project}/></div>
      </section>
    })}
  </article>
}
