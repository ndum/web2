function makeShelf() {
  const names = []
  return {
    add: (name) => {
      names.push(name)
      return names.length
    },
    list: () => names,
  }
}

const shelf = makeShelf()
shelf.add('Tent')
const list = shelf.list()
list.push('Ladder')
console.log(shelf.add('Projector'), shelf.list().join(', '))

const other = makeShelf()
console.log(other.add('Sleeping bag'))
