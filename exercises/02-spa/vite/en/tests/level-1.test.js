import { describe, expect, it } from 'vitest'

import config from '../vite.config.js'

// The configuration may be an object or, after the challenge, a function of the mode
const resolved = typeof config === 'function' ? config({ command: 'serve', mode: 'development' }) : config

// A rule of the proxy is either the address of the target or an object with the field target
const target = (rule) => (typeof rule === 'string' ? rule : rule?.target)

describe('Getting started, the catalog through the proxy', () => {
  it('forwards /items to the small server', () => {
    expect(target(resolved.server?.proxy?.['/items']), 'Add a rule for /items under server.proxy in vite.config.js').toBe(
      'http://localhost:3000',
    )
  })

  it('forwards no other addresses', () => {
    expect(Object.keys(resolved.server?.proxy ?? {})).toEqual(['/items'])
  })
})
