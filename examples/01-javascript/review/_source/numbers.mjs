// [%Vergibt die Nummern der Reservationen, R-1, R-2 und so weiter|Hands out the numbers of the reservations, R-1, R-2 and so on%]
let count = 0

export function nextNumber() {
  count += 1
  return `R-${count}`
}
