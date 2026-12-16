import { describe, expect, it } from 'vitest'

import { addPart } from '../src/catalog.js'

const createItems = () => [
  { id: 1, name: '[%Bohrmaschine|Drill%]', availableFrom: null, parts: ['[%Koffer|Case%]'] },
  { id: 2, name: '[%Zelt für vier Personen|Tent for four%]', availableFrom: null, parts: ['[%Heringe|Pegs%]', '[%Gestänge|Poles%]'] },
]

describe('[%Vertiefung, ein Teil ergänzen ohne Nebenwirkung|Going further, adding a part without side effects%]', () => {
  it('[%gibt eine neue Liste mit dem ergänzten Teil zurück|returns a new list with the added part%]', () => {
    const items = createItems()
    const after = addPart(items, 2, '[%Plane|Tarp%]')
    expect(after).not.toBe(items)
    expect(after[1].parts).toEqual(['[%Heringe|Pegs%]', '[%Gestänge|Poles%]', '[%Plane|Tarp%]'])
  })

  it('[%lässt die alte Liste, ihre Dinge und deren Teile unverändert|leaves the old list, its things and their parts unchanged%]', () => {
    const items = createItems()
    addPart(items, 2, '[%Plane|Tarp%]')
    expect(items).toEqual(createItems())
  })

  it('[%ersetzt nur das geänderte Ding und seine Teile durch neue Objekte|replaces only the changed thing and its parts with new objects%]', () => {
    const items = createItems()
    const after = addPart(items, 2, '[%Plane|Tarp%]')
    expect(after[0]).toBe(items[0])
    expect(after[1]).not.toBe(items[1])
    expect(after[1].parts).not.toBe(items[1].parts)
  })
})
