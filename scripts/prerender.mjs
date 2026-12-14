import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { createServer } from 'vite'

const output = resolve('dist')
const template = await readFile(resolve(output, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(resolve(output, '.vite/manifest.json'), 'utf8'))
const appMarker = '<!--portfolio-app-->'
const headMarker = '<!--portfolio-head-->'

if (!template.includes(appMarker) || !template.includes(headMarker)) {
  throw new Error('The portfolio HTML template is missing its prerender markers.')
}

const escape = text => String(text)
  .replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})

try {
  const { render, routes, site } = await server.ssrLoadModule('/src/entry-server.jsx')
  const home = routes[0]
  const publicRoutes = routes.filter(route => route.path !== '/404/')
  const socialImage = `${site.url}/social.png`

  for (const route of routes) {
    const canonical = site.url + route.path
    const title = escape(route.title)
    const description = escape(route.description)
    const structuredData = route === home ? {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Person', '@id': `${site.url}/#person`, name: site.name, url: site.url, sameAs: [site.github, site.linkedin], knowsAbout: ['Artificial intelligence', 'Machine learning', 'Agentic AI', 'Full-stack development'] },
        { '@type': 'WebSite', name: 'Portfolio synthesizer', url: site.url, author: { '@id': `${site.url}/#person` } },
      ],
    } : null
    const head = [
      `<meta name="description" content="${description}">`,
      route.path === '/404/' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`,
      '<meta property="og:type" content="website">',
      `<meta property="og:url" content="${canonical}">`,
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="${description}">`,
      `<meta property="og:image" content="${socialImage}">`,
      '<meta property="og:image:alt" content="Portfolio synthesizer by Siddharth Kumar Mishra">',
      '<meta name="twitter:card" content="summary_large_image">',
      structuredData ? `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>` : '',
    ].filter(Boolean).join('\n    ')

    const html = render(route.path).replace(/\/src\/assets\/[^"\s]+/g, asset => {
      const built = manifest[asset.slice(1)]
      if (!built) throw new Error(`No production asset found for ${asset}`)
      return `/${built.file}`
    })
    const page = template
      .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
      .replace(headMarker, () => head)
      .replace('<div id="root">', () => `<div id="root" data-prerendered-path="${route.path}">`)
      .replace(appMarker, () => html)
    const filename = route.path === '/404/' ? '404.html' : `${route.path.slice(1)}index.html`
    const target = resolve(output, filename)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, page)
  }

  await copyFile('src/assets/brand/social.png', resolve(output, 'social.png'))
  const licenseDirectory = resolve(output, 'licenses')
  await mkdir(licenseDirectory, { recursive: true })
  await Promise.all(['manrope-OFL.txt', 'plex-OFL.txt', 'barlow-condensed-OFL.txt'].map(file =>
    copyFile(resolve('src/assets/fonts', file), resolve(licenseDirectory, file))))
  await writeFile(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicRoutes.map(route => `  <url><loc>${site.url}${route.path}</loc></url>`).join('\n')}\n</urlset>\n`)
  await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`)
  console.log(`Pre-rendered ${publicRoutes.length} indexable routes and a 404 page.`)
} finally {
  await server.close()
}
