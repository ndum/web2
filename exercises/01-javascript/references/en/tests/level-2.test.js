import { describe, expect, it } from 'vitest'

import { addPart } from '../src/catalog.js'

const createItems = () => [
  { id: 1, name: 'Drill', availableFrom: null, parts: ['Case'] },
  { id: 2, name: 'Tent for four', availableFrom: null, parts: ['Pegs', 'Poles'] },
]

describe('Going further, adding a part without side effects', () => {
  it('returns a new list with the added part', () => {
    const items = createItems()
    const after = addPart(items, 2, 'Tarp')
    expect(after).not.toBe(items)
    expect(after[1].parts).toEqual(['Pegs', 'Poles', 'Tarp'])
  })

  it('leaves the old list, its things and their parts unchanged', () => {
    const items = createItems()
    addPart(items, 2, 'Tarp')
    expect(items).toEqual(createItems())
  })

  it('replaces only the changed thing and its parts with new objects', () => {
    const items = createItems()
    const after = addPart(items, 2, 'Tarp')
    expect(after[0]).toBe(items[0])
    expect(after[1]).not.toBe(items[1])
    expect(after[1].parts).not.toBe(items[1].parts)
  })
})
