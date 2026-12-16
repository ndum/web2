// Turns the characters that mean something in HTML into entities
function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

const name = '<b>Zelt</b> & Heringe'
console.log(escapeHtml(name))
console.log(`<li title="${escapeHtml('Pfand "50"')}">`)
