import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Files that already live at the repo root and must keep their public URLs
// (/cv/*.pdf, /img/*, /simone-tami.vcf). Served as-is in dev, copied into dist on build.
const STATIC_PATHS = ['cv', 'img', 'simone-tami.vcf', '.nojekyll']

function copyRootStatic(): Plugin {
  let outDir = 'dist'
  return {
    name: 'copy-root-static',
    apply: 'build',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      for (const p of STATIC_PATHS) {
        if (existsSync(p)) cpSync(p, resolve(outDir, p), { recursive: true })
      }
    },
  }
}

export default defineConfig({
  // Relative asset paths: works on simotami19.github.io and in any subfolder.
  base: './',
  plugins: [react(), copyRootStatic()],
  server: { host: true, port: 5173 },
  build: { chunkSizeWarningLimit: 1200 },
})
