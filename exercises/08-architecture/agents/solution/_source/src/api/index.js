import { inject } from 'vue'

// main.js provides the API under this key. A Symbol cannot clash with another key of the app.
export const apiKey = Symbol('api')

// The adapter for the loans in public/loans.json. It answers every call with ok, status and data,
// like the adapters of the case app, and it is the only module that calls fetch.
export function createApi() {
  async function loadLoan(id) {
    let response
    try {
      response = await fetch(`${import.meta.env.BASE_URL}loans.json`)
    } catch {
      return { ok: false, status: 0, data: { error: '[%Der Server ist nicht erreichbar.|The server cannot be reached.%]' } }
    }
    if (!response.ok) {
      return { ok: false, status: response.status, data: { error: `[%Der Server antwortet mit dem Status|The server answers with status%] ${response.status}.` } }
    }
    const loan = (await response.json()).find((entry) => entry.id === id)
    if (loan === undefined) return { ok: false, status: 404, data: { error: '[%Diese Ausleihe gibt es nicht.|This loan does not exist.%]' } }
    return { ok: true, status: 200, data: loan }
  }

  return { loadLoan }
}

// Components and stores ask for the API instead of importing one, so main.js and the tests decide
// which one they get.
export function useApi() {
  const api = inject(apiKey, null)
  if (api === null) throw new Error('No API provided. main.js provides one with app.provide(apiKey, createApi()).')
  return api
}
