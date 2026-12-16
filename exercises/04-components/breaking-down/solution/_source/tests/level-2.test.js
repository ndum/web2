import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import appSource from '../src/App.vue?raw'

const views = import.meta.glob('../src/views/CatalogView.vue')

// The file does not exist before the exercise, so the test loads it only when it is there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `[%Lege die Datei|Create the file%] ${path.replace('../', '')} [%an|%]`.trim()).toBeDefined()
  return (await loader()).default
}

const names = (wrapper) => wrapper.findAll('.catalog li .name').map((name) => name.text())

describe('[%Vertiefung, der Katalog als Seite|Going further, the catalog as a page%]', () => {
  it('[%zeigt den Katalog mit der Suche in der Seite CatalogView|shows the catalog with its search in the page CatalogView%]', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView)
    expect(names(page)).toHaveLength(60)
    await page.find('#search').setValue('[%säge|saw%]')
    expect(names(page)).toEqual(['[%Stichsäge|Jigsaw%]', '[%Kreissäge|Circular saw%]'])
  })

  it('[%lässt in App.vue nur Kopf, Katalog und Fuss|leaves only header, catalog and footer in App.vue%]', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    expect(mount(App).findComponent(CatalogView).exists()).toBe(true)
    expect(appSource, '[%Der Suchtext gehört jetzt zu CatalogView|The search text now belongs to CatalogView%]').not.toMatch(/v-model|<input|ref\(/)
  })
})
