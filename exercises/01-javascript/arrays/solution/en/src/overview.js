import { readFileSync } from 'node:fs'

import { allBack, depositByCategory } from './catalog.js'

const items = JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url), 'utf8'))

console.log('Deposits of the things on loan per category')
for (const [category, sum] of Object.entries(depositByCategory(items))) {
  console.log(`  ${category} CHF ${sum}`)
}

// Two reservations for Saturday, one with the drill and the raclette oven, the other with the tent and the ladder
console.log('Reservations for Saturday')
for (const ids of [[1, 3], [2, 7]]) {
  const state = allBack(items, ids) ? 'everything is in' : 'not everything is in yet'
  console.log(`  ${ids.join(', ')} ${state}`)
}
