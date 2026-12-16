import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import App from '../src/App.vue'
import appSource from '../src/App.vue?raw'

const headers = import.meta.glob('../src/components/AppHeader.vue')
const footers = import.meta.glob('../src/components/AppFooter.vue')
const hours = import.meta.glob('../src/components/OpeningHours.vue')

// The files do not exist before the exercise, so the test loads them only when they are there
async function load(modules, path) {
  const loader = modules[path]
  expect(loader, `Lege die Datei ${path.replace('../', '')} an`.trim()).toBeDefined()
  return (await loader()).default
}

describe('Einstieg, Kopf und Fuss als Komponenten', () => {
  it('zeigt den Namen des Vereins als Link zum Katalog', async () => {
    const AppHeader = await load(headers, '../src/components/AppHeader.vue')
    const link = mount(AppHeader).find('header a')
    expect(link.attributes('href')).toBe('#/')
    expect(link.text()).toBe('Lorraine Commons')
  })

  it('zeigt beide Öffnungszeiten in einer eigenen Komponente', async () => {
    const OpeningHours = await load(hours, '../src/components/OpeningHours.vue')
    const text = mount(OpeningHours).text()
    expect(text).toContain('Mittwoch 17 bis 19 Uhr')
    expect(text).toContain('Samstag 10 bis 13 Uhr')
  })

  it('setzt die Öffnungszeiten in den Fuss', async () => {
    const AppFooter = await load(footers, '../src/components/AppFooter.vue')
    const OpeningHours = await load(hours, '../src/components/OpeningHours.vue')
    const footer = mount(AppFooter)
    expect(footer.find('footer').exists()).toBe(true)
    expect(footer.findComponent(OpeningHours).exists()).toBe(true)
  })

  it('steht in App.vue als Komponenten statt als HTML', async () => {
    const AppHeader = await load(headers, '../src/components/AppHeader.vue')
    const AppFooter = await load(footers, '../src/components/AppFooter.vue')
    const app = mount(App)
    expect(app.findComponent(AppHeader).exists()).toBe(true)
    expect(app.findComponent(AppFooter).exists()).toBe(true)
    expect(appSource).not.toMatch(/<header/)
    expect(appSource).not.toMatch(/<footer/)
  })
})
