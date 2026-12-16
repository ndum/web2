---
title: Composables
description: Moving state and logic into functions, the rules for composables, useLocalStorage, useFavorites and useSearch built by hand, flexible arguments with toValue, and the VueUse library.
sidebar:
  order: 4
---

:::assignment
Martina Hostettler completes the wish from part 4.

> As a member, I want the app to keep my favorites and the chosen category, so that I can pick up where I left off after a reload.

The volunteer doesn't want to write the same storage code three times. The acceptance criteria:

1. Favorites, search text and category survive a reload of the page.
2. A broken entry in the browser's storage doesn't upset the app, which then starts without a filter and without favorites.
3. Storing and reading live in a function that any component can use.
:::

:::goals
After this chapter you can

- explain what a composable is and when it pays off,
- move state and logic out of a component into a composable,
- apply the rules for naming, calling and returning from composables,
- accept refs, functions and plain values as arguments with `toValue`,
- judge when a library like VueUse is a good fit.
:::

## Moving stateful logic out

A plain function like `formatDate` from part 3 takes values and returns a value. A [composable](https://vuejs.org/guide/reusability/composables.html) also holds state. It uses the Composition API to bundle logic together with that state, so that several components can reuse both. Inside, it creates refs, computes values, starts watchers or registers hooks, and it returns whatever the component needs from all that.

::playground{dir="examples/05-reactivity/use-local-storage"}

`useLocalStorage` returns a ref you can use like any other, here with `v-model`. Whenever its value changes, a watcher writes it to the storage, and on the next start the composable reads it back. Type a note, then change something in the code, a space will do. The preview restarts, and your note is still there.

`localStorage` only holds strings. `JSON.stringify` turns any value into a string and `JSON.parse` turns it back, which lets lists like the favorites fit in as well. With `deep: true`, the watcher also notices changes inside the value, such as a `push` onto a list.

The search text from the [chapter on watchers](../watchers/) was stored without JSON under `lorraine-commons-search`, and the composable reads that same key. If the entry holds "tent", `JSON.parse` throws, because a bare word isn't valid JSON. If it holds "123", `JSON.parse` returns the number 123, and the search breaks later on `trim`, which exists only for strings. For both reasons, `read` treats a broken entry, and a value whose type doesn't match the initial value, as if the entry were missing.

## Rules for composables

In this course, every composable lives in a file of its own in the folder `src/composables`, and all of them follow the [rules of the Vue documentation](https://vuejs.org/guide/reusability/composables.html#conventions-and-best-practices).

1. The name starts with `use` and is written in camelCase, such as `useFavorites`.
2. A composable is called synchronously in `<script setup>`, never in an event handler or in a callback such as `setTimeout`. Only there does Vue know which component its hooks and watchers belong to.
3. A composable returns several values as a plain object of refs, so that the component can destructure the result without losing the connection. A single value may be a ref on its own, as with `useLocalStorage`.
4. Whatever it sets up in `onMounted`, it cleans up in `onUnmounted`, just like a component.

Each call of a composable creates its own state. When two components call `useFavorites()`, each gets favorites of its own, and they only read the same storage entry when they start. In the running case, `App` therefore calls `useFavorites` once and hands the favorites down, as in part 4. Part 7 brings Pinia for state that many components share.

## Combining composables

A composable may call other composables. `useFavorites` builds on `useLocalStorage` and adds what favorites need on top.

::playground{dir="examples/05-reactivity/use-favorites"}

The component only sees `isFavorite`, `toggle` and `count`. Where the favorites live and how they get stored stays inside the composable, so the component can remain untouched when that changes.

## Flexible arguments with toValue

`useSearch` filters a list by a search text. To fit anywhere, it should accept the list and the text as a ref, as a function or as a plain value. `toValue`, available since Vue 3.3, reads all three. It returns `.value` of a ref, calls a function and hands a plain value back unchanged. When `toValue` runs inside a computed value, Vue records every ref read along the way.

::playground{dir="examples/05-reactivity/use-search"}

The example passes the list as a plain array and the search text as a ref. A function such as `() => props.query` would pass a prop without losing the connection. Passing `props.query` itself would hand over nothing but the text of that moment, the same problem as in the [first chapter](../in-detail/).

## The VueUse library

Almost every app needs some of the same composables, for the browser's storage, the size of the window, keyboard shortcuts or a pause while typing. The [VueUse](https://vueuse.org/) library collects more than 200 of them by its own count, `useLocalStorage` and `useDebounceFn` among them. This course builds its composables by hand so that you see what goes on inside. In a project of your own, have a look at VueUse before you write one yourself, and check, as with any dependency, whether the library is maintained and how much it adds to the size of the app.

## In code

The first three questions check what a call of a composable returns and what it keeps to itself. The fourth one breaks one of the rules above.

1. Type a note in the `useLocalStorage` example and look for the entry `example-note` in the browser's DevTools under "Application" and "Local Storage". What does a string look like as JSON?
2. In the favorites example, call `useFavorites()` a second time and show the second `count` next to the first one. What happens when you mark a favorite?
3. In the `useSearch` example, pass the value `query.value` instead of `query`. What happens when you type, and why?
4. Let `useSearch` return `reactive({ visibleItems, hits })` instead of the object `{ visibleItems, hits }`. What does the list show when you type?

:::solution[Answers]
1. The string sits in double quotes, such as `"pick up the drill"`. The quotes tell `JSON.parse` that the entry is a string.
2. Only the first counter goes up, while the second keeps its initial value. Each call has a ref of its own, and the second one read the storage only at the start.
3. The list never changes. `query.value` is the empty string of that moment, and `toValue` hands it back unchanged without Vue recording a dependency.
4. The list never changes. `reactive` unwraps the refs, so destructuring hands over the array and the number of that moment.
:::

## Exercises

In the exercises you add `useLocalStorage`, `useFavorites` and `useSearch` to a practice version of the catalog. You'll find the project in the course repo in the folder `exercises/05-reactivity/composables/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Create `src/composables/useLocalStorage.js`. `useLocalStorage(key, initialValue)` returns a ref that starts with the stored value or the initial value and stores every change as JSON, changes inside an array included. Use the composable in `App` for the search text under the key `lorraine-commons-search`.

:::solution[Solution]
::code{file="exercises/05-reactivity/composables/solution/{lang}/src/composables/useLocalStorage.js" lines="1-9"}

At this level, a plain `JSON.parse(stored)` stands where the solution calls `parse(stored, initialValue)`. The function `parse` only arrives with the next exercise. `deep: true` makes the watcher react to `push` as well. In `App`, `useLocalStorage('lorraine-commons-search', '')` takes the place of the former `ref('')`.
:::
::::

::::exercise[Going further]
If you solved the exercises of [chapter 5.2](../watchers/), `lorraine-commons-search` still holds plain text, and `JSON.parse` fails on it. Extend `useLocalStorage` so that a broken entry and a value whose type differs from the initial value count as a missing entry. Then create `src/composables/useFavorites.js`. `useFavorites()` stores the ids of the favorites with `useLocalStorage` under the key `lorraine-commons-favorites` and returns `favorites`, `isFavorite`, `toggle` and `count`. `App` uses it in place of its own code for the favorites.

:::solution[Solution]
::code{file="exercises/05-reactivity/composables/solution/{lang}/src/composables/useLocalStorage.js" lines="11-19"}

`catch` handles the `SyntaxError` that `JSON.parse` throws on "tent". "123" comes back from `JSON.parse` as a number, and `typeof` notices that its type differs from the empty string. An array and an object both have the type `object`, a gap the app can live with.

::code{file="exercises/05-reactivity/composables/solution/{lang}/src/composables/useFavorites.js"}

`toggle` replaces the array with a new one, as in part 4, and the watcher in `useLocalStorage` stores it. All that remains of the favorites in `App` is a single line.

::code{file="exercises/05-reactivity/composables/solution/{lang}/src/App.vue" lines="11-11"}
:::
::::

::::exercise[Challenge]
Create `src/composables/useSearch.js`. `useSearch(items, query)` returns `visibleItems` and `hits` and accepts the list and the search text each as a ref, as a function or as a plain value. Upper and lower case and spaces at either end don't matter. `App` uses it to search the catalog.

:::solution[Solution]
::code{file="exercises/05-reactivity/composables/solution/{lang}/src/composables/useSearch.js"}

`toValue` sits inside the computed values, so Vue records the refs it reads. Moved out of `computed`, a line like `const text = toValue(query)` would freeze the search text at the moment of the call. In `App`, `useSearch(items, query)` passes the data as an array and the search text as the ref from `useLocalStorage`.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| Vue warns that a hook is called without an active component. | Call the composable synchronously in `<script setup>`, not in an event handler and not in a callback such as `setTimeout`. |
| After destructuring the result, the values stop following. | Return a plain object of refs, not a `reactive` object. |
| Two components call the same composable and see different states. | Every call has its own state. Call the composable once and pass the result on, or share it through Pinia from part 7 on. |
| A composable receives `props.query` and ignores later changes. | Pass a function `() => props.query` and read it in the composable with `toValue` inside a computed value. |
| On start, `JSON.parse` throws a `SyntaxError`, and the app stays empty. | Wrap the reading in `try` and `catch` and fall back to the initial value. |
| An AI assistant writes a mixin with `mixins: [...]`. | Mixins belong to the Options API, and the Vue documentation no longer recommends them for Vue 3. Composables do their job. |

## Self-check

::::selfcheck
1. How does a composable differ from a plain function like `formatDate`?
2. Why does a composable return several values as a plain object of refs?
3. What does `toValue` do with a ref, a function and a plain value?
4. Why does `App` in the running case call `useFavorites` only once?

:::solution[Answers]
1. A composable uses the Composition API to create state, such as refs, watchers or hooks, and returns it. `formatDate` only computes a result from its arguments.
2. So that the component can destructure the result without losing its connection to the state inside the composable.
3. For a ref it returns `.value`, it calls the function, and it hands the plain value back unchanged.
4. Every call would create favorites of its own. One call in `App`, handed down to the header and the cards, keeps every part on the same state.
:::
::::

:::assignment
Next, Martina Hostettler wants a page of its own for the favorites and an area that only the team at the counter can see, so in part 6 the app gets a router. Before that, use the [competence grid](../competences/) to check whether you're ready for part 6.
:::
