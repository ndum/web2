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
shelf.add('[%Zelt|Tent%]')
const list = shelf.list()
list.push('[%Leiter|Ladder%]')
console.log(shelf.add('[%Beamer|Projector%]'), shelf.list().join(', '))

const other = makeShelf()
console.log(other.add('[%Schlafsack|Sleeping bag%]'))
