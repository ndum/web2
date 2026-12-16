---
title: Reactivity in detail
description: How Vue tracks dependencies and triggers effects, bugs caused by copied and replaced values, toRef and toRefs, shallowRef with triggerRef, and nextTick.
sidebar:
  order: 1
---

:::assignment
The volunteer reworked the header of the app, and since then the favorites counter has been stuck at the number it showed when the page loaded. Martina Hostettler reports the bug from the counter.

> I mark three things as favorites, and the header still says "0 favorites".

While tracking it down, the volunteer finds two more places where the app has lost touch with its own state. The acceptance criteria for the fix:

1. The counter in the header follows every change to the favorites.
2. "Reset the filter" empties the search field and the category, and searching still works afterwards.
3. A thing that comes back shows up as available right away, even though Vue no longer watches every field of the catalog.
:::

:::goals
After this chapter you can

- explain how Vue tracks the dependencies between reactive values and effects,
- make the dependencies of a component visible with `onRenderTracked` and `onRenderTriggered`,
- find bugs where a value gets copied or a reactive object gets replaced,
- keep single fields connected with `toRef` and `toRefs`,
- use `shallowRef` and `triggerRef` for large data,
- wait for the updated page with `nextTick`.
:::

## Effects and dependencies

Part 3 showed that Vue renders a component again as soon as a ref changes that its template reads. A function that Vue runs while recording what it reads is called an effect. While an effect runs, Vue notes each reactive value it reads, a step named `track`. When one of those values changes later, Vue runs every effect that read it once more, and this second step is `trigger`.

To notice reads and writes at all, Vue relies on proxies. A proxy is a JavaScript object that wraps another object and intercepts every access to its fields. `reactive` hands you such a proxy, and a ref intercepts reads and writes of its `.value`. The deep dive [Proxies and getters](../../javascript/proxies/) in part 1 builds a miniature version of the same idea.

A single component contains several effects. The render function, which the compiler generates from the template, is one. Each computed value is another, and the watchers of the [next chapter](../watchers/) work the same way.

![Tracking dependencies and triggering effects. Four cards in a row, the ref favorites, the computed value favoriteCount, the render function of AppHeader and the page with the text 3 favorites. Arrows above the row show who reads whom. The render function reads favoriteCount, favoriteCount reads favorites, and Vue remembers each of these dependencies. Arrows below the row show what the change favorites.value.push(3) triggers. Vue marks favoriteCount as stale, runs the render function again, and the page shows the new value.](../../../../assets/figures/en/p5c1-dependencies.svg)

The figure follows the favorites counter. The render function of `AppHeader` reads the computed value `favoriteCount`, which reads the ref `favorites`, and Vue keeps track of both links. When `push` adds a favorite, Vue marks `favoriteCount` as stale and runs the render function again. While rendering, the function asks `favoriteCount` for its value, the computed value recalculates, and the page shows the new number.

## Making dependencies visible

Two debugging hooks show which values a component reads while it renders. `onRenderTracked` reports every value the render function reads, and `onRenderTriggered` reports every change that makes it run again. Both [only work in development](https://vuejs.org/api/composition-api-lifecycle.html#onrendertracked) and stay silent in the built app. Read the example, open the console of the playground and then click both buttons.

::playground{dir="examples/05-reactivity/render-tracking"}

The first render prints two lines, because the template reads `value` of the ref `favorites` and then `length` of the array inside it. "Save the raclette oven" reports `triggered add 2`, since `push` added an element at index 2. The two reading lines then appear once more, because Vue collects the dependencies again on every run. "Change the search text" prints nothing at all. The template never reads `query`, so rendering doesn't depend on it.

## Copied values

The bug in the header goes back to a line the volunteer wrote during the rework. It counts the favorites once and keeps the result in a constant.

```js
const count = props.favorites.length
```

This line runs exactly once, when the component is created. It reads `props.favorites` outside of any effect, so Vue records nothing, and `count` remains an ordinary number that the template keeps reading. The example puts such a copy next to a computed value.

::playground{dir="examples/05-reactivity/lost-connection"}

After two clicks, the copy still says 2 while the computed value says 4. A computed value is an effect. Vue runs its function, notes what it reads and recalculates after a change. Any line at the top level of `<script setup>` that reads a reactive value and keeps the result falls into the same trap, `const name = props.item.name` for example.

## Replaced objects

The second bug sits behind the button "Reset the filter". The filter is a reactive object, and to reset it the volunteer replaces it with a fresh one.

```js
let filter = reactive({ query: '', category: '' })

function resetFilter() {
  filter = reactive({ query: '', category: '' })
}
```

The template and the computed list read their fields from the old proxy, and Vue only notices access to that proxy. The variable `filter` is plain JavaScript, so assigning a new object to it runs no effect. The fields keep showing the old text, and since the search field writes into the new object from now on, the list never follows the search again.

A reactive object should therefore keep its identity while its fields change. `Object.assign` writes several fields in one go.

```js
const filter = reactive({ query: '', category: '' })

function resetFilter() {
  Object.assign(filter, { query: '', category: '' })
}
```

Declaring `reactive` with `const` makes JavaScript reject any new assignment, which turns the mistake into an error. A ref behaves differently, because a new value for `.value` is allowed. The ref intercepts that write, and Vue runs every effect that read `.value`.

## Single fields with toRef and toRefs

Destructuring copies values too, as you saw in part 3. If you need one field as a variable of its own, `toRef(filters, 'category')` gives you a ref that reads and writes that very field of the object. `toRefs` does the same for all fields at once, and its result can be destructured without losing anything.

::playground{dir="examples/05-reactivity/to-refs"}

After both clicks, the copy of `query` still holds an empty string, while the ref for `category` shows "Tools". `toRefs` mostly pays off when a function returns a reactive object and the caller wants to take it apart, a case the chapter [Composables](../composables/) comes back to.

## Large data with shallowRef

When a ref holds an array of objects, the objects inside become reactive too as soon as someone reads them, and every field access then goes through a proxy that records dependencies. This overhead becomes noticeable with large, nested arrays, once a single render [reads more than 100,000 fields](https://vuejs.org/guide/best-practices/performance.html#reduce-reactivity-overhead-for-large-immutable-structures). `shallowRef` is made for such data. It tracks `.value` alone and leaves whatever it holds as plain objects.

::playground{dir="examples/05-reactivity/shallow-ref"}

"Add inside the array" does change the array, but the list stays the same, because `push` gives `.value` no new value. "Replace the array" does, and the list then shows every entry, the one added by `push` included. After a change inside, `triggerRef` runs the effects by hand. The template would receive `items` already unwrapped, so the example calls `triggerRef` from a function in the script. A forgotten `triggerRef` fails silently, though. It's safer to treat the data in a `shallowRef` as immutable and build a new array for every change, the way "Replace the array" does.

## Waiting for the DOM with nextTick

Vue doesn't update the page after each single change. It collects the effects that were triggered and runs them together once the current code has finished, so a function that changes three refs makes the component render [once instead of three times](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#dom-update-timing). Code that needs the updated page after a change waits for it with `await nextTick()`.

::playground{dir="examples/05-reactivity/next-tick"}

After a click, the log reads "before nextTick 0, after nextTick 1". Right after `count.value++`, the paragraph still holds the old number, and only after `await nextTick()` has Vue rendered. You rarely need this, for example to focus an element that the change has just created. The chapter [Lifecycle and template refs](../lifecycle/) shows such a case.

## In code

Each question changes one of the examples above. Before you try it, work out which effects Vue will run again.

1. In the debugging example, add a paragraph with `{{ query }}` to the template. What does the console report now when you click "Change the search text"?
2. In the example with the copy, turn `copiedCount` into a function that returns the length and call it in the template. What does the line show after two clicks, and why?
3. In the `toRefs` example, get `query` from `toRefs(filters)` as well. What does "Copy of query" show after a click on "Set the search text"?
4. In the example with `shallowRef`, replace the call with `ref`. What changes for the button "Add inside the array"?
5. In the `nextTick` example, increase the counter three times in a row with `count.value++` inside `add`. What does the log say afterwards?

:::solution[Answers]
1. First `triggered set value`, then the reading lines, now with an extra `read get value` for `query`. Since the template reads `query`, rendering depends on it, and the change runs the render function again.
2. It shows 4. The render function calls the function on every run and reads `state.favorites.length` itself, so Vue records the dependency.
3. It shows `"saw"`. The ref from `toRefs` reads the field of the object anew on every access and copies nothing.
4. The ladder shows up in the list right away. `ref` makes the array deeply reactive, and `push` runs the render function.
5. The log reads "before nextTick 0, after nextTick 3". Vue collects the three changes and renders once with the last value.
:::

## Exercises

In the exercises you fix the three bugs from the assignment in a practice version of the app. You'll find the project in the course repo in the folder `exercises/05-reactivity/reactivity/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
The counter in the header stays at "0 favorites", even when you mark favorites. Find the line in `src/components/AppHeader.vue` that copies the value and turn the text into a computed value. The header then shows "1 favorite" or "2 favorites".

:::solution[Solution]
::code{file="exercises/05-reactivity/reactivity/solution/{lang}/src/components/AppHeader.vue" lines="1-11"}

`computed` reads `props.favorites` on every run and records the dependency. When `App` changes the favorites, `AppHeader` receives a new array as a prop, and Vue recalculates the text. A function called from the template would work as well, since the render function is an effect itself.
:::
::::

::::exercise[Going further]
After "Reset the filter", the search text and the category stay where they were, and the list no longer follows the search. Fix `resetFilter` in `src/App.vue` so that it keeps the reactive object.

:::solution[Solution]
::code{file="exercises/05-reactivity/reactivity/solution/{lang}/src/App.vue" lines="14-15"}

::code{file="exercises/05-reactivity/reactivity/solution/{lang}/src/App.vue" lines="37-40"}

`Object.assign` writes both fields into the existing object, and each of these changes runs the effects that read the field. Two assignments to `filter.query` and `filter.category` would do the same. Once the object is declared with `const`, the old line fails at once, because nothing new can be assigned to a constant.
:::
::::

::::exercise[Challenge]
The catalog only ever changes as a whole, when a thing comes back. Put `catalog` in `src/App.vue` into a `shallowRef`. The button "Returned" stops working after that. Get it going again without switching back to `ref`. Afterwards the thing shows up as available, its button disappears, and the line above the list says "50 of 60 things are in".

:::solution[Solution]
::code{file="exercises/05-reactivity/reactivity/solution/{lang}/src/App.vue" lines="8-9"}

::code{file="exercises/05-reactivity/reactivity/solution/{lang}/src/App.vue" lines="42-45"}

`map` returns a new array in which the returned thing is a copy with `availableFrom: null`. Assigning it to `.value` runs the effects of the `shallowRef`, so Vue renders the card again and recalculates the number above the list. Copying with `...item` leaves the object from the data untouched. Calling `triggerRef(catalog)` after a change inside passes the tests as well, but it only works as long as nobody forgets the call.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A value stays at what it was when the page loaded. | Look for a line at the top level of `<script setup>` that reads a reactive value and keeps the result, and turn it into `computed`. |
| After a new object is assigned to a variable holding `reactive`, the page stops reacting. | Keep the object and change its fields, for example with `Object.assign`, and always declare `reactive` with `const`. |
| Fields destructured from a reactive object don't follow it. | Call `toRefs` before destructuring, or use `toRef` for a single field. |
| A change inside a `shallowRef` doesn't appear on the page. | Give `.value` a new object or array, or call `triggerRef` after the change. |
| Code right after a change still finds the old state in the DOM. | Call `await nextTick()` before reading the DOM. |
| `onRenderTracked` reports nothing in the built app. | The debugging hooks only work in development. |
| An AI assistant forces a new render with `$forceUpdate` or a changing `key`. | Look for the cause, usually a copied value or a replaced object. A reactive value never needs a forced render. |

## Self-check

::::selfcheck
1. What does Vue record while an effect runs, and what does it do when something changes?
2. Why doesn't `const count = props.favorites.length` follow the favorites?
3. Why does a new assignment to a variable holding `reactive` trigger nothing, while one to `.value` of a ref does?
4. When does `shallowRef` pay off, and what do you have to keep in mind when changing its data?
5. What is `nextTick` for?

:::solution[Answers]
1. Which reactive values the effect reads. When one of them changes, Vue runs the effects that read it again.
2. The line runs once when the component is created, outside of any effect. From then on, `count` is a plain number.
3. Vue tracks access to the proxy of a reactive object and to `.value` of a ref. A variable is neither, so nobody notices the new assignment.
4. For large data that only changes as a whole. A change needs a new value for `.value`, or a call to `triggerRef` afterwards.
5. To wait until Vue has written the collected changes to the DOM.
:::
::::

:::assignment
The wish from part 4 is still waiting at the counter. After a reload, the app should still know the last search. For that it has to write to the browser's storage on every change, which is a job for a watcher in the [next chapter](../watchers/).
:::
