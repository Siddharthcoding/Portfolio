import { useRef, useState } from 'react'
import Computer from '../../components/Computer'
import Icon from '../../components/Icon'
import { site } from '../../data/site'

const topics = ['AI product', 'Engineering role', 'Research collaboration', 'Something else']

function Postcard({topic, message}) {
  const index = topics.indexOf(topic)
  return <section className="postcard" aria-label="Message preview" style={{'--stock':['#ffda77','#bca8ff','#a9d9fc','#a5e0bc'][index]}}>
    <div className="card-paper">
      <div className="postage" aria-hidden="true" key={topic}>
        <div className="stamp-paper"><Computer index={[0,1,3,6][index]}/></div>
        <svg viewBox="0 0 150 80" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="110" cy="40" r="37"/><circle cx="110" cy="40" r="31"/>
          {[25,35,45,55].map(y=><path key={y} d={'M2 '+y+'q18 -9 36 0t36 0'}/>)}
          <text x="110" y="46" textAnchor="middle" fill="currentColor" stroke="none">SM</text>
        </svg>
      </div>
      <p className="label">Message preview</p>
      <h2>{topic}</h2>
      <p className="card-message" tabIndex={message.trim() ? 0 : undefined}>
        {message.trim() || 'Your message will appear here as you type.'}
      </p>
      <div className="recipient"><span className="label">To</span> {site.name}</div>
    </div>
  </section>
}

export default function Contact() {
  const [topic, setTopic] = useState(topics[0])
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState('')
  const [status, setStatus] = useState('idle')
  const inFlight = useRef(false)
  const sending = status === 'sending'

  async function sendMessage(event) {
    event.preventDefault()
    if (inFlight.current) return

    const form = event.currentTarget
    const fields = new FormData(form)
    const text = fields.get('message').trim()
    if (!text) {
      form.elements.message.setCustomValidity('Please enter a message.')
      form.elements.message.reportValidity()
      return
    }
    fields.set('message', text)
    inFlight.current = true
    setStatus('sending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: AbortSignal.timeout(20000),
      })
      const result = await response.json()
      if (!response.ok || !result.ok) {
        setStatus('error')
        return
      }
      form.reset()
      setMessage('')
      setTopic(topics[0])
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied('Email address copied.')
    } catch {
      setCopied('Select the address above to copy it.')
    }
  }

  return <article className="contact-page spread">
    <header className="opening"><p className="label">07 / Contact</p><h1 className="giant">Let’s build<span>.</span></h1>
      <p className="lede">I’m interested in engineering roles, research collaborations and ideas for useful AI products.</p></header>
    <div className="contact-grid">
      <Postcard topic={topic} message={message}/>
      <form className="contact-compose" action="https://formspree.io/f/xojywqbn" method="post"
        onSubmit={sendMessage} onChange={() => setStatus('idle')}>
        <label htmlFor="contact-name">Your name (optional)</label>
        <input id="contact-name" name="name" autoComplete="name" maxLength={100} disabled={sending} />
        <label htmlFor="contact-email">Your email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required disabled={sending} />
        <label htmlFor="contact-topic">What are you reaching out about?</label>
        <select id="contact-topic" name="subject" value={topic} disabled={sending} onChange={event => setTopic(event.target.value)}>
          {topics.map(item => <option key={item}>{item}</option>)}
        </select>
        <label htmlFor="contact-message">A little context</label>
        <textarea id="contact-message" name="message" rows={4} maxLength={1400} required disabled={sending}
          value={message} placeholder="What are you working on?"
          onChange={event => {
            event.target.setCustomValidity('')
            setMessage(event.target.value)
          }} />
        <button className="button button-primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'} <Icon name="mail" size={18} />
        </button>
        <p className="tool-note" role="status">
          {status === 'sent' && 'Message sent. Thanks for reaching out!'}
          {status === 'error' && <>Couldn’t confirm sending. Please try again or <a href={`mailto:${site.email}`}>email me directly</a>.</>}
        </p>
      </form>
    </div>
    <div className="direct-line">
      <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
      <button className="text-link" type="button" onClick={copyEmail}>Copy email <Icon name="copy" size={16}/></button>
      <a className="text-link" href={site.linkedin}>LinkedIn <Icon name="external"/></a>
      <a className="text-link" href={site.github}>GitHub <Icon name="external" size={16}/></a>
    </div>
    <p className="copy-status" role="status">{copied}</p>
  </article>
}
