const tent = { name: 'Tent', parts: ['Pegs'] }

const copy = { ...tent, name: 'Tent B' }
copy.parts.push('Tarp')

const deep = structuredClone(tent)
deep.parts.push('Poles')

console.log(tent.parts.length, deep.parts.length, copy.parts === tent.parts, tent.name)
