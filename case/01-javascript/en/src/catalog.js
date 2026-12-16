// Helpers for the catalog of Lorraine Commons. A thing looks like
// { id: 1, name: 'Drill', category: 'Tools', deposit: 20, availableFrom: null },
// availableFrom is null while the thing is in and the return date while it is on loan.

export function countAvailable(items) {
  return items.filter((item) => item.availableFrom === null).length
}

export function findById(items, id) {
  return items.find((item) => item.id === id)
}

// Whether all things with the given ids are in, an id that is not in the catalog counts as not in
export function allBack(items, ids) {
  return ids.every((id) => items.find((item) => item.id === id)?.availableFrom === null)
}

// The deposits of the things on loan per category, as an object with the names of the categories as keys
export function depositByCategory(items) {
  return items
    .filter((item) => item.availableFrom !== null)
    .reduce((sums, item) => {
      sums[item.category] = (sums[item.category] ?? 0) + item.deposit
      return sums
    }, {})
}

// The deposits that members paid for the things on loan
export function depositsOnLoan(items) {
  return items.filter((item) => item.availableFrom !== null).reduce((sum, item) => sum + item.deposit, 0)
}

// Builds a test for filter from the criteria category, query and onlyAvailable, each of them optional
export function createFilter({ category, query, onlyAvailable = false } = {}) {
  const wanted = query?.trim().toLowerCase()
  return (item) =>
    (!category || item.category === category) &&
    (!wanted || item.name.toLowerCase().includes(wanted)) &&
    (!onlyAvailable || item.availableFrom === null)
}

// Adds a thing as often as the association owns it, every copy is an object of its own with the next free id
export function addCopies(items, thing, count) {
  for (let copy = 0; copy < count; copy += 1) {
    items.push({ ...structuredClone(thing), id: items.length + 1 })
  }
}

// Returns a new list in which the thing is lent until the given date, the old list stays unchanged
export function lend(items, id, until) {
  return items.map((item) => (item.id === id ? { ...item, availableFrom: until } : item))
}

// Returns a new list in which the thing has the additional part, the old list and its parts stay unchanged
export function addPart(items, id, part) {
  return items.map((item) => (item.id === id ? { ...item, parts: [...item.parts, part] } : item))
}
