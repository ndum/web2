import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import items from '../data/items.json'
import App from '../src/App.vue'
import appSource from '../src/App.vue?raw'
import ItemCard from '../src/components/ItemCard.vue'

const views = import.meta.glob('../src/views/CatalogView.vue')

// The file does not exist before the exercise, so the test loads it only when it is there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `Lege die Datei ${path.replace('../', '')} an`.trim()).toBeDefined()
  return (await loader()).default
}

describe('Knobelei, die Seite des Katalogs mit zwei Models', () => {
  it('meldet Suchtext und Kategorie mit update:query und update:category', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView, { props: { items, query: '', category: '' } })
    await page.find('#search').setValue('säge')
    await page.find('#category').setValue('Werkzeug')
    expect(page.emitted('update:query')).toEqual([['säge']])
    expect(page.emitted('update:category')).toEqual([['Werkzeug']])
  })

  it('zeigt die Dinge, die zu Suchtext und Kategorie von aussen passen', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView, { props: { items, query: 'zelt', category: 'Camping' } })
    expect(page.findAllComponents(ItemCard).map((card) => card.props('name'))).toEqual([
      'Zelt für vier Personen',
      'Zelt für zwei Personen',
    ])
  })

  it('gibt das Event reserve weiter', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView, { props: { items } })
    await page.find('button.reserve').trigger('click')
    expect(page.emitted('reserve')).toEqual([[1]])
  })

  it('lässt Suchtext und Kategorie in App', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const wrapper = mount(App)
    const page = wrapper.findComponent(CatalogView)
    expect(page.exists(), 'App.vue verwendet CatalogView').toBe(true)
    await page.find('#search').setValue('säge')
    expect(page.props('query')).toBe('säge')
    expect(appSource).toMatch(/v-model:query/)
    expect(appSource).toMatch(/v-model:category/)
    await page.find('button.reserve').trigger('click')
    expect(wrapper.find('.message').text()).toBe('Reservation für Stichsäge angefragt.')
  })
})
