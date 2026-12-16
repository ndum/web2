// Three answers as the course API might send them, fetch would resolve with each one
const answers = [
  new Response(JSON.stringify([{ id: 1 }, { id: 6 }]), { status: 200 }),
  new Response(JSON.stringify({ error: '[%Melde dich zuerst an.|Sign in first.%]' }), { status: 401 }),
  new Response(JSON.stringify({ error: '[%Die Kurs-API antwortet mit dem Status 503.|The course API answers with the status 503.%]' }), { status: 503 }),
]

for (const response of answers) {
  const body = await response.json()
  console.log(response.status, response.ok, response.ok ? `${body.length} [%Dinge|things%]` : body.error)
}

// An aborted call ends before any request leaves the program
const controller = new AbortController()
controller.abort()
try {
  await fetch('http://localhost:3000/[%de|en%]/items', { signal: controller.signal })
} catch (problem) {
  console.log(problem.name)
}
