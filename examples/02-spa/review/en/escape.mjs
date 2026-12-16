// Turns the characters that mean something in HTML into entities
function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

const name = '<b>Tent</b> & pegs'
console.log(escapeHtml(name))
console.log(`<li title="${escapeHtml('Deposit "50"')}">`)
