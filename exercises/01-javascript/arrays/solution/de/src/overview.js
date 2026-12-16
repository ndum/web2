import { readFileSync } from 'node:fs'

import { allBack, depositByCategory } from './catalog.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

console.log('Pfand der ausgeliehenen Dinge pro Kategorie')
for (const [category, sum] of Object.entries(depositByCategory(items))) {
  console.log(`  ${category} CHF ${sum}`)
}

// Zwei Reservationen für Samstag, die eine mit Bohrmaschine und Raclette-Ofen, die andere mit Zelt und Leiter
console.log('Reservationen für Samstag')
for (const ids of [[1, 3], [2, 7]]) {
  const state = allBack(items, ids) ? 'alles da' : 'noch nicht alles da'
  console.log(`  ${ids.join(', ')} ${state}`)
}
