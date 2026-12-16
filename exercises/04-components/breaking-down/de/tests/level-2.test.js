import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import appSource from '../src/App.vue?raw'

const views = import.meta.glob('../src/views/CatalogView.vue')

// The file does not exist before the exercise, so the test loads it only when it is there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `Lege die Datei ${path.replace('../', '')} an`.trim()).toBeDefined()
  return (await loader()).default
}

const names = (wrapper) => wrapper.findAll('.catalog li .name').map((name) => name.text())

describe('Vertiefung, der Katalog als Seite', () => {
  it('zeigt den Katalog mit der Suche in der Seite CatalogView', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView)
    expect(names(page)).toHaveLength(60)
    await page.find('#search').setValue('säge')
    expect(names(page)).toEqual(['Stichsäge', 'Kreissäge'])
  })

  it('lässt in App.vue nur Kopf, Katalog und Fuss', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    expect(mount(App).findComponent(CatalogView).exists()).toBe(true)
    expect(appSource, 'Der Suchtext gehört jetzt zu CatalogView').not.toMatch(/v-model|<input|ref\(/)
  })
})
