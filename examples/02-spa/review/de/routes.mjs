// The router of the SPA built by hand
function parseRoute(hash) {
  const match = /^#\/items\/(\d+)$/.exec(hash)
  if (match) return { name: 'item', id: Number(match[1]) }
  if (hash === '' || hash === '#/') return { name: 'catalog' }
  return { name: 'notFound' }
}

for (const hash of ['', '#/items/6', '#/items/06', '#/items/6/', '#/about']) {
  console.log(JSON.stringify(hash), JSON.stringify(parseRoute(hash)))
}
