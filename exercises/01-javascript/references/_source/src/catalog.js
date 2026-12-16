// Adds a thing as often as the association owns it, every copy gets the next free id
export function addCopies(items, thing, count) {
  for (let copy = 0; copy < count; copy += 1) {
    thing.id = items.length + 1
    items.push(thing)
  }
}

// Adds a part to the thing with the given id, for example a tarp to a tent
export function addPart(items, id, part) {
  const item = items.find((item) => item.id === id)
  item.parts.push(part)
  return items
}
