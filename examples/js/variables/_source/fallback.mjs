// [%Der Velo-Anhänger ist das einzige Ding für Kinder an der Theke und ausgeliehen|The bike trailer is the only thing for kids at the counter, and it is on loan%]
const kidsIn = 0
console.log(kidsIn || '[%unbekannt|unknown%]')
console.log(kidsIn ?? '[%unbekannt|unknown%]')

// [%Das Feld für die Bemerkung ist leer geblieben|The field for the note stayed empty%]
const note = ''
console.log(note || '[%keine Bemerkung|no note%]')
console.log(note ?? '[%keine Bemerkung|no note%]')
