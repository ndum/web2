// Adds a thing as often as the association owns it, every copy gets the next free id.
// structuredClone gives every copy its own parts, a spread would share them.
export function addCopies(items, thing, count) {
  for (let copy = 0; copy < count; copy += 1) {
    items.push({ ...structuredClone(thing), id: items.length + 1 })
  }
}

// Returns a new list in which the thing has the additional part. A spread copies only the top level,
// so the thing also gets a new array of parts, and the old thing keeps its own.
export function addPart(items, id, part) {
  return items.map((item) => (item.id === id ? { ...item, parts: [...item.parts, part] } : item))
}
