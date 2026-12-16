import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'

import items from '../data/items.json'
import App from '../src/App.vue'
import ReservationForm from '../src/components/ReservationForm.vue'
import { memberKey } from '../src/keys.js'
import ItemView from '../src/views/ItemView.vue'

const member = ref({ number: 'M-204', name: 'Mitglied M-204' })

describe('Einstieg, die Mitgliedernummer tief im Baum', () => {
  it('füllt die Mitgliedernummer aus dem bereitgestellten Mitglied', () => {
    const form = mount(ReservationForm, { props: { item: items[0] }, global: { provide: { [memberKey]: member } } })
    expect(form.find('#member').element.value).toBe('M-204')
    // Without a member the field stays empty
    expect(mount(ReservationForm, { props: { item: items[0] } }).find('#member').element.value).toBe('')
  })

  it('bekommt das Mitglied von App, ohne Prop in ItemView', () => {
    expect(ItemView.props?.member).toBeUndefined()
    expect(mount(App).find('#member').element.value, 'Stell das Mitglied in App.vue mit provide bereit').toBe('M-117')
  })
})
