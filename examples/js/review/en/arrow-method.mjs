const desk = {
  inStock: 6,
  lend: () => {
    this.inStock -= 1
  },
}

try {
  desk.lend()
  console.log(desk.inStock)
} catch (error) {
  console.log(error.name)
}
