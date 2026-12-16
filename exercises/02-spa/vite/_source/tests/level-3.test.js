import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { build } from 'vite'
import { describe, expect, it } from 'vitest'

import config from '../vite.config.js'

const project = fileURLToPath(new URL('..', import.meta.url))
// Vite passes the mode to a configuration that is a function, an object is the same in every mode
const base = (mode, command) => (typeof config === 'function' ? config({ command, mode }) : config).base

describe('[%Knobelei, der absolute Basispfad nur für den Build|Challenge, the absolute base path for the build only%]', () => {
  it('[%setzt den Basispfad /lorraine-commons/ nur im Modus production|sets the base path /lorraine-commons/ in the mode production only%]', () => {
    expect(base('production', 'build'), '[%Setze base für den Build in vite.config.js|Set base for the build in vite.config.js%]').toBe('/lorraine-commons/')
    expect(base('development', 'serve') ?? '/', '[%Der Server für die Entwicklung bleibt unter /|The dev server stays at /%]').toBe('/')
  })

  it('[%baut eine Seite, die ihr Skript unter /lorraine-commons/ sucht|builds a page that looks for its script below /lorraine-commons/%]', async () => {
    const outDir = await mkdtemp(join(tmpdir(), 'web2-build-'))
    try {
      await build({ root: project, mode: 'production', logLevel: 'silent', build: { outDir, emptyOutDir: true } })
      const page = await readFile(join(outDir, 'index.html'), 'utf8')
      const script = /<script type="module"[^>]*src="([^"]+)"/.exec(page)?.[1] ?? ''
      expect(script.startsWith('/lorraine-commons/assets/'), script).toBe(true)
    } finally {
      await rm(outDir, { recursive: true, force: true })
    }
  }, 30_000)
})
