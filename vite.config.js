import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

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
      const script = `<script>(function(){var m=${JSON.stringify(map)},p=location.pathname.replace(/\\/+$/,'')||'/',l=m[p]||m['*'];l&&l.forEach(function(f){var e=document.createElement('link');e.rel='modulepreload';e.crossOrigin='';e.href='/'+f;document.head.appendChild(e)})})()</script>`
      html.source = String(html.source).replace('<script type="module"', script + '\n    <script type="module"')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), routePreload()],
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
