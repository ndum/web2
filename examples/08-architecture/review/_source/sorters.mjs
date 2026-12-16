// Three strategies for the same task, each one compares two things
const byName = (a, b) => a.name.localeCompare(b.name, '[%de-CH|en%]')

const sorters = {
  name: byName,
  deposit: (a, b) => a.deposit - b.deposit || byName(a, b),
  availability: (a, b) => (a.availableFrom ?? '').localeCompare(b.availableFrom ?? '') || byName(a, b),
}

const things = [
  { name: '[%Zelt für vier Personen|Tent for four%]', deposit: 50, availableFrom: '2026-11-12' },
  { name: '[%Beamer|Projector%]', deposit: 80, availableFrom: null },
  { name: '[%Velo-Anhänger|Bike trailer%]', deposit: 60, availableFrom: '2026-11-12' },
  { name: '[%Stichsäge|Jigsaw%]', deposit: 20, availableFrom: null },
  { name: '[%Bohrmaschine|Drill%]', deposit: 20, availableFrom: null },
  { name: '[%Festbankgarnitur|Beer bench set%]', deposit: 40, availableFrom: '2026-11-03' },
]

for (const key of ['deposit', 'availability']) {
  const names = things.toSorted(sorters[key]).map((thing) => thing.name)
  console.log(`${key}: ${names.join(', ')}`)
}
