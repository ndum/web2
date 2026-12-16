import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import App from '../src/App.vue'

// The tests run as if today were Monday, 2 November 2026
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-11-02T09:00:00Z'))
})

afterEach(() => {
  vi.useRealTimers()
})

describe('Einstieg, die Anfrage erfassen', () => {
  it('fasst die Anfrage nach dem Senden zusammen', async () => {
    const wrapper = mount(App)
    await wrapper.find('#member').setValue('  M-117 ')
    await wrapper.find('#from').setValue('2026-11-18')
    await wrapper.find('#to').setValue('2026-11-21')
    // From the next exercise on, a request needs the confirmation of the loan rules
    await wrapper.find('#rules').setValue(true)
    await wrapper.find('form').trigger('submit')
    const summary = wrapper.find('.summary')
    expect(summary.exists(), 'Ergänze ein Element mit der Klasse summary').toBe(true)
    expect(summary.text()).toBe(
      'Reservationsanfrage von M-117 für Bohrmaschine vom 18.11.2026 bis 21.11.2026 erfasst.',
    )
  })

  it('lädt die Seite beim Senden nicht neu', () => {
    const wrapper = mount(App)
    const event = new Event('submit', { cancelable: true })
    wrapper.find('form').element.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
  })
})
