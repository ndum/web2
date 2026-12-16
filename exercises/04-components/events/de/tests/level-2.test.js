import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import ItemCard from '../src/components/ItemCard.vue'

const searchBars = import.meta.glob('../src/components/SearchBar.vue')
const filters = import.meta.glob('../src/components/CategoryFilter.vue')

// The files do not exist before the exercise, so the test loads them only when they are there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `Lege die Datei ${path.replace('../', '')} an`.trim()).toBeDefined()
  return (await loader()).default
}

describe('Vertiefung, Suchfeld und Kategorie als Komponenten', () => {
  it('meldet jede Eingabe im Suchfeld mit update:modelValue', async () => {
    const SearchBar = await load(searchBars, '../src/components/SearchBar.vue')
    const bar = mount(SearchBar, { props: { modelValue: '' } })
    await bar.find('input').setValue('säge')
    expect(bar.emitted('update:modelValue')).toEqual([['säge']])
    expect(mount(SearchBar, { props: { modelValue: 'zelt' } }).find('input').element.value).toBe('zelt')
  })

  it('zeigt die Kategorien und meldet die Wahl mit update:modelValue', async () => {
    const CategoryFilter = await load(filters, '../src/components/CategoryFilter.vue')
    const filter = mount(CategoryFilter, { props: { modelValue: '', categories: ['Garten', 'Werkzeug'] } })
    expect(filter.findAll('option').map((option) => option.text())).toEqual([
      'Alle Kategorien',
      'Garten',
      'Werkzeug',
    ])
    await filter.find('select').setValue('Garten')
    expect(filter.emitted('update:modelValue')).toEqual([['Garten']])
  })

  it('filtert den Katalog über beide Komponenten', async () => {
    const SearchBar = await load(searchBars, '../src/components/SearchBar.vue')
    const CategoryFilter = await load(filters, '../src/components/CategoryFilter.vue')
    const wrapper = mount(App)
    await wrapper.findComponent(CategoryFilter).find('select').setValue('Werkzeug')
    expect(wrapper.findAllComponents(ItemCard)).toHaveLength(10)
    await wrapper.findComponent(SearchBar).find('input').setValue('säge')
    expect(wrapper.findAllComponents(ItemCard)).toHaveLength(2)
  })
})
