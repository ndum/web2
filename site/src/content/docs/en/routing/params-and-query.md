---
title: Params and query
description: Dynamic routes with params, params as props, useRoute and useRouter, search, category and sort order in the query, navigating in code and a reused component.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler wants to be able to send links.

> As a member, I want to send another member a link to a thing or to a filtered list, so that we're both looking at the same thing.

The acceptance criteria:

1. Every thing has a page at `/items/` followed by its number, such as `/items/6`.
2. Search text, category and sort order are part of the address, and `/?q=saw&category=Tools` shows the saws among the tools.
3. The browser's back button leads from a thing back to the filtered list.
:::

:::goals
After this chapter you can

- define routes with params,
- read params with `useRoute` and pass them on as props,
- read and write the query of an address,
- navigate in code with `router.push` and `router.replace`,
- react when the router reuses a component for a new param.
:::

## Routes with params

A colon turns a segment of the path into a param. The route `/items/:id` matches `/items/1` just as well as `/items/6`, and `route.params.id` returns the number from the address.

::playground{dir="examples/06-routing/route-params"}

The line above the heading shows the value in quotes, since params always arrive as strings. The ids of the things are numbers, so `Number()` converts the param before the comparison. A link to a thing's page names the route and adds the param, `{ name: 'item', params: { id: 6 } }`.

![Parts of an address. Two addresses in two bands, taken apart. Below each part a bracket carries its name. At the top /items/6, where /items/ is the fixed part of the route /items/\:id and 6 is the param that route.params.id returns as a string. At the bottom /?q=saw&category=Tools&sort=deposit, where / is the path, and the query consists of q, category and sort, returned by route.query.q, route.query.category and route.query.sort.](../../../../assets/figures/en/p6c2-url-parts.svg)

## Params as props

A component that reads `useRoute` only works with a router around it. It's simpler to let the route hand the values over as props. `props: true` passes the params as they are, which means as strings. A function receives the route and returns the props, and on the way it can convert the param.

::playground{dir="examples/06-routing/params-as-props"}

`ItemView` now receives a number and knows nothing about the router anymore. A test can check the component with `mount(ItemView, { props: { id: 6 } })`, with neither an address nor a router. The function should [stay free of state of its own](https://router.vuejs.org/guide/essentials/passing-props.html), because the router only calls it when the route changes.

## Same component, new params

When a link leads from `/items/1` to `/items/2`, the router keeps the component and only swaps the param, so the code in `<script setup>` doesn't run a second time.

::playground{dir="examples/06-routing/param-change"}

"ItemView is created" appears in the console for the first thing only, and after that just the watcher reports each new id. Whatever derives from the param therefore belongs in `computed`, and whatever should happen on a change belongs in a watcher. The running case app resets its form this way when another thing appears. For the same purpose, Vue Router also offers [`onBeforeRouteUpdate`](https://router.vuejs.org/guide/advanced/composition-api.html#navigation-guards), which runs before the change and can cancel it.

## The query

Everything after the question mark is the query. It suits values that change a page without turning it into a different page, such as search, filter and sort order. `route.query.q` reads the search text, and a link with `query` sets it.

::playground{dir="examples/06-routing/query-filter"}

The search field binds a computed value with `get` and `set`. `get` reads the text from the address, and `set` writes each change back with `router.replace`. `replace` overwrites the current history entry. With `push`, every keystroke would add an entry, and the back button would walk back letter by letter. A value of `undefined` removes the key from the address entirely.

In the running case app, the search text, the category and the sort order move into the query. The search field updates the address only after the 300-millisecond pause from [chapter 5.2](../../reactivity/watchers/), while category and sort order go there at once. The browser's storage from part 5 is no longer needed for the search text and the category. A reload keeps the address, the back button restores it, and a link passes it on.

## Navigating in code

Sometimes the code changes the page itself, for example after a form has been sent. `useRouter` returns the router, and `router.push` accepts the same targets as `RouterLink`.

::playground{dir="examples/06-routing/navigate-in-code"}

`push` adds an entry to the history, `replace` overwrites the current one, and `back` steps back once, like the browser's button. When a target has a `path`, the router [ignores `params`](https://router.vuejs.org/guide/essentials/navigation.html), so the example names the route instead. `push` and `replace` return a promise that resolves once the navigation is complete.

## Addresses for pages and for the server

A thing's page lives at `/items/6`. Up to part 5, the development server of the running case app forwarded everything below `/items` to the small server, this address included. A reload of `/items/6` therefore reached the small server, which answered "Not Found" instead of serving the app. From this part on, the app fetches the catalog from `/api/items`. Vite now forwards only addresses below `/api` and strips the prefix, and every other address belongs to the app.

## In code

For all four questions, keep an eye on the line "Address" that every example shows above the page.

1. In the example with `useRoute`, remove the call to `Number()`. What does the page show for the drill, and why?
2. In the example with the props, replace the function with `props: true`. What does Vue report in the console?
3. In the example with the reused component, click "Next thing" several times. How often does "ItemView is created" appear?
4. In the example with the query, replace `router.replace` with `router.push` and add a button that calls `router.back()`. Type a word and click the button several times. What happens to the search field?

:::solution[Answers]
1. "This thing does not exist.", with `route.params.id: "1"` above it. The param is the string `"1"`, the id in the array is the number `1`, and `===` treats the two as different.
2. `Invalid prop: type check failed for prop "id". Expected Number with value 6, got String with value "6".` The page finds no thing here either, because `props: true` passes the param on as a string.
3. Only once, for the first thing. From then on only the watcher reports `new id` with the number, because the router keeps the component.
4. Each click takes one letter away, so "tent" turns into "ten", "te" and "t". `push` added a history entry for every keystroke, and `back` walks back through these entries.
:::

## Exercises

In the exercises you give every thing an address of its own and move the search and the sort order into the query. You'll find the project in the course repo in the folder `exercises/06-routing/params-query/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
`ItemView` shows a thing and expects its id as the prop `id` of type Number. In `src/router/index.js`, add the route `/items/:id` with the name `item`, and pass the id to `ItemView` as a number. In the catalog, the name of every thing becomes a `RouterLink` to its page.

:::solution[Solution]
::code{file="exercises/06-routing/params-query/solution/{lang}/src/router/index.js" lines="8-18"}

::code{file="exercises/06-routing/params-query/solution/{lang}/src/views/CatalogView.vue" lines="47-52"}

With `props: true`, the id would arrive as a string. `ItemView` would then find no thing, because `'6'` doesn't equal `6`, and Vue would warn about the wrong type of the prop.
:::
::::

::::exercise[Going further]
The search belongs in the address. The search field reads its text from `route.query.q` and writes every change into the query as `q` with `router.replace`. A link like `/?q=tent` shows the three tents right away, and an empty field removes `q` from the address.

:::solution[Solution]
::code{file="exercises/06-routing/params-query/solution/{lang}/src/views/CatalogView.vue" lines="7-15"}

`...route.query` carries over the other values of the query, so a sort order added later survives. The field binds `query` with `v-model` like any ref, and `visibleItems` reads `query.value` as before.
:::
::::

::::exercise[Challenge]
Add a `<select id="sort">` with "Name" for the value `''` and "Deposit" for the value `deposit`, and let it write `sort=deposit` into the query. Without a choice, the catalog sorts by name. With `deposit`, it sorts by deposit and falls back to the name when two deposits are equal. Changing the sort order keeps the search.

:::solution[Solution]
::code{file="exercises/06-routing/params-query/solution/{lang}/src/views/CatalogView.vue"}

`toSorted` returns a new, sorted array and leaves the data untouched. In `a.deposit - b.deposit || byName(a, b)`, a difference of 0 means equal deposits, and the expression then sorts by name.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `route.params.id === 6` is never true. | Params are strings. Convert them with `Number()`, ideally in the `props` function of the route. |
| `router.push({ path: '/items', params: { id: 6 } })` ends up at `/items`. | With a `path`, the router ignores `params`. Use the name of the route. |
| After a change from `/items/1` to `/items/2`, the page still shows the old thing. | The component stays, and only the param changes. Compute the value from the param with `computed` instead of copying it once. |
| Every keystroke in the search field adds an entry to the history. | Use `router.replace` instead of `router.push`. |
| Of two changes to the query in a row, the first one gets lost. | `route` only changes once the navigation is done. Change both values in one call, or `await` the first navigation. |
| An AI assistant reads `this.$route.params` in `<script setup>`. | There's no `this` there. `useRoute()` returns the current route. |

## Self-check

::::selfcheck
1. How does the value of `:id` get into a component?
2. Why does the route convert the param into a number?
3. When does `router.replace` fit, and when `router.push`?
4. What happens to the code in `<script setup>` when only the param changes?

:::solution[Answers]
1. Through `route.params.id` from `useRoute`, or the route passes it on as a prop with `props`.
2. Params arrive as strings, while the ids of the things are numbers. Without the conversion, the comparison would find no thing.
3. `replace` for changes that don't deserve a step back of their own, such as each letter of the search. `push` for a change of page that the back button should undo.
4. It doesn't run again, because the router keeps the component. Only computed values and watchers react to the new param.
:::
::::

:::assignment
In the [next chapter](../nested-routes/), the team at the counter gets an area of its own with several pages under a shared address, built from nested routes.
:::
