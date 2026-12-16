// [%Das Pfand der vier Dinge, die ein Mitglied am Samstag der Reihe nach abholen möchte|The deposits of the four things a member wants to pick up on Saturday, in this order%]
const deposits = [20, 30, 80, 20]

// [%for zählt die Stellen durch, wie viele Durchgänge es braucht, steht vorher fest|for counts through the positions, the number of passes is known beforehand%]
let total = 0
for (let index = 0; index < deposits.length; index++) {
  total += deposits[index]
}
console.log('[%Pfand für alle vier:|Deposit for all four:%]', total)

// [%while läuft, solange die Bedingung gilt, das Mitglied hat 100 Franken dabei|while runs as long as its condition holds, the member brought 100 francs%]
let cash = 100
let taken = 0
while (taken < deposits.length && deposits[taken] <= cash) {
  cash -= deposits[taken]
  taken++
}
console.log('[%Mitgenommen:|Taken:%]', taken, '[%Dinge, Rest:|things, left:%]', cash)
