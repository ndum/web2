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
  expect(loader, `Create the file ${path.replace('../', '')} `.trim()).toBeDefined()
  return (await loader()).default
}

describe('Challenge, the catalog page with two models', () => {
  it('reports search text and category with update:query and update:category', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView, { props: { items, query: '', category: '' } })
    await page.find('#search').setValue('saw')
    await page.find('#category').setValue('Tools')
    expect(page.emitted('update:query')).toEqual([['saw']])
    expect(page.emitted('update:category')).toEqual([['Tools']])
  })

  it('shows the things that match the search text and category from outside', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView, { props: { items, query: 'tent', category: 'Camping' } })
    expect(page.findAllComponents(ItemCard).map((card) => card.props('name'))).toEqual([
      'Tent for four',
      'Tent for two',
    ])
  })

  it('passes the event reserve on', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView, { props: { items } })
    await page.find('button.reserve').trigger('click')
    expect(page.emitted('reserve')).toEqual([[1]])
  })

  it('leaves search text and category in App', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const wrapper = mount(App)
    const page = wrapper.findComponent(CatalogView)
    expect(page.exists(), 'App.vue uses CatalogView').toBe(true)
    await page.find('#search').setValue('saw')
    expect(page.props('query')).toBe('saw')
    expect(appSource).toMatch(/v-model:query/)
    expect(appSource).toMatch(/v-model:category/)
    await page.find('button.reserve').trigger('click')
    expect(wrapper.find('.message').text()).toBe('Reservation requested for Jigsaw.')
  })
})
