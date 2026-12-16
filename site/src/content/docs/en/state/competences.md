---
title: Competence grid for part 7
description: What you can do after part 7 and how to check it yourself, plus the state of the app after part 7.
sidebar:
  label: Competence grid
  order: 6
---

Use this grid to judge whether you're ready for the exam and the project. Go through the rows one by one and solve each check task without looking anything up. If a task comes easily, you've reached the goal, and if it doesn't, the link in the last column takes you to the right section.

| I can … | Check task | Look it up |
|---|---|---|
| tell the kinds of state apart | Assign the search text, an open dialog, the login and the catalog to one kind of state each. | [State in the right place](../where-state-belongs/#kinds-of-state) |
| lift state into the parent | Show the same favorites in two siblings without either one keeping a copy. | [State in the right place](../where-state-belongs/#lifting-state-into-the-parent) |
| put shared state into a module | Export a list from a module so that other files can only read it. | [State in the right place](../where-state-belongs/#a-module-for-shared-state) |
| explain when an app needs no store | Explain why an open dialog needs no store. | [State in the right place](../where-state-belongs/#getting-by-without-a-store) |
| write a setup store with Pinia | Write a store for the favorites with state, a getter and an action. | [Pinia](../pinia/#setup-stores) |
| take a store apart without losing the connection | Explain why `const { count } = store` never changes, and fix it. | [Pinia](../pinia/#taking-stores-apart-with-storetorefs) |
| use a store in a guard | Have a guard check the login in the store. | [Pinia](../pinia/#a-store-in-a-navigation-guard) |
| test stores | Test a store with a fresh Pinia in every test. | [Pinia](../pinia/#testing-stores) |
| load data in an action and show every state | Load the catalog in an action and show loading, error and the list. | [Data from an API](../data-from-an-api/#loading-in-an-action) |
| send data as JSON and evaluate the answers | Send a request with `POST` and show the messages for 422 and 409. | [Data from an API](../data-from-an-api/#sending-reservation-requests) |
| abort a fetch call | Cancel the loading when someone leaves the page early. | [Data from an API](../data-from-an-api/#aborting-the-previous-call) |
| set the address of an API and explain CORS | Explain why the app needs no CORS with the Vite proxy. | [Data from an API](../data-from-an-api/#the-address-of-the-api-and-cors) |
| keep values in the browser's storage | Keep the favorites in `localStorage` and a draft in `sessionStorage`. | [Persistence](../persistence/#favorites-in-localstorage) |
| keep several tabs in step | Have a store listen to the `storage` event. | [Persistence](../persistence/#several-tabs) |
| explain what never belongs in the browser's storage | Explain why a login belongs in a cookie with `HttpOnly`. | [Persistence](../persistence/#nothing-secret-in-storage) |
| ask about a login after a reload | Explain why the guard waits for the course API after a reload. | [Persistence](../persistence/#the-login-after-a-reload) |
| load data with a server state library (deep dive) | Load the catalog with `useQuery` and explain what the key is for. | [Server state libraries](../server-state/#queries-with-usequery) |

With part 7, the material of the [exam](../../exam/) is complete. Your project and the optional part 8 mostly build on components, the router, stores and data from an API. The last row belongs to the [deep dive](../server-state/) and is optional.

## Review exercises

These exercises review part 7. Solve them without an editor and without looking anything up before you open the solution.

::::exercise[Justify]
The running case app holds the search text, the sort order, the state of the dialog, the favorites, the signed-in member, the requests this member has made, the catalog and the draft of a request. Assign each of these pieces to a place and justify your choice in one sentence.

:::solution[Solution]
| State | Place | Reason |
|---|---|---|
| search text and sort order | the query of the address | A link should pass them on, and a reload should keep them. |
| whether the dialog is open | a `ref` in the dialog | Only this component needs the value. |
| favorites | a store, plus `localStorage` | The header, the catalog and the favorites page need them, and they should survive a reload and other tabs. |
| signed-in member | a store | The header, the guard and the form need it, but the server decides with its cookie whether the login holds. |
| the member's requests | the server, with a copy in a store in the browser | The team has to see them, and the header, a thing's page and the overview show them. |
| catalog | the server, with a copy in a store in the browser | Returns at the counter change it for everyone. |
| draft of a request | the form, plus `sessionStorage` | Only the form needs it, but it should survive a reload in its tab. |

The order of the figure helps here. The address comes first, then the server, and only after that does it matter how many components need a value.
:::
::::

::::exercise[Find the error]
A click on "Save the projector" marks the button, but the number above it stays at 0. Find the mistake and fix it.

```vue
<script setup>
import { useFavoritesStore } from '@/stores/favorites.js'

const { count, toggle, isFavorite } = useFavoritesStore()
</script>

<template>
  <p>{{ count }} favorites</p>
  <button type="button" :aria-pressed="isFavorite(6)" @click="toggle(6)">Save the projector</button>
</template>
```

:::solution[Solution]
Destructuring copies the number of that moment into `count`, because the store is a reactive object. `toggle` and `isFavorite` are actions bound to the store, so they keep working after destructuring. `isFavorite(6)` reads the state anew on every render, which is why the button follows. With `storeToRefs`, the number stays connected too.

```js
import { storeToRefs } from 'pinia'

const favorites = useFavoritesStore()
const { count } = storeToRefs(favorites)
const { toggle, isFavorite } = favorites
```
:::
::::

::::exercise[Complete]
The test should check the store of the favorites without a component. Fill in the three gaps.

```js
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, expect, it } from 'vitest'

import { useFavoritesStore } from '@/stores/favorites.js'

beforeEach(() => {
  ______________________________
})

it('switches a favorite on and off', () => {
  const favorites = useFavoritesStore()
  favorites.toggle(6)
  expect(______________).toBe(1)
  favorites.toggle(6)
  expect(favorites.isFavorite(6)).toBe(_____)
})
```

:::solution[Solution]
```js
beforeEach(() => {
  setActivePinia(createPinia())
})
```

The first expectation checks `favorites.count`, the second one `false`. `setActivePinia(createPinia())` sets up a fresh Pinia before every test, and `useFavoritesStore()` then returns an empty store. Without that line there would be no active Pinia, and calling the store would stop with an error. A single Pinia for all tests would carry the state from one test into the next.
:::
::::

::::exercise[Predict]
The program builds three answers by hand, the way the course API might send them, and then cancels a call to `fetch`. What does it print?

::code{file="examples/07-state/review/{lang}/answers.mjs" run="false"}

:::solution[Solution]
```text
200 true 2 things
401 false Sign in first.
503 false The course API answers with the status 503.
AbortError
```

`fetch` fulfills its promise for every answer of the server, 401 and 503 included. Only `response.ok` tells whether it worked, and it's `true` only for a status from 200 to 299. A rejection only happens without an answer, and a canceled call rejects with an error named `AbortError` before any request goes out.
:::
::::

::::exercise[Find the error]
Every reservation request fails, yet the page reports success, and "My requests" shows an entry without a number and without days. Find the two mistakes in the action `send`.

```js
async function send(request) {
  const response = await fetch(`${API}/reservations`, {
    method: 'POST',
    body: JSON.stringify(request),
  })
  const body = await response.json()
  list.value.push(body)
  return { reservation: body, fields: {} }
}
```

:::solution[Solution]
The header `Content-Type: application/json` is missing. Without it, the browser sends the string as `text/plain`, and the course API answers with 415 and the message that it only accepts JSON. On top of that, `send` doesn't check the status and puts the error message into the list as a request.

```js
async function send(request) {
  const response = await fetch(`${API}/reservations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  const body = await response.json()
  if (!response.ok) return { error: body.error, fields: body.fields ?? {} }
  list.value.push(body)
  return { reservation: body, fields: {} }
}
```
:::
::::

::::exercise[Justify]
The projects of part 7 talk to the course API through the Vite proxy at `/api/en` and not directly at `http://localhost:3000/en`. Justify this decision.

:::solution[Solution]
For the browser, every call goes to the origin of the app, and only Vite forwards it to port 3000. So no CORS is needed, and the browser sends no preflight with `OPTIONS` before a `POST` with JSON. The cookie of the login goes along without `credentials: 'include'`, and the server doesn't have to allow the origin. The code only contains the address `/api/en`, which `VITE_API_URL` can replace for another environment.
:::
::::

::::exercise[Predict]
Martina Hostettler is signed in at the counter, has marked a favorite and has started a reservation request. Which of these does she find after reloading the tab, in a new tab, and the next morning after restarting a browser that doesn't restore tabs?

:::solution[Solution]
| State | Reload | New tab | Browser restart |
|---|---|---|---|
| favorite in `localStorage` | yes | yes | yes |
| draft in `sessionStorage` | yes | no | no |
| login in the session cookie | yes | yes | no |

`localStorage` applies to all tabs of the origin and survives closing the browser. `sessionStorage` belongs to one tab. The session cookie holds for the whole browser until it closes. After a reload and in a new tab the store of the login starts empty, but the app asks with `GET /session` and knows the member again afterwards.
:::
::::

::::exercise[Complete]
After a reload of `/team`, a signed-in team member should stay in the team area. Fill in the gap in the store of the login and the line in the guard.

```js
// src/stores/auth.js, inside the setup store
let restoring = null

function restore() {
  restoring ??= callApi('__________').then(({ ok, data }) => {
    if (ok) member.value = data
  })
  return restoring
}
```

```js
// src/router/index.js
router.beforeEach(async (to) => {
  if (!to.meta.requiresTeam) return
  const auth = useAuthStore()
  ______________________________
  if (!auth.isTeam) return { name: 'login', query: { redirect: to.fullPath } }
})
```

:::solution[Solution]
The store needs `'/session'`, and the guard `await auth.restore()`. After a reload the store is empty, but the session cookie is still there, and `GET /session` asks the course API who is signed in. Without `await`, the guard checks `isTeam` before the answer has arrived and sends the team member to the login. `??=` makes sure that the app and the guard get the same promise and the app asks only once.
:::
::::

## The app after part 7

The result of Martina Hostettler's assignments in this part is in the course repo, in the folder `case/07-state/en`. Pinia keeps the catalog, the login, the favorites and the requests in stores, and the data comes from the course API. Members sign in at the API, stay signed in for one browser session and find their requests in the header and on the page "My requests". The team records returns at the API, the favorites match in every tab, and a request someone has started stays in its tab. The tests in the folder `tests` check the wishes of this part.

```bash
npm install
npm test
```

To run the app, start the course API in a terminal in the course repo.

```bash
cd api
npm start
```

Then start Vite in the folder of the app, in a second terminal.

```bash
npm run dev
```

If you didn't get through all of part 7, start part 8 from this state.
