const icons = {
  home: <path d="M2 12h3l3-9 4 18 4-15 3 6h3"/>,
  work: <><rect x="3" y="6" width="18" height="15" rx="2"/><path d="M8 6V3h8v3M3 12h18m-9-1v3"/></>,
  skills: <><path d="M5 3v18m7-18v18m7-18v18"/><path d="M2 8h6m1 8h6m1-7h6" strokeWidth="3.5"/></>,
  about: <><circle cx="12" cy="7.5" r="4.5"/><path d="M3 21c1-9 17-9 18 0"/></>,
  stats: <path strokeWidth="3" d="M4 20v-7m5 7V9m6 11V4m5 16V8"/>,
  file: <path d="M5 2h9l5 5v15H5zm9 0v6h5M9 12h6m-6 5h4"/>,
  mail: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>,
  right: <path d="M3 12h18m-7-7 7 7-7 7" />,
  next: <path d="M7 4l8 8-8 8" />,
  prev: <path d="M16 4l-8 8 8 8" />,
  mouse: <><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/></>,

  down: <path d="M12 4v16m-7-7 7 7 7-7" />,
  external: <path d="M5 19 19 5M6 5h13v13" />,
  github: <path stroke="none" fill="currentColor" d="M12 .9a11.3 11.3 0 0 0-3.57 22c.56.1.77-.24.77-.54v-2.1c-3.14.69-3.8-1.33-3.8-1.33-.52-1.3-1.26-1.65-1.26-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.73 2.64 1.23 3.29.95.1-.74.39-1.24.72-1.52-2.5-.28-5.14-1.25-5.14-5.59 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.1-2.99 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.55.23 2.7.11 2.99.72.79 1.15 1.8 1.15 3.03 0 4.35-2.63 5.3-5.15 5.58.41.35.77 1.04.77 2.1v3.09c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .9Z" />,
  linkedin: <g stroke="none" fill="currentColor"><circle cx="4.3" cy="4.6" r="2.2"/><path d="M2.4 8.2h3.8v13H2.4zm6.7 0h3.7V10c1.1-1.6 2.5-2.2 4.2-2.2 3.7 0 4.8 2.3 4.8 6.1v7.3h-4v-6.7c0-2.2-.6-3.2-2.3-3.2s-2.5 1.3-2.5 3.3v6.6H9.1Z"/></g>,

  link: <path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m3 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  play: <path d="m9 5 10 7-10 7z" />,
  pause: <path d="M9 5v14m6-14v14" />,
  copy: <><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M15 5H5v10" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
}

export default function Icon({ name, size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}
