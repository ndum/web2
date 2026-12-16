console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))

async function load() {
  console.log(4)
  await Promise.resolve()
  console.log(5)
}

load()
console.log(6)
