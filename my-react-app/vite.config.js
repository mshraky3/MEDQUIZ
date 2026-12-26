import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import localPreview from './dev/localPreview.js'

// ANALYZE=1 npm run build to get stats.html — previously ran (and wrote a
// 649KB stats.html into the repo) on every single production build.
const analyze = process.env.ANALYZE === '1'

// Local video preview (dev server only). Set SQB_VIDEO_DIR to the private video
// folder; the app then talks to sample data instead of any real server.
const videoDir = process.env.SQB_VIDEO_DIR
if (videoDir) {
  const port = process.env.PREVIEW_PORT || process.argv[process.argv.indexOf('--port') + 1]
  process.env.VITE_API_URL = `http://localhost:${/^\d+$/.test(port) ? port : 5188}/mock-api`
  process.env.VITE_VIDEO_BASE = '/local-videos'
}

// Files the browser can ask for together with the HTML instead of finding them
// one after the other: the fonts for the visitor's language, and for someone
// signed in, the connection to the API and the code of the page they open.
// Only the browser knows the language, the page and the session, hence a script.
const API_ORIGIN = 'https://medquiz.vercel.app'
const PAGES = {
  '/quizs': 'quizs/QUIZS.jsx',
  '/summaries': 'study/StudyPage.jsx',
  '/videos': 'study/StudyPage.jsx',
  '/analysis': 'analysis/Analysis.jsx',
}
const earlyHints = {
  name: 'early-hints',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      if (!bundle) return []
      const names = Object.keys(bundle)
      const font = (part) => {
        const found = names.find((f) => f.includes(`${part}-wght-normal`) && f.endsWith('.woff2'))
        if (!found) throw new Error(`early-hints: no font file for ${part}`)
        return `/${found}`
      }
      const files = (source) => {
        const page = Object.values(bundle).find((c) => c.moduleIds?.some((id) => id.replaceAll('\\', '/').endsWith(`/components/${source}`)))
        if (!page) throw new Error(`early-hints: no code file for ${source}`)
        const seen = new Set()
        const walk = (name) => {
          if (seen.has(name) || html.includes(name) || bundle[name]?.isEntry) return
          seen.add(name)
          bundle[name].imports.forEach(walk)
          bundle[name].viteMetadata?.importedCss.forEach((css) => { if (!html.includes(css)) seen.add(css) })
        }
        walk(page.fileName)
        return [...seen].map((f) => `/${f}`)
      }
      const pages = Object.fromEntries(Object.entries(PAGES).map(([path, source]) => [path, files(source)]))
      return [{
        tag: 'script',
        injectTo: 'head-prepend',
        children: `(function(){var p=location.pathname,en=(p+'/').indexOf('/en/')===0,u=0;
try{en=en||localStorage.getItem('sqb_lang')==='en';u=localStorage.getItem('sessionToken')}catch(e){}
function add(rel,href,as){var l=document.createElement('link');l.rel=rel;if(as)l.as=as;if(as==='font')l.type='font/woff2';if(as!=='style')l.crossOrigin='';l.href=href;document.head.appendChild(l)}
(en?${JSON.stringify([font('inter-latin')])}:${JSON.stringify([font('cairo-arabic'), font('cairo-latin')])}).forEach(function(f){add('preload',f,'font')});
if(u){add('preconnect','${API_ORIGIN}');(${JSON.stringify(pages)}[p]||[]).forEach(function(f){f.slice(-4)==='.css'?add('preload',f,'style'):add('modulepreload',f)})}})()`,
      }]
    },
  },
}

export default defineConfig({
  plugins: [
    react(),
    earlyHints,
    ...(videoDir ? [localPreview(videoDir)] : []),
    ...(analyze ? [visualizer()] : [])
  ],
  // A worktree's node_modules can be a link to another checkout; without this the
  // preview refuses to serve the fonts from there.
  ...(videoDir ? { server: { fs: { allow: ['.', fs.realpathSync('node_modules')] } } } : {}),
  build: {
    target: 'es2022',
    minify: 'terser',
    terserOptions: {
      compress: {
        // console.error must survive — utils/errorTracking.js's whole job is
        // reporting real production errors, and drop_console strips it along
        // with the debug console.log calls it was actually meant to remove.
        pure_funcs: ['console.log', 'console.debug', 'console.info'],
        drop_debugger: true
      }
    },
    rollupOptions: {
      output: {
        // Was one chunk PER node_modules package — 89 JS files, 20 of them
        // under 2KB (a 1-byte react-router-dom chunk, a 68-byte
        // tiny-invariant, a 116-byte cookie), each its own request and its
        // own <link rel=modulepreload>. Explicit groups instead: a handful of
        // vendor chunks along real usage boundaries, everything else left to
        // Rollup's own bundling.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor';
          if (/node_modules\/(react-router|react-router-dom|cookie|set-cookie-parser|turbo-stream)\//.test(id)) return 'router-vendor';
          // recharts deliberately NOT grouped here — it's a documented Vite/
          // Rollup gotcha that a named manualChunks group can end up in every
          // route's <link rel=modulepreload> dependency manifest (including
          // the landing page's), even when nothing on that route imports it,
          // because Vite can't always prove which lazy entry points need a
          // string-named chunk and preloads it conservatively. Left to
          // Rollup's automatic chunking, recharts (already only imported by
          // the lazy Admin/Growth routes) correctly stays out of the eager
          // graph — this was verified by diffing index.html's preload list.
          return undefined;
        }
      }
    }
  },
  optimizeDeps: {
    include: ['react', 'react-dom']
  }
})