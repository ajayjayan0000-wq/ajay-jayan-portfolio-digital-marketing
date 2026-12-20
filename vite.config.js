import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL, seo } from './src/content/site.js'

const BASE = new URL(SITE_URL).pathname.replace(/\/?$/, '/')

/**
 * Route preload: lazy route chunks are normally discovered only after the main bundle
 * runs. This adds a tiny inline script to index.html that preloads the current URL's
 * route chunk (and its imports) in parallel with the main bundle.
 */
const ROUTES = { '/': 'Home', '/about': 'About', '/expertise': 'Expertise', '/work': 'Work', '/certifications': 'Certifications', '/contact': 'Contact', '*': 'NotFound' }
function routePreload() {
  return {
    name: 'route-preload',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const byName = {}
      for (const c of Object.values(bundle)) {
        const m = c.type === 'chunk' && c.facadeModuleId?.replace(/\\/g, '/').match(/src\/routes\/(\w+)\.jsx$/)
        if (m) byName[m[1]] = c
      }
      const collect = (c, set = new Set()) => {
        set.add(c.fileName)
        for (const i of c.imports) if (!set.has(i) && bundle[i]) collect(bundle[i], set)
        return set
      }
      const map = {}
      for (const [path, name] of Object.entries(ROUTES)) {
        if (byName[name]) map[path] = [...collect(byName[name])].filter((f) => !/^assets\/(index|react|rolldown-runtime)-/.test(f))
      }
      const html = bundle['index.html']
      if (!html) return
      const script = `<script>(function(){var m=${JSON.stringify(map)},p='/'+location.pathname.slice(${BASE.length}).replace(/\\/+$/,''),l=m[p]||m['*'];l&&l.forEach(function(f){var e=document.createElement('link');e.rel='modulepreload';e.crossOrigin='';e.href='${BASE}'+f;document.head.appendChild(e)})})()</script>`
      html.source = String(html.source).replace('<script type="module"', script + '\n    <script type="module"')
    },
  }
}

/**
 * One HTML file per route (about.html, work.html …) with its own title, description and
 * canonical link, plus 404.html. Static hosts such as GitHub Pages have no rewrites, so this
 * is what makes direct links answer normally.
 */
function routePages() {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
  const page = (html, { title, description }, path) => html
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta (?:name|property)="(?:og:|twitter:)title" content=")[^"]*/g, (_, a) => a + esc(title))
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, a) => a + esc(description))
    .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")[^"]*/g, (_, a) => a + SITE_URL + path)
  return {
    name: 'route-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html'] && String(bundle['index.html'].source)
      if (!html) return
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      for (const r of ['about', 'expertise', 'work', 'certifications', 'contact']) emit(`${r}.html`, page(html, seo[r], `/${r}`))
      emit('experience.html', page(html, seo.about, '/about')) // old address; the app redirects it
      emit('404.html', page(html, seo.notFound, '/'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [react(), tailwindcss(), routePreload(), routePages()],
  build: {
    rollupOptions: {
      output: {
        // Keep the motion libraries in their own cacheable chunk.
        manualChunks(id) {
          if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap') || id.includes('node_modules/lenis')) return 'motion'
          if (/node_modules\/(three|@react-three|react-use-measure|its-fine|zustand|suspend-react|react-reconciler|use-sync-external-store)\//.test(id)) return 'three'
          if (/node_modules\/(react|react-dom|react-router|scheduler|cookie|set-cookie-parser)\//.test(id)) return 'react'
        },
      },
    },
  },
})
