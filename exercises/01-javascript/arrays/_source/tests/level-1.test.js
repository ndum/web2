import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { allBack } from '../src/catalog.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

describe('[%Einstieg, alle Dinge einer Reservation|Getting started, all things of a reservation%]', () => {
  it('[%meldet, wenn alle Dinge da sind|reports when all things are in%]', () => {
    expect(allBack(items, [1, 3])).toBe(true)
    expect(allBack(items, [6])).toBe(true)
  })

  it('[%meldet, wenn ein Ding ausgeliehen ist|reports when a thing is on loan%]', () => {
    expect(allBack(items, [1, 2, 3])).toBe(false)
  })

  it('[%zählt eine Nummer, die es im Katalog nicht gibt, als nicht da, ohne abzubrechen|counts an id that is not in the catalog as not in, without failing%]', () => {
    expect(allBack(items, [1, 999])).toBe(false)
  })

  it('[%prüft auch eine kleine Liste richtig|checks a small list correctly too%]', () => {
    const shelf = [
      { id: 7, name: '[%Leiter|Ladder%]', availableFrom: null },
      { id: 8, name: '[%Schlafsack|Sleeping bag%]', availableFrom: null },
      { id: 9, name: '[%Velo-Anhänger|Bike trailer%]', availableFrom: '2026-11-12' },
    ]
    expect(allBack(shelf, [7, 8])).toBe(true)
    expect(allBack(shelf, [8, 9])).toBe(false)
  })

  it('[%verändert den Katalog nicht|does not change the catalog%]', () => {
    const before = structuredClone(items)
    allBack(items, [1, 2, 999])
    expect(items).toEqual(before)
  })
})
