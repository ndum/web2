import { describe, expect, it } from 'vitest'

import config from '../vite.config.js'

// The configuration may be an object or, after the challenge, a function of the mode
const resolved = typeof config === 'function' ? config({ command: 'serve', mode: 'development' }) : config

// A rule of the proxy is either the address of the target or an object with the field target
const target = (rule) => (typeof rule === 'string' ? rule : rule?.target)

describe('Einstieg, der Katalog über den Proxy', () => {
  it('leitet /items an den kleinen Server weiter', () => {
    expect(target(resolved.server?.proxy?.['/items']), 'Ergänze in vite.config.js unter server.proxy eine Regel für /items').toBe(
      'http://localhost:3000',
    )
  })

  it('leitet sonst keine Adressen weiter', () => {
    expect(Object.keys(resolved.server?.proxy ?? {})).toEqual(['/items'])
  })
})
