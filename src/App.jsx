import { useEffect, useState } from 'react'
import { Footer, Header } from './components/SiteLayout'
import useScrollPacing from './hooks/useScrollPacing'
import useScrollReveals from './hooks/useScrollReveals'
import { getRoute } from './routes'

export default function App({ pathname = '/' }) {
  const route = getRoute(pathname)
  const Page = route.content
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(preference.matches)
    sync()
    preference.addEventListener('change', sync)
    try { setPaused(sessionStorage.getItem('signal-atlas-motion') === 'off') } catch {}
    return () => preference.removeEventListener('change', sync)
  }, [])

  function toggleMotion() {
    setPaused(!paused)
    try { sessionStorage.setItem('signal-atlas-motion', paused ? 'on' : 'off') } catch {}
  }

  const motionAllowed = !paused && !reduced
  const home = route.path === '/'
  useScrollPacing(motionAllowed)
  const main = useScrollReveals(motionAllowed, {
    selector: '.track-entry, .profile-list article, .resume-record > div, .contest-profiles, .activity-panel, .postcard, .contact-compose',
  })

  return <div id="top" data-page={route.path.split('/')[1]} className={home ? 'studio' : 'paper'} data-motion={motionAllowed ? 'on' : 'off'}>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header reduced={reduced} motionAllowed={motionAllowed} toggleMotion={toggleMotion}/>
    <main id="main" tabIndex={-1} ref={main}>
      <Page motionAllowed={motionAllowed} reduced={reduced} toggleMotion={toggleMotion} />
    </main>
    <Footer path={route.path} />
  </div>
}
