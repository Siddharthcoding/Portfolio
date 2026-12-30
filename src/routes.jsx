import { casePath, projects } from './data/projects'
import { site } from './data/site'
import Activity from './features/activity/Activity'
import Instrument from './features/home/Instrument'
import About from './features/profile/About'
import Contact from './features/profile/Contact'
import ResumePage from './features/profile/ResumePage'
import Skills from './features/profile/Skills'
import CaseStudy from './features/projects/CaseStudy'
import ProjectArchive from './features/projects/ProjectArchive'

const homeRoute = {
  path: '/',
  title: `${site.name} · AI & ML Engineer and Full Stack Developer`,
  description: `Siddharth Kumar Mishra builds applied AI and full-stack products. Explore ${projects.length} case studies covering product decisions, implementation and results.`,
  content: Instrument,
}

const missingRoute = {
  path: '/404/',
  title: `Page not found · ${site.name}`,
  description: 'Return to the portfolio or browse the selected work.',
  content: Missing,
}

export const routes = [
  homeRoute,
  { path: '/projects/', title: 'Project archive · '+site.name, description: `Explore ${projects.length} case studies in AI, machine learning and product engineering.`, content: ProjectArchive },
  { path: '/skills/', title: 'Skills · '+site.name, description: 'Explore my engineering toolkit and the software built with it.', content: Skills },
  { path: '/about/', title: 'About · '+site.name, description: 'From computer science at KIIT to backend engineering at Fretbox, education, work and credentials.', content: About },
  { path: '/activity/', title: 'Coding activity · '+site.name, description: 'Explore contest rating graphs, problem-solving statistics and GitHub contributions.', content: Activity },
  { path: '/contact/', title: 'Contact · '+site.name, description: 'Discuss an engineering role, product idea or research collaboration with Siddharth.', content: Contact },
  ...projects.map(project => ({
    path: casePath(project),
    title: `${project.name} · ${site.name}`,
    description: project.summary,
    content: props => <CaseStudy project={project} {...props} />,
  })),
  {
    path: '/resume/',
    title: `Resume · ${site.name}`,
    description: 'Resume highlights and PDF download for Siddharth Kumar Mishra, including education, projects, credentials, and contact.',
    content: ResumePage,
  },
  missingRoute,
]

export function getRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') + '/'
  return routes.find(item => item.path === path) || missingRoute
}

function Missing() {
  return <div className="shell internal-hero">
    <p className="eyebrow"><span />404</p>
    <h1>Page not found.</h1>
    <a className="button button-primary" href="/">Go home</a>
  </div>
}
