// Three answers as the course API might send them, fetch would resolve with each one
const answers = [
  new Response(JSON.stringify([{ id: 1 }, { id: 6 }]), { status: 200 }),
  new Response(JSON.stringify({ error: 'Sign in first.' }), { status: 401 }),
  new Response(JSON.stringify({ error: 'The course API answers with the status 503.' }), { status: 503 }),
]

for (const response of answers) {
  const body = await response.json()
  console.log(response.status, response.ok, response.ok ? `${body.length} things` : body.error)
}

// An aborted call ends before any request leaves the program
const controller = new AbortController()
controller.abort()
try {
  await fetch('http://localhost:3000/en/items', { signal: controller.signal })
} catch (problem) {
  console.log(problem.name)
}
