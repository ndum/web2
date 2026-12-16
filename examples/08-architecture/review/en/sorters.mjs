// Three strategies for the same task, each one compares two things
const byName = (a, b) => a.name.localeCompare(b.name, 'en')

const sorters = {
  name: byName,
  deposit: (a, b) => a.deposit - b.deposit || byName(a, b),
  availability: (a, b) => (a.availableFrom ?? '').localeCompare(b.availableFrom ?? '') || byName(a, b),
}

const things = [
  { name: 'Tent for four', deposit: 50, availableFrom: '2026-11-12' },
  { name: 'Projector', deposit: 80, availableFrom: null },
  { name: 'Bike trailer', deposit: 60, availableFrom: '2026-11-12' },
  { name: 'Jigsaw', deposit: 20, availableFrom: null },
  { name: 'Drill', deposit: 20, availableFrom: null },
  { name: 'Beer bench set', deposit: 40, availableFrom: '2026-11-03' },
]

for (const key of ['deposit', 'availability']) {
  const names = things.toSorted(sorters[key]).map((thing) => thing.name)
  console.log(`${key}: ${names.join(', ')}`)
}
