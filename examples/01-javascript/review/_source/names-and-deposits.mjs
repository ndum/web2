const items = [
  { name: '[%Bohrmaschine|Drill%]', deposit: 20, availableFrom: null },
  { name: '[%Zelt|Tent%]', deposit: 50, availableFrom: '2026-11-12' },
]

const names = items.map((item) => {
  item.name
})
const onLoan = items.filter((item) => item.availableFrom !== null)
const deposits = onLoan.reduce((sum, item) => sum + item.deposit)

console.log(names, deposits)
