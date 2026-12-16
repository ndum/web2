---
title: Asynchronous JavaScript
description: The event loop, promises, async and await, loading data with fetch, showing loading and error states, and aborting requests with AbortController.
sidebar:
  order: 4
---

:::assignment
The catalog now lives on the association's server, where the volunteers maintain it directly. Martina Hostettler has written down the next wish.

> As a volunteer at the counter, I want the overview to always show the current catalog from the server, so that I can rely on it.

The acceptance criteria are:

1. The overview loads the catalog from the association's server.
2. If the server can't be reached or reports an error, a clear message appears.
3. If the server doesn't answer, the overview gives up after five seconds.
:::

:::goals
After this chapter you can

- predict the order of code with timers and promises and explain it with the event loop,
- use promises with `then`, `catch` and `finally` and with `async` and `await`,
- load data with `fetch` and tell errors of the server from errors of the network,
- keep track of loading and error states and show them,
- abort a request with `AbortController`.
:::

## Waiting without blocking

A request to a server takes time, milliseconds at best and seconds over a poor connection. JavaScript runs in a single thread, so it executes only one piece of code at a time. While it waits for an answer, the whole page freezes, and no click or keystroke gets through. JavaScript therefore hands the waiting over to the browser or to Node and carries on. Once the answer arrives, the browser calls the code that handles it. That code runs asynchronously, meaning later than the code that started it.

## The event loop

The event loop decides when which code gets its turn. Predict the order of the four lines before you run the example.

::code{file="examples/01-javascript/async/{lang}/order.mjs"}

The digits at the start of the lines give the order in which they appear. First the program runs from top to bottom and prints 1 and 2. Only then do the callbacks get their turn, the one from `then` first and the timer's second, even though the timer waits 0 milliseconds. The figure shows why.

![The event loop with task queue and microtask queue. On the left is the call stack with the functions that are running. At the bottom lies main.mjs, with showCatalog on top of it. An arrow leads right from showCatalog to timers and requests, which the browser or Node takes over, such as setTimeout and fetch. When a timer has run out, its callback goes into the task queue above, and so do clicks. Promises put their continuations from then and await into the microtask queue at the top. Two numbered arrows lead back to the call stack, the first from the microtask queue, the second from the task queue. When the stack is empty, the event loop takes all microtasks first and then one task.](../../../../assets/figures/en/p1c4-event-loop.svg)

The call stack holds the functions that are running right now. Timers and requests are handled by the browser or by Node. When a timer runs out, its callback goes into the task queue, and so do the callbacks for clicks and other events. The continuations of promises, which the next section explains, go into the microtask queue. Whenever the stack is empty, the event loop takes all microtasks first, then a single task, then all microtasks again. In the browser it also redraws the page between tasks, so a callback that computes for a long time blocks everything else, redrawing included.

## Promises

A promise stands for a result that comes later. At first it is pending, and then it is either fulfilled with a value or rejected with an error. Node shows a pending promise in the console as `Promise { <pending> }`. With `then` you attach code that works with the value, with `catch` code for the error and with `finally` code that runs in both cases.

::code{file="examples/01-javascript/async/{lang}/promise.mjs"}

`answerLater` and `failLater` stand in for a slow server. Each wraps a timer in a promise, which `resolve` fulfills and `reject` rejects. Both start at almost the same moment. The error message appears first, because its timer runs out after 100 milliseconds and the other one only after 300. Results arrive in the order in which they finish, not in the order of the code.

`then` itself returns a promise, so `then`, `catch` and `finally` can be linked into a chain in which each step works with the result of the step before.

## async and await

With `async` and `await`, code with promises reads almost like ordinary code. A function marked `async` always returns a promise. Inside it, `await` pauses the function until the promise is fulfilled and then gives you its value. The thread isn't paused, and the event loop handles other work in the meantime.

::code{file="examples/01-javascript/async/{lang}/await.mjs"}

`oneAfterTheOther` waits for the things before it asks for the members, which takes 400 milliseconds in all. `atTheSameTime` starts both requests at once and waits for both with `Promise.all`, which takes as long as the slower one. Independent requests should therefore start at the same time. If one of the promises rejects, `Promise.all` rejects as well. When you need every result, the rejected ones included, use `Promise.allSettled`.

In a module, `await` may also stand outside a function, as in the last lines of the example. A rejected promise is caught with `try` and `catch`, just like an error from the unit [J7 Handling errors](../../js/errors/).

## fetch

`fetch` sends a request to a server and returns a promise that is fulfilled with the answer, an object of type `Response`. The examples of this chapter run without the association's server, so a stand-in answers instead. It returns real objects of type `Response`, the same kind that `fetch` returns.

::code{file="examples/01-javascript/async/{lang}/fetch.mjs"}

| Part of the response | Meaning |
|---|---|
| `response.status` | the status as a number, such as 200 for success or 404 when the address doesn't exist |
| `response.ok` | `true` when the status is between 200 and 299 |
| `response.json()` | reads the content and turns it into data with `JSON.parse` |

`response.json()` returns a promise too. `fetch` fulfills its own promise as soon as the status and the headers of the response have arrived, the lines with details such as the type of the content, and the content itself may still be on its way at that point.

In the last case the server reports 404, and `fetch` fulfills its promise anyway. All that matters to `fetch` is that an answer came, even one with status 404 or 500. The promise rejects only when no answer comes at all, for example because the network is down or the server isn't running, and then it rejects with a `TypeError`. You have to check the status yourself before you read the content.

## Showing loading and errors

While a request is running, the interface shows a loading hint. If the request fails, it shows a message that members can make sense of. To do this, the code keeps track of the request's state.

::code{file="examples/01-javascript/async/{lang}/states.mjs"}

The state is an object with the field `status`, which is `loading`, `success` or `error`, plus the data and the message. `loadCatalog` checks `response.ok` before it reads the content. For status 503 it throws an error itself, and that error lands in the same `catch` as the `TypeError` of a missing network. Both cases end in the state `error`, with the same message for members.

The interface follows this object. In the browser it looks like this.

::code{file="examples/01-javascript/async/{lang}/loading.html"}

For half a second the page shows the loading hint, then the list and the number of things. You will meet this pattern with three states in almost every app that loads data. In part 7 you write it again in Vue, where the interface then shows the states by itself.

## Aborting requests

Sometimes an answer is no longer needed, for example when a member keeps typing and sends a new search, or it comes too late. An `AbortController` aborts a request.

::code{file="examples/01-javascript/async/{lang}/abort.mjs"}

The controller has a signal that you pass to `fetch`. `controller.abort()` aborts the request, and the promise rejects with an error named `AbortError`. For a time limit there is `AbortSignal.timeout(300)`, which aborts by itself after 300 milliseconds with an error named `TimeoutError`. `fetch` aborts real requests in exactly this way, and the stand-in in the example imitates it.

## In code

The example on promises shows in which order results arrive and what happens to an error without `catch`. Write down what you expect before you change anything.

::code{file="examples/01-javascript/async/{lang}/promise.mjs"}

1. What changes in the output if `failLater` waits 500 instead of 100 milliseconds?
2. Remove the `catch` at the end. What does the "Run" button report, and what does Node report with `node promise.mjs`?
3. Rewrite the first part with `async` and `await`, in a function with `try` and `finally`.
4. What does `console.log(answerLater(300, 'x'))` print, and why not `x`?

:::solution[Answers]
1. `Catalog loaded` and `done` come first, then `Server unreachable`. The error now arrives after 500 milliseconds, which is later than the answer that arrives after 300 milliseconds.
2. The "Run" button reports the rejected promise as an error and still shows the other lines. Node, on the other hand, ends the program after 100 milliseconds with the error `Server unreachable`, so `Catalog loaded` and `done` never appear there.
3. The function gets `async`. The `try` block holds `const message = await answerLater(300, 'Catalog loaded')` and `console.log(message)`, the `finally` block holds `console.log('done')`, and then you call the function. The output stays the same, because `finally` runs in every case, just as in the chain.
4. `Promise { <pending> }`. `answerLater` returns a promise right away, and at that moment it is still pending. You get its value only with `then` or `await`.
:::

## Exercises

In the exercises you teach the overview to load the catalog from the server and to report problems clearly. The project is in the course repo in the folder `exercises/01-javascript/async/en`. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

The tests replace `fetch` with stand-ins and need no server. The project also contains a small server, though, which delivers the catalog at `http://localhost:3000/items`. Start it in one terminal and the overview in a second one.

```bash
npm run server
npm run overview
```

With `?status=503` at the end of the address in `src/load.js`, the server answers with an error, and with `?delay=8000` it answers only after eight seconds. If you stop the server with Ctrl+C, it can't be reached. That way you can try every exercise by hand as well.

::::exercise[Getting started]
Write the function `loadItems(url)` in `src/load.js`. It loads the catalog with `fetch` from the address passed in and returns the things as an array. With the server running, `npm run overview` then shows 60 things.

:::solution[Solution]
Two lines are enough, `const response = await fetch(url)` and `return response.json()`, and the function needs `async` for them. It returns the promise of `response.json()`, and whoever calls `loadItems` with `await` gets the things.
:::
::::

::::exercise[Going further]
Export an error class `LoadError` from `src/load.js`. When the server reports an error, `loadItems` throws a `LoadError` that names the status, for status 503 with the message "The server answers with status 503.". If the server can't be reached, the message is "The server cannot be reached.".

:::solution[Solution]
The class extends `Error` and sets its name, as in the unit [J7 Handling errors](../../js/errors/).

::code{file="exercises/01-javascript/async/solution/{lang}/src/load.js" lines="3-8"}

In `loadItems`, the call of `fetch` sits in a `try` block. The `catch` block catches the `TypeError` that `fetch` throws without a connection and throws a `LoadError` with the message "The server cannot be reached." instead. After the `try`, the function checks the status before it reads the content.

::code{file="exercises/01-javascript/async/solution/{lang}/src/load.js" lines="22-25"}

The overview then only prints `error.message`.
:::
::::

::::exercise[Challenge]
`loadItems` shouldn't wait forever. Add an option `timeout` in milliseconds with a default of 5000, `loadItems(url, { timeout: 1000 })`. If the server doesn't answer in time, the function throws a `LoadError` with the message "The server is too slow to answer.".

:::solution[Solution]
::code{file="exercises/01-javascript/async/solution/{lang}/src/load.js"}

`AbortSignal.timeout` aborts the request after the time limit, and `fetch` rejects with a `TimeoutError`. The `catch` block tells by the name of the error whether the time ran out or the server is missing. `cause` attaches the original error, which keeps it available for debugging without members seeing it. The time limit sits in an object with a default value, so `loadItems(url)` without options still works.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `console.log(loadItems(url))` shows `Promise { <pending> }` instead of the things. | Write `await` in front of it or continue with `then`. |
| For status 404, `fetch` reports no error, and `response.json()` fails on an error page. | Check `response.ok` before reading. |
| `await` inside a callback of `forEach` doesn't wait. | Use `for...of` with `await`, or collect the promises with `map` and wait for them with `Promise.all`. |
| A rejected promise without `catch` shows up as `Uncaught (in promise)` in the console. | Put `await` inside `try` and `catch`, or attach `.catch`. |
| `response.json()` without `await` returns a promise instead of the data. | Write `await response.json()`. |
| Two independent requests run one after the other with two `await` and take twice as long. | Start both and wait for both with `Promise.all`. |
| An AI assistant installs a package such as axios for a simple request. | `fetch` is built into browsers and Node and does the job. |

## Self-check

::::selfcheck
1. In which order does output from ordinary code, from `then` and from `setTimeout` with 0 milliseconds appear, and why?
2. Why doesn't `fetch` reject for status 503, and how do you notice the error?
3. What is the difference between two `await` one after the other and `Promise.all`?
4. What is an `AbortController` for?

:::solution[Answers]
1. First the ordinary code, then `then`, then the timer. The event loop takes callbacks only when the stack is empty, and it takes all microtasks before the next task.
2. To `fetch`, every answer counts as a success, even one that reports an error, and it rejects only when no answer comes. `response.ok` reveals the error, since it is `false` for 503.
3. With two `await` in a row, the second request starts only after the first is done. `Promise.all` waits for requests that are already running side by side.
4. It aborts a running request, for example when nobody needs its answer anymore or it takes too long.
:::
::::

:::assignment
Martina Hostettler showed the overview to the board, where a basic question about the app came up that opens part 2. Before that, use the [competence grid](../competences/) to check whether you are ready for part 2. The deep dive [Proxies and getters](../proxies/) shows how Vue notices that data change.
:::
