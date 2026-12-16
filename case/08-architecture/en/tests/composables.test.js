import { afterEach, describe, expect, it, vi } from 'vitest'

import { apiKey, useApi } from '../src/api/index.js'
import { createMemoryApi } from '../src/api/memory.js'
import { useLocalStorage } from '../src/composables/useLocalStorage.js'
import { withSetup } from './with-setup.js'

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

// Another tab changes the entry, the browser tells this tab with a storage event
function changeInOtherTab(key, value) {
  localStorage.setItem(key, value)
  window.dispatchEvent(new StorageEvent('storage', { key, newValue: value, storageArea: localStorage }))
}

describe('Composables with a host', () => {
  it('gives useApi the API that the app provides', () => {
    const api = createMemoryApi()
    const [result, app] = withSetup(() => useApi(), { [apiKey]: api })
    expect(result).toBe(api)
    app.unmount()
  })

  it('reports a missing API as soon as the component is set up', () => {
    // Vue also warns about the error in the setup of the component
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => withSetup(() => useApi())).toThrow('No API provided')
  })

  it('follows other tabs only while the component lives', () => {
    const [favorites, app] = withSetup(() => useLocalStorage('test-favorites', []))
    changeInOtherTab('test-favorites', '[6]')
    expect(favorites.value).toEqual([6])
    app.unmount()
    changeInOtherTab('test-favorites', '[6, 1]')
    expect(favorites.value).toEqual([6])
  })
})
