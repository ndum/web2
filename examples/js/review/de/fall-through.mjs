for (const day of ['Mittwoch', 'Freitag']) {
  switch (day) {
    case 'Mittwoch':
      console.log(day, '17 bis 19 Uhr')
    case 'Samstag':
      console.log(day, '10 bis 13 Uhr')
      break
    default:
      console.log(day, 'geschlossen')
  }
}
