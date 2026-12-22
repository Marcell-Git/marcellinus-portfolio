import { copyFileSync, mkdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Same slugs as in src/projects.js
const PROJECT_PAGES = ['rsud-bagas-waras', 'klaten-whistleblowing', 'aquatrack', 'village-website']

// Gives every project page a real file, so opening or refreshing its address
// works on any static host without redirect rules
const projectPages = {
  name: 'project-pages',
  apply: 'build',
  closeBundle() {
    for (const slug of PROJECT_PAGES) {
      mkdirSync(`dist/projects/${slug}`, { recursive: true })
      copyFileSync('dist/index.html', `dist/projects/${slug}/index.html`)
    }
  },
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), projectPages],
})
