// [%Stellvertreter für fetch, der Server des Vereins antwortet mit zwei Dingen|Stand-in for fetch, the association's server answers with two things%]
async function fetchFromServer(url) {
  return new Response(JSON.stringify([{ id: 1 }, { id: 6 }]), { status: 200 })
}

async function countItems(url) {
  const response = await fetchFromServer(url)
  const items = response.json()
  return items.length
}

console.log(await countItems('https://lorraine-commons.example/items'))
