import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { depositByCategory } from '../src/catalog.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('Vertiefung, Pfand pro Kategorie', () => {
  it('nennt das Pfand der ausgeliehenen Dinge in jeder Kategorie', () => {
    expect(depositByCategory(items)).toEqual({
      Werkzeug: 50,
      Garten: 50,
      Küche: 60,
      Camping: 70,
      Kinder: 120,
      Feste: 170,
    })
  })

  it('kommt zusammen auf die 520 Franken in der Kasse', () => {
    const sums = Object.values(depositByCategory(items))
    expect(sums.reduce((total, sum) => total + sum, 0)).toBe(520)
  })

  it('lässt Dinge weg, die da sind', () => {
    const shelf = [
      { name: 'Zelt', category: 'Camping', deposit: 50, availableFrom: '2026-11-12' },
      { name: 'Leiter', category: 'Werkzeug', deposit: 20, availableFrom: null },
      { name: 'Kühlbox', category: 'Camping', deposit: 20, availableFrom: '2026-11-07' },
    ]
    expect(depositByCategory(shelf)).toEqual({ Camping: 70 })
  })

  it('gibt für eine leere Liste ein leeres Objekt zurück', () => {
    expect(depositByCategory([])).toEqual({})
  })
})
