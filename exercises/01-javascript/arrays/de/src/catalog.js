// Whether all things with the given ids are in, an id that is not in the catalog counts as not in
export function allBack(items, ids) {
  return false
}

// The deposits of the things on loan per category, as an object with the names of the categories as keys
export function depositByCategory(items) {
  return {}
}

// Builds a test for filter from the criteria category, query and onlyAvailable, each of them optional
export function createFilter(criteria) {
  return () => true
}
