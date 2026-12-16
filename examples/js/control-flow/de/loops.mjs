// Das Pfand der vier Dinge, die ein Mitglied am Samstag der Reihe nach abholen möchte
const deposits = [20, 30, 80, 20]

// for zählt die Stellen durch, wie viele Durchgänge es braucht, steht vorher fest
let total = 0
for (let index = 0; index < deposits.length; index++) {
  total += deposits[index]
}
console.log('Pfand für alle vier:', total)

// while läuft, solange die Bedingung gilt, das Mitglied hat 100 Franken dabei
let cash = 100
let taken = 0
while (taken < deposits.length && deposits[taken] <= cash) {
  cash -= deposits[taken]
  taken++
}
console.log('Mitgenommen:', taken, 'Dinge, Rest:', cash)
