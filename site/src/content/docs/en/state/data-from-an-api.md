---
title: Data from an API
description: The course API, loading data in actions, loading, error and empty states, sending requests as JSON, signing in at the API, aborting the previous call, the address of the API and CORS.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler wants the requests to reach the association.

> As a volunteer at the counter, I want to see the members' requests on the association's server, so that we can get the things ready in time.

The volunteer adds that the catalog should come from the server too, so that a return recorded at the counter reaches everyone. The acceptance criteria:

1. The catalog comes from the course API. The app shows that it's loading and reports errors in plain words.
2. A request goes to the course API, and the app shows the answer, a refusal included.
3. The overview "My requests" loads from the course API and stops loading when someone leaves the page early.
:::

:::goals
After this chapter you can

- read the routes of the course API and start the API,
- load data in an action and show loading, error and empty states,
- send data as JSON and evaluate the answers of the API,
- abort a fetch call with `AbortController`,
- set the address of the API and explain when CORS is needed.
:::

## The course API

The small server of the earlier parts could deliver nothing but the catalog. From this part on, the course API in the folder `api` of the course repo plays the association's server. It's a Node program without dependencies, and it runs in a terminal of its own.

```bash
cd api
npm start
```

It then answers at `http://localhost:3000`. Every path starts with `/de` or `/en`, which picks the language of the data and the messages. All answers are JSON, and an error arrives as `{ "error": "…" }`.

| Method and path | Who | Answer |
|---|---|---|
| `GET /items` | everyone | all things |
| `GET /items/:id` | everyone | one thing, 404 for an unknown number |
| `POST /session` | everyone | signs in with `{ "number": "M-117" }`, 401 for an unknown number |
| `GET /session` | everyone | the signed-in member, 401 without a login |
| `DELETE /session` | everyone | signs out |
| `GET /reservations` | members | the member's requests |
| `POST /reservations` | members | creates a request, 201, 422 with a message per field, 409 for days already requested |
| `DELETE /reservations/:id` | members | withdraws one of the member's requests |
| `POST /items/:id/return` | team | records a return, 403 without a team account |

Like the small server, the API waits two seconds with `?delay=2000` and answers with the given status for `?status=503`. It keeps returns and requests in `api/storage/state.json`, and `npm run reset` clears them.

## Loading in an action

An action of the store loads the data from the server. Besides the data, the store keeps the status of the loading, and the page shows something different for each state. A member should always be able to tell whether more is on the way, whether something went wrong or whether there's simply nothing to show.

| State | How the page recognizes it | What it shows |
|---|---|---|
| loading | `status` is `loading` | a hint with `role="status"`, such as "Loading the catalog …" |
| error | `status` is `error` | the message with `role="alert"` and a button to try again |
| empty | `status` is `ready`, and the list is empty | a sentence like "No requests yet.", so nobody mistakes an empty area for an error |
| data | `status` is `ready` | the list |

`fetch` only rejects when no answer arrives at all. A status like 503 is something the action has to check itself with `response.ok`, as in [chapter 1.4](../../javascript/async/).

::playground{dir="examples/07-state/load-in-action"}

The playground has no server, so the file `mock-api.js` stands in for the course API. It intercepts fetch calls below `/api/` and answers the way the API would, `?delay` and `?status` included. A real project doesn't need it, because the course API answers there.

## Sending reservation requests

The app sends a reservation request to the API with `method: 'POST'`. The content goes into `body` as JSON, and the `Content-Type` header tells the API that it is JSON. The course API accepts nothing else and answers with 415 otherwise.

::playground{dir="examples/07-state/send-request"}

The status of the answer tells how it went. 201 means the request was created, 422 means some fields are wrong, and 409 reports a conflict, which for the course API means days that are already requested. As in part 3, the form checks the association's rules before it sends anything. The API checks them again anyway, because anyone can send it a reservation request without the app, and only the server knows about clashes with other members' requests.

## Signing in at the course API

The course API simulates the login with the member number and knows no passwords. After `POST /session` it sets a cookie, and the browser sends that cookie along with every further call to the same host, which tells the API who is calling. The login store never sees the cookie and only keeps the member from the answer.

::code{file="case/07-state/{lang}/src/stores/auth.js" lines="21-28"}

The server now protects the team area as well. It refuses a return from anyone without a team account with 403, whatever the guard in the browser shows. [Chapter 7.4](../persistence/) explains why a cookie suits the login better than the browser's storage.

## Aborting the previous call

In [chapter 5.2](../../reactivity/watchers/), a cleanup function made the watcher ignore outdated answers. With an `AbortController` from [chapter 1.4](../../javascript/async/), the same cleanup function cancels the old call altogether.

::playground{dir="examples/07-state/abort-previous"}

Click "Next thing" several times in quick succession, and the console reports the canceled calls, while only the last answer appears. A canceled fetch call rejects with an `AbortError`, which the page ignores. As in [chapter 1.4](../../javascript/async/), `AbortSignal.timeout` cancels a call that takes too long.

## The address of the API and CORS

The projects of this part read the address of the API from `VITE_API_URL` and fall back to `/api/en`. The Vite proxy from [chapter 6.2](../../routing/params-and-query/) forwards everything below `/api` to the course API, so for the browser, the app and the API share one origin.

::code{file="exercises/07-state/api/solution/{lang}/.env.example"}

![The path of a fetch call. Three areas from top to bottom show the browser with the page from localhost\:5173, Vite on port 5173 and the course API on port 3000. In the browser, a component calls an action of the store, and the store sends fetch to /api/en/items. The proxy of Vite takes the call and forwards everything below /api to the course API. The API answers GET /en/items with the catalog and keeps returns and reservation requests in storage/state.json. The answer takes the same way back. On the right, a dashed arrow leads from the store past Vite directly to localhost\:3000. That path goes to another origin and therefore needs CORS.](../../../../assets/figures/en/p7c3-request-path.svg)

If the app called the API directly at `http://localhost:3000/en`, the call would go to another port and therefore to another origin. The browser [restricts such HTTP requests from scripts](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) and only hands out an answer if the server allows the page's origin with the header `Access-Control-Allow-Origin`.

| HTTP request | What the browser does |
|---|---|
| simple, such as a `GET` for the catalog | It sends the request, and the server processes it. Without permission, the browser only withholds the answer. |
| with JSON and `Content-Type: application/json`, or with `DELETE` | It first asks with `OPTIONS` whether the method and the headers are allowed, and sends the actual request only after that. |

The course API allows the origins of Vite on the ports 5173 and 4173. Cookies additionally require `credentials: 'include'` in `fetch` and the server's permission. For these reasons the projects stick with the proxy.

## In code

The examples talk to a stand-in for the course API that answers sometimes faster and sometimes slower. For each question, watch which answer arrives last.

1. In the first example, choose "slow" and right afterwards "with an error". Which state stays in the end?
2. In the example with the request, send the same days twice. What does the stand-in for the API answer the second time?
3. In the same example, remove the `Content-Type` header. The stand-in doesn't notice, but what would the course API answer?
4. In the example on aborting, remove the line with `onWatcherCleanup` and click quickly several times. Which thing ends up as the heading?

:::solution[Answers]
1. After half a second, the message for the status 503 appears, but three seconds after the start the list shows up. `load` doesn't cancel the slow call, and its answer arrives last.
2. The status 409 with the message "The thing is already requested for some of these days.".
3. The status 415 with the message "The course API only accepts JSON.". Without the header, the browser sends the string as `text/plain`.
4. Whichever thing's answer arrives last, which is often not the one you picked. The stand-in answers after a random delay, and without the abort, every answer sets the heading. The console no longer reports any cancellation either.
:::

## Exercises

In the exercises you fetch the catalog and the reservation requests from the course API and show every state of the loading. You'll find the project in the course repo in the folder `exercises/07-state/api/en`. The login store already talks to the course API. Copy the folder, install the packages and start the tests. The tests run without a server, and for the app in the browser you start the course API in a second terminal.

```bash
npm install
npm test
```

::::exercise[Getting started]
The store `catalog` still reads the catalog from a file. Load it in the action `load` from `${API}/items`. The state `status` is `loading`, `error` or `ready`, and after an error, `error` holds a message such as "The course API answers with the status 503.".

:::solution[Solution]
::code{file="exercises/07-state/api/solution/{lang}/src/stores/catalog.js" lines="6-24"}

When no answer arrives, `fetch` rejects with a `TypeError`, and the solution then reports that the course API can't be reached. `App` calls `load` on start, and the catalog page shows something for every status.
:::
::::

::::exercise[Going further]
So far, the action `send` in the store `requests` keeps requests in the browser only. Send them as JSON with `POST` to `${API}/reservations`. On success, `send` returns `{ reservation, fields: {} }`, and on a refusal `{ error, fields }`, with the message and the per-field messages from the answer.

:::solution[Solution]
::code{file="exercises/07-state/api/solution/{lang}/src/stores/requests.js" lines="11-22"}

The thing's page already shows `result.error` and the per-field messages. In the browser, a member can sign in as M-117 or M-204, and the store `auth` takes care of the login at the course API.
:::
::::

::::exercise[Challenge]
The overview "My requests" so far only shows what was requested in this browser. Load it in an action `load(signal)` from `${API}/reservations`, show loading, error and an empty list, and cancel the loading with an `AbortController` when someone leaves the page early.

:::solution[Solution]
::code{file="exercises/07-state/api/solution/{lang}/src/stores/requests.js" lines="24-38"}

::code{file="exercises/07-state/api/solution/{lang}/src/views/RequestsView.vue" lines="10-13"}

A cancellation is no error, so the action sets no status for it. Without a login, the API answers with 401, and the page shows its message.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A status like 500 shows up as a success. | `fetch` only rejects without an answer. Check `response.ok`. |
| The course API answers with 415. | The header `Content-Type: application/json` is missing, or the content isn't JSON. |
| The console reports that CORS blocked a fetch call. | The app calls the API at another origin. Use the proxy, or allow the origin on the server. |
| After leaving a page, a late answer still sets some state. | Cancel the call with an `AbortController` when the page goes away. |
| An AI assistant relies on the checks in the form alone. | The server checks every request again, and the app shows its messages. |

## Self-check

::::selfcheck
1. When does `fetch` reject, and when does the action have to detect an error itself?
2. What do the answers 201, 401, 409 and 422 of the course API mean?
3. Why does the course API check the rules even though the form already does?
4. Why doesn't the app need CORS with the Vite proxy?

:::solution[Answers]
1. `fetch` only rejects when no answer arrives or the call is canceled. Every status is up to the action, which checks it with `response.ok`.
2. 201 means created, 401 a missing login, 409 a clash with days already requested and 422 fields that are wrong.
3. Anyone can send requests without the app, and only the server knows about clashes with other people's requests.
4. For the browser, every call goes to the origin of the app. Only Vite forwards it to the API, so the browser never sees another origin.
:::
::::

:::assignment
After a reload, the login is gone from the store, favorites from a second tab are missing in the first one, and at the counter half-filled requests get lost as soon as someone switches to the catalog for a moment. The [next chapter](../persistence/) therefore decides what the app keeps where in the browser.
:::
