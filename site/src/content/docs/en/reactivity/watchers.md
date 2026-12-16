---
title: Watchers
description: Reacting to changes with watch and watchEffect, sources, immediate, deep and once, cleaning up with onWatcherCleanup, timing with flush, and choosing between computed and watch.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler brings back the wish from the end of part 4.

> As a member, I want the app to keep my last search, so that I can carry on searching after a reload.

While testing, the volunteer noticed something else. The list recalculates on every keystroke and jumps back and forth before a word is finished. The acceptance criteria:

1. The app stores the search text in the browser under the key `lorraine-commons-search` and puts it back into the search field on start.
2. The list only follows the search field once nobody has typed for 300 milliseconds.
:::

:::goals
After this chapter you can

- explain when a change calls for a side effect,
- react to refs, functions and several sources with `watch`,
- use the options `immediate`, `deep` and `once`,
- clean up timers and outdated answers with `onWatcherCleanup`,
- control when a watcher runs with `flush`,
- choose between `computed`, `watch` and `watchEffect`.
:::

## Side effects

A computed value should do nothing but compute. Some changes, though, have to reach beyond the component, into the browser's storage, into the title of the tab or to the server. Such effects are called side effects, and `watch` handles them. It observes a source and calls a function whenever that source changes.

::playground{dir="examples/05-reactivity/watch-title"}

The watcher observes the ref `query`. Its function receives the new value, plus the old one as a second argument, and sets the title. By default the function only runs after the first change, so `immediate: true` makes it run once right away and gets the title right from the start. The playground shows its preview in a frame of its own, which leaves the title of your tab alone, so a paragraph displays the value instead. In an app, the same code sets the title in the tab.

## The browser's storage

The search text from the assignment needs a place that survives a reload. The browser offers [`localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) for this, a store of entries that each pair a key with a string. `setItem` writes an entry, and `getItem` reads it back or returns `null` while the key doesn't exist.

```js
localStorage.setItem('lorraine-commons-search', 'tent')
localStorage.getItem('lorraine-commons-search') // 'tent'
localStorage.getItem('lorraine-commons-sort') // null
```

Only strings go into `localStorage`, so a number comes back as a string. The storage belongs to the origin of the page, meaning the combination of protocol, host and port, and it outlives closing the browser. Every project you run on `localhost:5173` therefore sees the same entries. In the browser's DevTools you'll find them under "Application" and "Local Storage". A watcher on the search text writes each change there, and on start the app reads the entry back with `getItem`. [Chapter 7.4](../../state/persistence/) returns to the storage and shows what must never go into it.

## Sources

A source can be a ref, a computed value, a reactive object, a function that reads values, or an array of these. To observe a single field, pass a function such as `() => filters.value.category`. Writing just `filters.value.category` hands `watch` the string of that moment, and Vue answers with the warning `Invalid watch source`.

With several sources in an array, the function receives the new values in the same order.

```js
watch([query, category], ([text, name]) => {
  console.log(text, name)
})
```

## Options

An options object as the third argument controls when and how often a watcher runs.

| Option | Effect |
|---|---|
| `immediate: true` | calls the function once when the watcher is created, not only after the first change |
| `deep: true` | also reports changes inside an object that a ref holds |
| `once: true` | stops the watcher after its first call |
| `flush: 'post'` | calls the function only after Vue has updated the DOM |
| `flush: 'sync'` | calls the function on every single change, without batching |

The example sets up three watchers. The first follows only the category through a function, the second the whole object with `deep`, and the third the search with `once`.

::playground{dir="examples/05-reactivity/watch-sources"}

The first letter you type prints "filters, deep" and "first search". Every further letter prints only "filters, deep", because `once` has already stopped the third watcher. Picking a category makes the first watcher report the old and the new value.

`filters` is a ref holding an object, and while you type, `.value` keeps pointing to that same object. Without `deep: true`, the watcher would only react when `.value` receives a new object. A reactive object as the source is different, since `watch` then observes all of its fields on its own.

## Cleaning up with onWatcherCleanup

The list should follow the search field only after a pause. A watcher on `query` therefore starts a timer on every keystroke, and if the next keystroke comes before the timer runs out, the old timer must not fire anymore. `onWatcherCleanup` from Vue 3.5 registers a function that Vue calls before the watcher runs again, and also when the watcher stops because its component goes away.

::playground{dir="examples/05-reactivity/watch-cleanup"}

Type a word quickly. The first line follows every letter, while the second waits until you have stopped typing for 300 milliseconds. Each run of the watcher first cancels the timer of the run before it, so in the end only the timer of the last letter runs out. This technique is called debouncing.

The call to `onWatcherCleanup` has to happen [in the synchronous part of the function](https://vuejs.org/guide/essentials/watchers.html#side-effect-cleanup). After an `await`, Vue warns that it can't find an active watcher, so in an `async` function the call goes before the first `await`. The same tool helps with server answers that arrive out of order, as the challenge shows.

## Timing with flush

Vue doesn't call a watcher at the very moment of a change. It collects the changes first, just as it does for rendering. By default a watcher runs after its parent component has updated and before its own component does, so if it reads the DOM of its component, it still sees the old state. With `flush: 'post'` it waits until Vue has updated the DOM.

```js
watch(
  query,
  () => {
    // Vue has updated the DOM, the list already shows the new hits
  },
  { flush: 'post' },
)
```

`flush: 'sync'` calls the watcher immediately on each change, with no batching at all. When code changes an array several times in a row, such a watcher runs for every one of those changes, so [`sync` only suits simple values](https://vuejs.org/guide/essentials/watchers.html#sync-watchers) such as a boolean.

## Automatic dependencies with watchEffect

`watchEffect` needs no source. Its function runs right away and then again whenever a value changes that it read during its last run. That makes it an effect, just like the render function of the [last chapter](../in-detail/).

::playground{dir="examples/05-reactivity/watch-effect"}

On start, the console shows one line with two empty values, and after that a line for every change to the search field or the category. `watchEffect` is shorter when the code reads many values. `watch` shows plainly what the code reacts to, passes the old value along and runs only when the source really changes. Most examples in this course use `watch`.

Vue stops a watcher together with its component when you create it directly in `<script setup>`. A watcher created later in an asynchronous callback, inside `setTimeout` for example, belongs to no component and stays alive. Both `watch` and `watchEffect` return a function that stops such a watcher by hand.

## Choosing between computed and watch

![computed or watch. A decision tree with two questions as cards. If a value is derived from other values, such as the number of hits, then computed. Otherwise, if a change should trigger something outside the component, such as saving, a new title for the tab or fetching from the server, then watch or watchEffect. If the code only reacts to an action, such as a click, then an event handler.](../../../../assets/figures/en/p5c2-computed-or-watch.svg)

The figure reduces the choice to two questions. A watcher that derives a value from other refs and writes it into a ref of its own is almost always a computed value in disguise, and it can fall out of step, for example by missing the initial value when `immediate` is missing. The pause in the search is an exception. The ref that the list filters by depends on the search text and on time, and `computed` can't observe time.

## In code

Each question takes an option or a line away from one of the examples. Write down when the watcher's function will run afterwards, then try it.

1. In the title example, remove `immediate: true`. What does the paragraph show on start, and when does it change?
2. In the example with the sources, replace the function `() => filters.value.category` with `filters.value.category`. What does the console report, and what happens when you pick a new category?
3. In the cleanup example, remove the line with `onWatcherCleanup` and quickly type "tent". What does the second line show, one value after the other?
4. In the `watchEffect` example, wrap the line with `console.log` in the condition `if (query.value !== '')`. Does the effect report a new category while the search field is empty? And afterwards?

:::solution[Answers]
1. On start, nothing follows "Title of the tab". The first letter is what calls the function, and then the paragraph shows something like "t · Lorraine Commons".
2. Vue warns with `Invalid watch source`, because `watch` receives the empty string of that moment. A new category is then reported only by the watcher with `deep`, while the first one stays silent.
3. The second line shows "t", "te", "ten" and "tent", one after the other, each 300 milliseconds after its letter. Without the cleanup every timer runs out, and the second line jumps through all the intermediate states.
4. While the search field is empty, the effect stays silent when the category changes, because it didn't read `category` during its last run. As soon as the search field holds something, it reads both values and reports every change of the category.
:::

## Exercises

In the exercises you build the search from the assignment, one that remembers its text and waits for a pause. You'll find the project in the course repo in the folder `exercises/05-reactivity/watch/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Store the search text on every change with `localStorage.setItem` under the key `lorraine-commons-search`. On start, the app reads the text with `localStorage.getItem` and puts it into the search field. Without a stored text, the field stays empty.

:::solution[Solution]
::code{file="exercises/05-reactivity/watch/solution/{lang}/src/App.vue" lines="7-15"}

`getItem` returns `null` as long as the key doesn't exist, and `?? ''` turns that into an empty string. The search text already is a string, so the watcher stores it as it is.
:::
::::

::::exercise[Going further]
The list should only follow the search field once nothing has been typed for 300 milliseconds. Create a second ref `settledQuery` that the list filters by, and set it in a watcher with `setTimeout`. Each keystroke cancels the timer of the one before. A stored search text applies right away on start.

:::solution[Solution]
::code{file="exercises/05-reactivity/watch/solution/{lang}/src/App.vue" lines="17-31"}

Starting with `ref(query.value)` lets a stored search apply on start without waiting. `onWatcherCleanup` cancels the timer before the watcher runs for the next letter. Without that line, every timer fires, and the list runs through all the intermediate states one after another.
:::
::::

::::exercise[Challenge]
In the box "In right now?" you pick a thing, and the app asks `checkAvailability` from `src/availability.js` whether it's in at the moment. The function stands in for the association's server and answers sometimes quickly, sometimes slowly. Pick two things in quick succession, and the app sometimes shows the answer for the first one. Make sure that only the answer for the thing picked last counts.

:::solution[Solution]
::code{file="exercises/05-reactivity/watch/solution/{lang}/src/App.vue" lines="33-50"}

Every run of the watcher gets an `outdated` flag of its own. When someone picks another thing before the answer arrives, Vue calls the cleanup function of the old run and sets its `outdated` to `true`, so the late answer ends that run without changing anything. `onWatcherCleanup` comes before the `await`, because after it Vue would no longer find an active watcher. With a real request made with `fetch`, an `AbortController` could even cancel the old request.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `watch(filters.category, …)` reports `Invalid watch source`. | Observe the field through a function, `watch(() => filters.category, …)`. |
| A watcher on a ref holding an object ignores changes inside it. | Pass `deep: true`, or observe the field through a function. |
| A value only turns right after the first change instead of on start. | Create the watcher with `immediate: true`. |
| After fast typing, every timer fires, and the list jumps through all intermediate states. | Cancel the timer with `onWatcherCleanup`. |
| Vue warns that `onWatcherCleanup()` finds no active watcher. | Move the call before the first `await`. |
| A watcher computes a value and writes it into a ref of its own. | Use `computed`, unless the value depends on time, like the pause in the search. |
| An AI assistant writes `this.$watch` or a `watch` option inside an object. | That's the Options API. In `<script setup>` you import `watch` from `vue`. |

## Self-check

::::selfcheck
1. What is a side effect, and why doesn't it belong in `computed`?
2. Which sources does `watch` accept?
3. When does Vue call the function you register with `onWatcherCleanup`?
4. How do `watch` and `watchEffect` differ?

:::solution[Answers]
1. An effect outside the component, such as an entry in the browser's storage. A computed value should only derive a result from its dependencies, and Vue itself decides when and how often to compute it.
2. A ref or a computed value, a reactive object, a function that reads values, or an array of such sources.
3. Before the watcher runs the next time, and when it stops, for example because its component goes away.
4. `watch` only reacts to the given source, runs only after a change and passes the old value along. `watchEffect` runs right away and reacts to everything its function reads.
:::
::::

:::assignment
In the [next chapter](../lifecycle/), the app puts the focus into the search field and closes its dialog with Escape, so the volunteers at the counter don't have to reach for the mouse.
:::
