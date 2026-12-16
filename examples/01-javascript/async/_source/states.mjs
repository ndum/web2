// Stand-in for fetch. Without a connection fetch rejects with a TypeError, a server error arrives as an answer.
async function fetchFromServer(url, { online = true, status = 200 } = {}) {
  await new Promise((resolve) => setTimeout(resolve, 200))
  if (!online) throw new TypeError('Failed to fetch')
  return new Response(JSON.stringify([{ id: 1 }, { id: 2 }]), { status })
}

async function loadCatalog(server) {
  const state = { status: 'loading', items: [], error: null }
  console.log(state.status)
  try {
    const response = await fetchFromServer('https://lorraine-commons.example/items', server)
    // fetch fulfills its promise for every answer, an error of the server shows only in the status
    if (!response.ok) throw new Error(`Status ${response.status}`)
    state.items = await response.json()
    state.status = 'success'
  } catch {
    state.error = '[%Der Katalog konnte nicht geladen werden.|The catalog could not be loaded.%]'
    state.status = 'error'
  }
  console.log(state.status, state.items.length, state.error)
  return state
}

await loadCatalog({ online: true })
await loadCatalog({ online: true, status: 503 })
await loadCatalog({ online: false })
