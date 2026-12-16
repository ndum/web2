import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { allBack, depositByCategory, overviewLines } from '../src/index.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('Übersicht für die Theke', () => {
  it('nennt, wie viele Dinge da sind', () => {
    expect(overviewLines(items)[0]).toBe('49 von 60 Dingen sind da.')
  })

  it('nennt das Pfand der ausgeliehenen Dinge in Franken', () => {
    // Intl puts a non-breaking space after CHF
    expect(overviewLines(items)[1].replace(/\s/g, ' ')).toBe('Für die 11 ausgeliehenen Dinge liegen CHF 520.00 Pfand in der Kasse.')
  })

  it('nennt das Pfand der ausgeliehenen Dinge pro Kategorie', () => {
    expect(depositByCategory(items)).toEqual({
      Werkzeug: 50,
      Garten: 50,
      Küche: 60,
      Camping: 70,
      Kinder: 120,
      Feste: 170,
    })
    // Intl puts a non-breaking space after CHF
    const lines = overviewLines(items).map((line) => line.replace(/\s/g, ' '))
    expect(lines).toContain('  Feste CHF 170.00')
  })

  it('sagt, ob alle Dinge einer Reservation da sind', () => {
    expect(allBack(items, [1, 3])).toBe(true)
    expect(allBack(items, [1, 2])).toBe(false)
    expect(allBack(items, [1, 999])).toBe(false)
  })
})
