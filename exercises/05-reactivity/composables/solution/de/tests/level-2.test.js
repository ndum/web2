import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { beforeEach, describe, expect, it } from 'vitest'

import App from '../src/App.vue'

const modules = import.meta.glob(['../src/composables/useFavorites.js', '../src/composables/useLocalStorage.js'])

// The file does not exist before the exercise, so the test loads it only when it is there
async function load(modules, path, name) {
  const loader = modules[path]
  expect(loader, `Lege die Datei ${path.replace('../', '')} an`.trim()).toBeDefined()
  const exported = (await loader())[name]
  expect(exported, `Exportiere die Funktion ${name}`).toBeTypeOf('function')
  return exported
}

const loadComposable = () => load(modules, '../src/composables/useFavorites.js', 'useFavorites')
const loadStorage = () => load(modules, '../src/composables/useLocalStorage.js', 'useLocalStorage')

beforeEach(() => {
  localStorage.clear()
})

describe('Vertiefung, beschädigte Einträge und useFavorites', () => {
  it('nimmt bei einem kaputten oder fremden Eintrag den Anfangswert', async () => {
    localStorage.setItem('test-list', '[3,')
    localStorage.setItem('test-text', '123')
    localStorage.setItem('test-search', 'zelt')
    const useLocalStorage = await loadStorage()
    expect(useLocalStorage('test-list', []).value).toEqual([])
    expect(useLocalStorage('test-text', '').value).toBe('')
    expect(useLocalStorage('test-search', '').value).toBe('')
  })

  it('schaltet einen Favoriten ein und aus', async () => {
    const useFavorites = await loadComposable()
    const { isFavorite, toggle, count } = useFavorites()
    toggle(6)
    expect(isFavorite(6)).toBe(true)
    expect(count.value).toBe(1)
    toggle(6)
    expect(isFavorite(6)).toBe(false)
    expect(count.value).toBe(0)
  })

  it('speichert die Favoriten unter lorraine-commons-favorites', async () => {
    const useFavorites = await loadComposable()
    const { toggle } = useFavorites()
    toggle(1)
    toggle(6)
    await nextTick()
    expect(JSON.parse(localStorage.getItem('lorraine-commons-favorites'))).toEqual([1, 6])
  })

  it('merkt sich in App die Favoriten über einen Neustart', async () => {
    const first = mount(App)
    await first.findAll('.favorite')[0].trigger('click')
    first.unmount()
    const second = mount(App)
    expect(second.findAll('.favorite')[0].attributes('aria-pressed')).toBe('true')
    expect(second.find('.favorites').text()).toBe('1 Favorit')
  })
})
