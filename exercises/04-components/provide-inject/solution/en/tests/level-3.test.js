import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import * as keys from '../src/keys.js'

describe('Challenge, signing out in the form', () => {
  it('defines the key logoutKey in keys.js', () => {
    expect(typeof keys.logoutKey, 'Export a symbol logoutKey from src/keys.js').toBe('symbol')
  })

  it('shows in the form who is signed in', () => {
    const line = mount(App).find('form .member')
    expect(line.exists(), 'Add an element with the class member to the form').toBe(true)
    expect(line.text()).toContain('Signed in as Martina Hostettler')
  })

  it('signs out through the function of App and empties the field', async () => {
    const wrapper = mount(App)
    const button = wrapper.find('button.logout')
    expect(button.exists(), 'Add a button with the class logout').toBe(true)
    await button.trigger('click')
    expect(wrapper.find('.member').exists()).toBe(false)
    expect(wrapper.find('#member').element.value).toBe('')
  })
})
