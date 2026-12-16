// Vergibt die Nummern der Reservationen, R-1, R-2 und so weiter
let count = 0

export function nextNumber() {
  count += 1
  return `R-${count}`
}
