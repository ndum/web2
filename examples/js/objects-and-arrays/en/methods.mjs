// The counter helper collects the ids of the things that are on loan
const lent = [2, 4]
lent.push(9)
console.log(lent, lent.length, lent.includes(6), lent.indexOf(9))

// When the beer bench set comes back, its id drops out
lent.splice(lent.indexOf(4), 1)
console.log(lent, lent.indexOf(4))
