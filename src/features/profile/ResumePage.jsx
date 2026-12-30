import Icon from '../../components/Icon'
import mark from '../../assets/brand/mark.svg'
import { credentials } from '../../data/profile'
import { site } from '../../data/site'

const resumeDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(site.resumeDate))

const sections = [
  ['education', 'Education', <p>B.Tech. in Computer Science and Engineering at KIIT, Bhubaneswar · CGPA 9.58/10 · Expected June 2027</p>],
  ['experience', 'Experience', <div>
    <p><strong>Software Engineering Intern, Backend</strong> · Fretbox (BinaryDots Technologies) · Nov 2025–May 2026</p>
    <p>Built and tested 30+ REST endpoints for event registration and live check-ins. Caching attendee points and photo galleries in Redis cut response times by 45%.</p>
  </div>],
  ['work', 'Selected work', <ul>
      <li><a href="/work/applicord/">Applicord · Job Application Tracker</a></li>
      <li><a href="/work/cp-roadmap/">Adaptive Competitive Programming Coach</a></li>
      <li><a href="/work/insurance-project/">BimaGyan · Insurance Policy Assistant</a></li>
    </ul>],
  ['recognition', 'Recognition', <ul><li>Selected for Amazon ML Summer School 2026</li><li>Chronos v1.0 finalist at the AISOC Hackathon</li><li>1,000+ competitive programming problems solved</li></ul>],
  ['credentials', 'Selected credentials', <ul>{credentials.map(([title, source]) => <li key={title}>{title} · {source}</li>)}</ul>],
]

function ResumeFolder() {
  return <nav aria-label="Resume sections" className="file-index">
    <div className="folder">
      <div className="index-sheet">
        <div className="sheet-head"><img src={mark} alt=""/><span>Contents</span></div>
        {sections.map(([id,title],i)=><a key={id} href={'#'+id}>
          <small>0{i+1}</small>{title}<Icon name="down"/>
        </a>)}
      </div>
      <div className="folder-pocket" aria-hidden="true"><b>SM / 06</b><i/></div>
    </div>
  </nav>
}

export default function ResumePage() {
  return <article className="shell resume-page">
    <header className="internal-hero">
      <div>
        <p className="label">06 / Resume</p>
        <h1>Siddharth<br/>Kumar Mishra<span>.</span></h1>
        <p className="internal-deck">Backend engineering · Algorithms · Software design</p>
        <p className="meta">Source PDF updated <time dateTime={site.resumeDate}>{resumeDate}</time></p>
        <div className="hero-actions">
          <a className="button button-primary" href={site.download}>Download PDF <Icon name="download" size={16} /></a>
          <a className="text-link" href={site.resume}>View original PDF <Icon name="external" size={16} /></a>
        </div>
      </div>
      <ResumeFolder/>
    </header>
    <div className="resume-record">
      {sections.map(([id,title,content])=><div id={id} key={id} tabIndex={-1}>
        <h2>{title}</h2>{content}
      </div>)}
    </div>
    <p className="resume-contact"><a href={`mailto:${site.email}`}>{site.email}</a> · <a href={site.linkedin}>LinkedIn</a> · <a href={site.github}>GitHub</a></p>
  </article>
}
