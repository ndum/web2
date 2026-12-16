import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import * as keys from '../src/keys.js'

describe('[%Knobelei, abmelden im Formular|Challenge, signing out in the form%]', () => {
  it('[%legt den Schlüssel logoutKey in keys.js fest|defines the key logoutKey in keys.js%]', () => {
    expect(typeof keys.logoutKey, '[%Exportiere in src/keys.js ein Symbol logoutKey|Export a symbol logoutKey from src/keys.js%]').toBe('symbol')
  })

  it('[%zeigt im Formular, wer angemeldet ist|shows in the form who is signed in%]', () => {
    const line = mount(App).find('form .member')
    expect(line.exists(), '[%Ergänze im Formular ein Element mit der Klasse member|Add an element with the class member to the form%]').toBe(true)
    expect(line.text()).toContain('[%Angemeldet als Martina Hostettler|Signed in as Martina Hostettler%]')
  })

  it('[%meldet über die Funktion von App ab und leert das Feld|signs out through the function of App and empties the field%]', async () => {
    const wrapper = mount(App)
    const button = wrapper.find('button.logout')
    expect(button.exists(), '[%Ergänze einen button mit der Klasse logout|Add a button with the class logout%]').toBe(true)
    await button.trigger('click')
    expect(wrapper.find('.member').exists()).toBe(false)
    expect(wrapper.find('#member').element.value).toBe('')
  })
})
