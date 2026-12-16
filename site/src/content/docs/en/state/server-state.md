---
title: Server state libraries
description: A deep dive into data from the server as a cache, Pinia Colada with useQuery and useMutation, keys, fresh and stale data, and TanStack Query.
sidebar:
  order: 5
  badge:
    text: Deep dive
---

This chapter is a deep dive. The exam doesn't cover it, and the running case app works without the library. It shows how larger apps manage data from the server, though, and in a project that fetches a lot of it, such a library saves a good deal of code.

:::goals
After this chapter you can

- explain what server state is and how it differs from the rest of an app's state,
- load and cache data with `useQuery` from Pinia Colada,
- choose a key that fits the data,
- change data with `useMutation` and reload stale queries,
- place Pinia Colada and TanStack Query.
:::

## Server state

In the browser, data from the server is only ever a copy. [TanStack Query](https://tanstack.com/query/latest/docs/framework/vue/overview) describes such server state through four properties. It lives somewhere the app doesn't own, the app can only reach it asynchronously, others can change it without the app knowing, and the app's copy can fall out of date.

A store like the one from [chapter 7.3](../data-from-an-api/) leaves all of this to you. It loads, tracks the status and loads again after a change, without knowing whether another page is fetching the same data at the same moment. Libraries for server state take this work over and keep the answers in a cache.

## Setting up Pinia Colada

[Pinia Colada](https://pinia-colada.esm.dev/) describes itself as the data fetching layer for Vue. It builds on Pinia and keeps its cache in a store. After `npm install @pinia/colada`, `main.js` installs it right after Pinia.

::code{file="exercises/07-state/server-state/solution/{lang}/src/main.js" lines="10-15"}

## Queries with useQuery

`useQuery` receives a key and a function that fetches the data, and Pinia Colada files the answer in its cache under that key. All queries with the same key [share this entry](https://pinia-colada.esm.dev/guide/queries.html), and if they run at the same time, a single call goes to the server.

::code{file="exercises/07-state/server-state/solution/{lang}/src/views/CatalogView.vue" lines="7-11"}

Among other things, `useQuery` returns `data`, `error` and `isPending`. Going by the [defaults in the source code](https://github.com/posva/pinia-colada/blob/main/src/query-options.ts), data stays fresh for five seconds. After that it counts as stale, and Pinia Colada fetches it again when a component needs it, when the window regains the focus or when the network comes back. Entries that no component uses anymore are dropped after five minutes. `staleTime` and `gcTime` adjust these two durations. The function also receives a `signal`, which lets Pinia Colada cancel a call that a newer one has overtaken.

## A key per thing

When the data depends on a value such as the number of a thing, that value belongs in the key. Written as a function, the key follows the value, and every thing gets an entry of its own, so a thing that was shown before appears straight from the cache.

::code{file="exercises/07-state/server-state/solution/{lang}/src/views/ItemView.vue" lines="11-15"}

## Changing data with useMutation

Anything that changes data on the server goes through `useMutation`. Afterwards, the queries it affects are stale, which in the example means the member's requests. `invalidateQueries` from `useQueryCache` marks them as stale and refetches those that a component currently shows.

::code{file="exercises/07-state/server-state/solution/{lang}/src/views/ItemView.vue" lines="22-29"}

## TanStack Query

The other widely used library for server state is [TanStack Query](https://tanstack.com/query/latest/docs/framework/vue/overview), with packages for Vue, React and other frameworks. Its Vue package is `@tanstack/vue-query`, formerly known as Vue Query. The concepts match, and its `useQuery` takes `queryKey` and `queryFn`.

```js
const { data, error, isPending } = useQuery({
  queryKey: ['items'],
  queryFn: () => getJson('/items'),
})
```

TanStack Query treats data as [stale right away](https://tanstack.com/query/latest/docs/framework/vue/guides/important-defaults), and a failing query retries three times before it shows the error. A project that already uses Pinia will usually reach for Pinia Colada. TanStack Query suits a team that also builds apps with React, because the library has the same name there and uses the same terms.

## Exercises

For the exercises you use the project `exercises/07-state/server-state/en` from the course repo. The tests run without a server. For the app in the browser, start the course API and sign in with the button in the header.

```bash
npm install
npm test
```

::::exercise[Getting started]
`CatalogView` loads the catalog by hand and asks the course API on every visit. Load it with `useQuery` under the key `['items']`, and show loading, error and the list.

:::solution[Solution]
::code{file="exercises/07-state/server-state/solution/{lang}/src/views/CatalogView.vue"}

When someone returns to the catalog within five seconds, Pinia Colada doesn't ask the API again, and the test checks this by counting the calls to `/items`.
:::
::::

::::exercise[Going further]
`ItemView` loads the thing anew on every change. Load it with `useQuery` and a key made of `'items'` and the number.

:::solution[Solution]
::code{file="exercises/07-state/server-state/solution/{lang}/src/views/ItemView.vue" lines="11-15"}

Without the function, the key would stay with the first thing, and after a change the page would still show the old one.
:::
::::

::::exercise[Challenge]
Send the request with `useMutation`, then reload the member's requests under the key `['reservations']`, so that the list on the page shows the new request.

:::solution[Solution]
::code{file="exercises/07-state/server-state/solution/{lang}/src/views/ItemView.vue" lines="17-33"}

`onSettled` runs after success and after an error alike. A refused request can also mean that the list is stale, for example when someone else has requested the same days in the meantime.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| After switching to another thing, the page still shows the old one. | Write the key as a function, such as `() => ['items', props.id]`, so that it follows the number. |
| After sending, the new request is missing from the list. | Once the change is done, mark the list's query as stale with `invalidateQueries`, for example in `onSettled`. |
| An AI assistant catches errors of `await queryCache.invalidateQueries()` with `try`. | Since Pinia Colada 2, the promise resolves even when the refetch fails. The query reports the error in its `error`. |

## Self-check

::::selfcheck
1. How does server state differ from the rest of an app's state?
2. What does `useQuery` need a key for?
3. When does Pinia Colada load data again by itself?
4. What does `invalidateQueries` do after a change?

:::solution[Answers]
1. It belongs to the server, others change it without the app knowing, and the copy in the browser can fall out of date.
2. The cache stores the answer under the key. Queries with the same key share the entry and any call in progress.
3. When the data is stale and a component needs it again, when the window regains the focus or when the network comes back.
4. It marks the queries with that key as stale and refetches the ones a component currently shows.
:::
::::
