import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'

describe('Einrichtung', () => {
  // The versions of Node.js that both Vitest and create-vue support
  it('läuft mit Node.js 26 oder neuer, mit 24 ab 24.12 oder mit 22 ab 22.18', () => {
    const [major, minor] = process.versions.node.split('.').map(Number)
    const supported = major >= 26 || (major === 24 && minor >= 12) || (major === 22 && minor >= 18)
    expect(supported, `Node.js ${process.versions.node}`).toBe(true)
  })

  it('zeigt die Startseite', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Lorraine Commons')
  })
})
