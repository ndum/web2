const tent = { name: '[%Zelt|Tent%]', parts: ['[%Heringe|Pegs%]'] }

const copy = { ...tent, name: '[%Zelt B|Tent B%]' }
copy.parts.push('[%Plane|Tarp%]')

const deep = structuredClone(tent)
deep.parts.push('[%Gestänge|Poles%]')

console.log(tent.parts.length, deep.parts.length, copy.parts === tent.parts, tent.name)
