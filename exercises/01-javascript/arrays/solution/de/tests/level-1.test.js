import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { allBack } from '../src/catalog.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('Einstieg, alle Dinge einer Reservation', () => {
  it('meldet, wenn alle Dinge da sind', () => {
    expect(allBack(items, [1, 3])).toBe(true)
    expect(allBack(items, [6])).toBe(true)
  })

  it('meldet, wenn ein Ding ausgeliehen ist', () => {
    expect(allBack(items, [1, 2, 3])).toBe(false)
  })

  it('zählt eine Nummer, die es im Katalog nicht gibt, als nicht da, ohne abzubrechen', () => {
    expect(allBack(items, [1, 999])).toBe(false)
  })

  it('prüft auch eine kleine Liste richtig', () => {
    const shelf = [
      { id: 7, name: 'Leiter', availableFrom: null },
      { id: 8, name: 'Schlafsack', availableFrom: null },
      { id: 9, name: 'Velo-Anhänger', availableFrom: '2026-11-12' },
    ]
    expect(allBack(shelf, [7, 8])).toBe(true)
    expect(allBack(shelf, [8, 9])).toBe(false)
  })

  it('verändert den Katalog nicht', () => {
    const before = structuredClone(items)
    allBack(items, [1, 2, 999])
    expect(items).toEqual(before)
  })
})
