// Whether all things with the given ids are in, an id that is not in the catalog counts as not in.
// find gives undefined for an unknown id, ?. then gives undefined instead of failing, and that is not null.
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

// Builds a test for filter from the criteria category, query and onlyAvailable, each of them optional
export function createFilter({ category, query, onlyAvailable = false } = {}) {
  const wanted = query?.trim().toLowerCase()
  return (item) =>
    (!category || item.category === category) &&
    (!wanted || item.name.toLowerCase().includes(wanted)) &&
    (!onlyAvailable || item.availableFrom === null)
}
