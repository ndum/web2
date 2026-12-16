const reservation = {
  from: new Date('2026-11-07'),
  to: new Date('2026-11-11'),
  get days() {
    return (this.to - this.from) / 86_400_000
  },
}
console.log(reservation.days)
reservation.to = new Date('2026-11-14')
console.log(reservation.days)

const item = {
  storedDeposit: 20,
  get deposit() {
    return this.storedDeposit
  },
  set deposit(value) {
    if (value < 10 || value > 80) throw new RangeError('[%Das Pfand liegt zwischen 10 und 80 Franken|The deposit is between 10 and 80 francs%]')
    this.storedDeposit = value
  },
}
item.deposit = 30
console.log(item.deposit)
try {
  item.deposit = 120
} catch (error) {
  console.log(error.message)
}
