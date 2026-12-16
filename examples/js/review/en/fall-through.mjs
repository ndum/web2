for (const day of ['Wednesday', 'Friday']) {
  switch (day) {
    case 'Wednesday':
      console.log(day, '5 to 7 p.m.')
    case 'Saturday':
      console.log(day, '10 a.m. to 1 p.m.')
      break
    default:
      console.log(day, 'closed')
  }
}
