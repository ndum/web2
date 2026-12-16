import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { allBack, depositByCategory, overviewLines } from '../src/index.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('Overview for the counter', () => {
  it('says how many things are in', () => {
    expect(overviewLines(items)[0]).toBe('49 of 60 things are in.')
  })

  it('states the deposits of the things on loan in francs', () => {
    // Intl puts a non-breaking space after CHF
    expect(overviewLines(items)[1].replace(/\s/g, ' ')).toBe('For the 11 things on loan, the cash box holds CHF 520.00 in deposits.')
  })

  it('states the deposits of the things on loan per category', () => {
    expect(depositByCategory(items)).toEqual({
      Tools: 50,
      Garden: 50,
      Kitchen: 60,
      Camping: 70,
      Kids: 120,
      Parties: 170,
    })
    // Intl puts a non-breaking space after CHF
    const lines = overviewLines(items).map((line) => line.replace(/\s/g, ' '))
    expect(lines).toContain('  Parties CHF 170.00')
  })

  it('says whether all things of a reservation are in', () => {
    expect(allBack(items, [1, 3])).toBe(true)
    expect(allBack(items, [1, 2])).toBe(false)
    expect(allBack(items, [1, 999])).toBe(false)
  })
})
