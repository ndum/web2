import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { depositByCategory } from '../src/catalog.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('Going further, deposits per category', () => {
  it('states the deposits of the things on loan in every category', () => {
    expect(depositByCategory(items)).toEqual({
      Tools: 50,
      Garden: 50,
      Kitchen: 60,
      Camping: 70,
      Kids: 120,
      Parties: 170,
    })
  })

  it('adds up to the 520 francs in the cash box', () => {
    const sums = Object.values(depositByCategory(items))
    expect(sums.reduce((total, sum) => total + sum, 0)).toBe(520)
  })

  it('leaves out things that are in', () => {
    const shelf = [
      { name: 'Tent', category: 'Camping', deposit: 50, availableFrom: '2026-11-12' },
      { name: 'Ladder', category: 'Tools', deposit: 20, availableFrom: null },
      { name: 'Cool box', category: 'Camping', deposit: 20, availableFrom: '2026-11-07' },
    ]
    expect(depositByCategory(shelf)).toEqual({ Camping: 70 })
  })

  it('returns an empty object for an empty list', () => {
    expect(depositByCategory([])).toEqual({})
  })
})
