import Computer from '../../components/Computer'
import Icon from '../../components/Icon'
import { credentials, journey } from '../../data/profile'
import { site } from '../../data/site'

export default function About() {
  return <article className="about-page">
    <header className="bio spread">
      <div><p className="label">04 / About me</p>
        <h1>Siddharth<br/>Kumar Mishra<span>.</span></h1>
        <p>I’m a computer science student at KIIT. I started with coding contests. Now I build tools that help people decide what to practice next.</p>
        <a className="ink-button" href="/resume/">Read my resume <Icon name="external"/></a>
      </div>
      <Computer/>
    </header>
    <div className="spread">
      <section className="history">
        <h2>How I <br/>got here.</h2>
        <div className="profile-list">{journey.map(stop=><article key={stop.title}>
          <span className="label">{stop.period}</span>
          <h3>{stop.title}</h3><p>{stop.note}</p><a href={stop.source}>View source <Icon name="external" size={14}/></a>
        </article>)}</div>
      </section>
    <div className="record-grid">
      <div>
        <h2>Experience &amp; recognition</h2>
        <ul className="record-list">
          <li><strong>Backend engineering intern · Fretbox</strong><a href={site.resume}>Nov 2025–May 2026 · Resume</a></li>
          <li><strong>Amazon ML Summer School 2026</strong><a href={site.resume}>Selection · resume</a></li>
          <li><strong>Chronos v1.0 finalist</strong><a href={site.resume}>AISOC Hackathon · resume</a></li>
          <li><strong>1,000+ problems solved</strong><a href={site.resume}>Competitive programming · resume</a></li>
        </ul>
      </div>
      <div>
        <h2>Credentials</h2>
        <ul className="record-list">{credentials.map(([title, source, year]) => <li key={title}><strong>{title}</strong><span>{source} · {year}</span></li>)}</ul>
      </div>
    </div>

      <section className="direction"><p className="label">What I’m exploring</p>
        <p>When should an AI assistant stop and ask for evidence? I’m exploring retrieval and tool use through that question.</p>
        <a className="ink-button" href="/work/insurance-project/">Explore BimaGyan <Icon name="external"/></a>
      </section>
    </div>
  </article>
}
