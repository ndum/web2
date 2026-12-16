const tent = { name: 'Zelt', parts: ['Heringe'] }

const copy = { ...tent, name: 'Zelt B' }
copy.parts.push('Plane')

const deep = structuredClone(tent)
deep.parts.push('Gestänge')

console.log(tent.parts.length, deep.parts.length, copy.parts === tent.parts, tent.name)
