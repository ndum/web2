import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import * as keys from '../src/keys.js'

describe('Knobelei, abmelden im Formular', () => {
  it('legt den Schlüssel logoutKey in keys.js fest', () => {
    expect(typeof keys.logoutKey, 'Exportiere in src/keys.js ein Symbol logoutKey').toBe('symbol')
  })

  it('zeigt im Formular, wer angemeldet ist', () => {
    const line = mount(App).find('form .member')
    expect(line.exists(), 'Ergänze im Formular ein Element mit der Klasse member').toBe(true)
    expect(line.text()).toContain('Angemeldet als Martina Hostettler')
  })

  it('meldet über die Funktion von App ab und leert das Feld', async () => {
    const wrapper = mount(App)
    const button = wrapper.find('button.logout')
    expect(button.exists(), 'Ergänze einen button mit der Klasse logout').toBe(true)
    await button.trigger('click')
    expect(wrapper.find('.member').exists()).toBe(false)
    expect(wrapper.find('#member').element.value).toBe('')
  })
})
