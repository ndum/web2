// Die Tage aus zwei Formularfeldern sollen zusammengezählt werden
const fields = ['4', '2']
let total = 0
for (const field in fields) {
  total += field
}
console.log(total)
