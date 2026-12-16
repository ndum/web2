import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import ItemCard from '../src/components/ItemCard.vue'

const searchBars = import.meta.glob('../src/components/SearchBar.vue')
const filters = import.meta.glob('../src/components/CategoryFilter.vue')

// The files do not exist before the exercise, so the test loads them only when they are there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `Create the file ${path.replace('../', '')} `.trim()).toBeDefined()
  return (await loader()).default
}

describe('Going further, search field and category as components', () => {
  it('reports every input in the search field with update:modelValue', async () => {
    const SearchBar = await load(searchBars, '../src/components/SearchBar.vue')
    const bar = mount(SearchBar, { props: { modelValue: '' } })
    await bar.find('input').setValue('saw')
    expect(bar.emitted('update:modelValue')).toEqual([['saw']])
    expect(mount(SearchBar, { props: { modelValue: 'tent' } }).find('input').element.value).toBe('tent')
  })

  it('shows the categories and reports the choice with update:modelValue', async () => {
    const CategoryFilter = await load(filters, '../src/components/CategoryFilter.vue')
    const filter = mount(CategoryFilter, { props: { modelValue: '', categories: ['Garden', 'Tools'] } })
    expect(filter.findAll('option').map((option) => option.text())).toEqual([
      'All categories',
      'Garden',
      'Tools',
    ])
    await filter.find('select').setValue('Garden')
    expect(filter.emitted('update:modelValue')).toEqual([['Garden']])
  })

  it('filters the catalog through both components', async () => {
    const SearchBar = await load(searchBars, '../src/components/SearchBar.vue')
    const CategoryFilter = await load(filters, '../src/components/CategoryFilter.vue')
    const wrapper = mount(App)
    await wrapper.findComponent(CategoryFilter).find('select').setValue('Tools')
    expect(wrapper.findAllComponents(ItemCard)).toHaveLength(10)
    await wrapper.findComponent(SearchBar).find('input').setValue('saw')
    expect(wrapper.findAllComponents(ItemCard)).toHaveLength(2)
  })
})
