const request = { itemId: 6, from: new Date('2026-11-07'), note: undefined, days: Number('[%vier|four%]') }

const text = JSON.stringify(request)
const back = JSON.parse(text)
console.log(text)
console.log(Object.keys(back).length, typeof back.from)
