// Reads a stored entry like the composable useLocalStorage, but gets the stored text instead of the key
function read(stored, initialValue) {
  try {
    const value = stored === null ? initialValue : JSON.parse(stored)
    return typeof value === typeof initialValue ? value : initialValue
  } catch {
    return initialValue
  }
}

console.log(JSON.stringify(read(null, '')))
console.log(JSON.stringify(read('"[%zelt|tent%]"', '')))
console.log(JSON.stringify(read('[%zelt|tent%]', '')))
console.log(JSON.stringify(read('123', '')))
console.log(JSON.stringify(read('[1,6]', [])))
console.log(JSON.stringify(read('{"id":6}', [])))
