import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'

describe('Setup', () => {
  // The versions of Node.js that both Vitest and create-vue support
  it('runs on Node.js 26 or newer, on 24 from 24.12 or on 22 from 22.18', () => {
    const [major, minor] = process.versions.node.split('.').map(Number)
    const supported = major >= 26 || (major === 24 && minor >= 12) || (major === 22 && minor >= 18)
    expect(supported, `Node.js ${process.versions.node}`).toBe(true)
  })

  it('shows the start page', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Lorraine Commons')
  })
})
