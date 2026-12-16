import { describe, expect, it } from 'vitest'

import { addPart } from '../src/catalog.js'

const createItems = () => [
  { id: 1, name: 'Bohrmaschine', availableFrom: null, parts: ['Koffer'] },
  { id: 2, name: 'Zelt für vier Personen', availableFrom: null, parts: ['Heringe', 'Gestänge'] },
]

describe('Vertiefung, ein Teil ergänzen ohne Nebenwirkung', () => {
  it('gibt eine neue Liste mit dem ergänzten Teil zurück', () => {
    const items = createItems()
    const after = addPart(items, 2, 'Plane')
    expect(after).not.toBe(items)
    expect(after[1].parts).toEqual(['Heringe', 'Gestänge', 'Plane'])
  })

  it('lässt die alte Liste, ihre Dinge und deren Teile unverändert', () => {
    const items = createItems()
    addPart(items, 2, 'Plane')
    expect(items).toEqual(createItems())
  })

  it('ersetzt nur das geänderte Ding und seine Teile durch neue Objekte', () => {
    const items = createItems()
    const after = addPart(items, 2, 'Plane')
    expect(after[0]).toBe(items[0])
    expect(after[1]).not.toBe(items[1])
    expect(after[1].parts).not.toBe(items[1].parts)
  })
})
