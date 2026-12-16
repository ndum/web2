import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { depositByCategory } from '../src/catalog.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('[%Vertiefung, Pfand pro Kategorie|Going further, deposits per category%]', () => {
  it('[%nennt das Pfand der ausgeliehenen Dinge in jeder Kategorie|states the deposits of the things on loan in every category%]', () => {
    expect(depositByCategory(items)).toEqual({
      [%Werkzeug|Tools%]: 50,
      [%Garten|Garden%]: 50,
      [%Küche|Kitchen%]: 60,
      Camping: 70,
      [%Kinder|Kids%]: 120,
      [%Feste|Parties%]: 170,
    })
  })

  it('[%kommt zusammen auf die 520 Franken in der Kasse|adds up to the 520 francs in the cash box%]', () => {
    const sums = Object.values(depositByCategory(items))
    expect(sums.reduce((total, sum) => total + sum, 0)).toBe(520)
  })

  it('[%lässt Dinge weg, die da sind|leaves out things that are in%]', () => {
    const shelf = [
      { name: '[%Zelt|Tent%]', category: 'Camping', deposit: 50, availableFrom: '2026-11-12' },
      { name: '[%Leiter|Ladder%]', category: '[%Werkzeug|Tools%]', deposit: 20, availableFrom: null },
      { name: '[%Kühlbox|Cool box%]', category: 'Camping', deposit: 20, availableFrom: '2026-11-07' },
    ]
    expect(depositByCategory(shelf)).toEqual({ Camping: 70 })
  })

  it('[%gibt für eine leere Liste ein leeres Objekt zurück|returns an empty object for an empty list%]', () => {
    expect(depositByCategory([])).toEqual({})
  })
})
