import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import appSource from '../src/App.vue?raw'

const views = import.meta.glob('../src/views/CatalogView.vue')

// The file does not exist before the exercise, so the test loads it only when it is there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `Create the file ${path.replace('../', '')} `.trim()).toBeDefined()
  return (await loader()).default
}

const names = (wrapper) => wrapper.findAll('.catalog li .name').map((name) => name.text())

describe('Going further, the catalog as a page', () => {
  it('shows the catalog with its search in the page CatalogView', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    const page = mount(CatalogView)
    expect(names(page)).toHaveLength(60)
    await page.find('#search').setValue('saw')
    expect(names(page)).toEqual(['Jigsaw', 'Circular saw'])
  })

  it('leaves only header, catalog and footer in App.vue', async () => {
    const CatalogView = await load(views, '../src/views/CatalogView.vue')
    expect(mount(App).findComponent(CatalogView).exists()).toBe(true)
    expect(appSource, 'The search text now belongs to CatalogView').not.toMatch(/v-model|<input|ref\(/)
  })
})
