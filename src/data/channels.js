export const channels = [
  ['arrival', 'Intro', 'home', ''],
  ['projects', 'Projects', 'work', 'Explore job tracking, adaptive learning and document retrieval.'],
  ['skills', 'Skills', 'skills', 'Trace a technology back to the problem it solved.'],
  ['about', 'About', 'about', 'From coding contests at KIIT to backend engineering at Fretbox.'],
  ['activity', 'Activity', 'stats', 'Explore contest ratings, practice stats and GitHub contributions.'],
  ['resume', 'Resume', 'file', 'Read my experience and download the original PDF.'],
  ['contact', 'Contact', 'mail', 'Send me a role, research question or product idea.'],
]

export const pagePath = i => i ? '/' + channels[i][0] + '/' : '/'
