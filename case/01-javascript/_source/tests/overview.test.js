import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { allBack, depositByCategory, overviewLines } from '../src/index.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('[%Übersicht für die Theke|Overview for the counter%]', () => {
  it('[%nennt, wie viele Dinge da sind|says how many things are in%]', () => {
    expect(overviewLines(items)[0]).toBe('[%49 von 60 Dingen sind da.|49 of 60 things are in.%]')
  })

  it('[%nennt das Pfand der ausgeliehenen Dinge in Franken|states the deposits of the things on loan in francs%]', () => {
    // Intl puts a non-breaking space after CHF
    expect(overviewLines(items)[1].replace(/\s/g, ' ')).toBe('[%Für die 11 ausgeliehenen Dinge liegen CHF 520.00 Pfand in der Kasse.|For the 11 things on loan, the cash box holds CHF 520.00 in deposits.%]')
  })

  it('[%nennt das Pfand der ausgeliehenen Dinge pro Kategorie|states the deposits of the things on loan per category%]', () => {
    expect(depositByCategory(items)).toEqual({
      [%Werkzeug|Tools%]: 50,
      [%Garten|Garden%]: 50,
      [%Küche|Kitchen%]: 60,
      Camping: 70,
      [%Kinder|Kids%]: 120,
      [%Feste|Parties%]: 170,
    })
    // Intl puts a non-breaking space after CHF
    const lines = overviewLines(items).map((line) => line.replace(/\s/g, ' '))
    expect(lines).toContain('  [%Feste|Parties%] CHF 170.00')
  })

  it('[%sagt, ob alle Dinge einer Reservation da sind|says whether all things of a reservation are in%]', () => {
    expect(allBack(items, [1, 3])).toBe(true)
    expect(allBack(items, [1, 2])).toBe(false)
    expect(allBack(items, [1, 999])).toBe(false)
  })
})
