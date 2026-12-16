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
shelf.add('Zelt')
const list = shelf.list()
list.push('Leiter')
console.log(shelf.add('Beamer'), shelf.list().join(', '))

const other = makeShelf()
console.log(other.add('Schlafsack'))
