import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import ItemCard from '../src/components/ItemCard.vue'

const searchBars = import.meta.glob('../src/components/SearchBar.vue')
const filters = import.meta.glob('../src/components/CategoryFilter.vue')

// The files do not exist before the exercise, so the test loads them only when they are there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `[%Lege die Datei|Create the file%] ${path.replace('../', '')} [%an|%]`.trim()).toBeDefined()
  return (await loader()).default
}

describe('[%Vertiefung, Suchfeld und Kategorie als Komponenten|Going further, search field and category as components%]', () => {
  it('[%meldet jede Eingabe im Suchfeld mit update:modelValue|reports every input in the search field with update:modelValue%]', async () => {
    const SearchBar = await load(searchBars, '../src/components/SearchBar.vue')
    const bar = mount(SearchBar, { props: { modelValue: '' } })
    await bar.find('input').setValue('[%säge|saw%]')
    expect(bar.emitted('update:modelValue')).toEqual([['[%säge|saw%]']])
    expect(mount(SearchBar, { props: { modelValue: '[%zelt|tent%]' } }).find('input').element.value).toBe('[%zelt|tent%]')
  })

  it('[%zeigt die Kategorien und meldet die Wahl mit update:modelValue|shows the categories and reports the choice with update:modelValue%]', async () => {
    const CategoryFilter = await load(filters, '../src/components/CategoryFilter.vue')
    const filter = mount(CategoryFilter, { props: { modelValue: '', categories: ['[%Garten|Garden%]', '[%Werkzeug|Tools%]'] } })
    expect(filter.findAll('option').map((option) => option.text())).toEqual([
      '[%Alle Kategorien|All categories%]',
      '[%Garten|Garden%]',
      '[%Werkzeug|Tools%]',
    ])
    await filter.find('select').setValue('[%Garten|Garden%]')
    expect(filter.emitted('update:modelValue')).toEqual([['[%Garten|Garden%]']])
  })

  it('[%filtert den Katalog über beide Komponenten|filters the catalog through both components%]', async () => {
    const SearchBar = await load(searchBars, '../src/components/SearchBar.vue')
    const CategoryFilter = await load(filters, '../src/components/CategoryFilter.vue')
    const wrapper = mount(App)
    await wrapper.findComponent(CategoryFilter).find('select').setValue('[%Werkzeug|Tools%]')
    expect(wrapper.findAllComponents(ItemCard)).toHaveLength(10)
    await wrapper.findComponent(SearchBar).find('input').setValue('[%säge|saw%]')
    expect(wrapper.findAllComponents(ItemCard)).toHaveLength(2)
  })
})
