---
title: Competence grid for part 5
description: What you can do after part 5 and how to check it yourself, plus the state of the app after part 5.
sidebar:
  label: Competence grid
  order: 5
---

Use this grid to judge whether you're ready for part 6. Go through the rows one by one and solve each check task without looking anything up. If a task comes easily, you've reached the goal, and if it doesn't, the link in the last column takes you to the right section.

| I can … | Check task | Look it up |
|---|---|---|
| explain how Vue tracks dependencies | Use a computed value to explain what `track` and `trigger` do. | [Reactivity in detail](../in-detail/#effects-and-dependencies) |
| make the dependencies of a component visible | Have a component report with `onRenderTriggered` which change makes it render again. | [Reactivity in detail](../in-detail/#making-dependencies-visible) |
| find bugs caused by copied values | Find the bug in `const total = props.items.length` and fix it. | [Reactivity in detail](../in-detail/#copied-values) |
| reset a reactive object without losing the connection | Reset a three-field object created with `reactive` in a single line. | [Reactivity in detail](../in-detail/#replaced-objects) |
| use `toRef` and `toRefs` | Take a reactive object apart so that the variables keep following it. | [Reactivity in detail](../in-detail/#single-fields-with-toref-and-torefs) |
| use `shallowRef` and `triggerRef` | Explain why `push` on an array inside a `shallowRef` leaves the page unchanged, and name two fixes. | [Reactivity in detail](../in-detail/#large-data-with-shallowref) |
| wait for the DOM with `nextTick` | Explain why an element still shows the old text right after a change. | [Reactivity in detail](../in-detail/#waiting-for-the-dom-with-nexttick) |
| implement side effects with `watch` | Save the chosen category to the browser's storage on every change. | [Watchers](../watchers/#side-effects) |
| choose sources and options of `watch` | Watch a single field of a reactive object and have the watcher run right on start. | [Watchers](../watchers/#sources) |
| clean up with `onWatcherCleanup` | Build a search that only filters after a 300-millisecond pause. | [Watchers](../watchers/#cleaning-up-with-onwatchercleanup) |
| choose between `computed`, `watch` and `watchEffect` | Match the number of hits, the title of the tab and a click on "Reserve" with the right tool. | [Watchers](../watchers/#choosing-between-computed-and-watch) |
| use the lifecycle hooks | Name the hooks in order and the one in which a timer starts. | [Lifecycle and template refs](../lifecycle/#the-lifecycle) |
| reach elements with `useTemplateRef` | Focus a field as soon as its component appears. | [Lifecycle and template refs](../lifecycle/#template-refs-with-usetemplateref) |
| clean up listeners and timers | Build a clock that stops logging once it's removed. | [Lifecycle and template refs](../lifecycle/#listeners-and-timers) |
| guide the focus in a dialog | State the rules for the focus when a dialog opens and when it closes. | [Lifecycle and template refs](../lifecycle/#focus-in-a-dialog) |
| move stateful logic into a composable | Turn a counter that the browser remembers into a composable. | [Composables](../composables/#moving-stateful-logic-out) |
| apply the rules for composables | Explain why `useSearch` returns an object of refs instead of a `reactive` object. | [Composables](../composables/#rules-for-composables) |
| accept arguments with `toValue` | Make a composable accept a search text as a ref, as a function or as a string. | [Composables](../composables/#flexible-arguments-with-tovalue) |

Part 6 mostly builds on components with props and events, on `watch` and on the lifecycle hooks. The router shows the pages of the app as components, and those pages react to parts of the address.

## Review exercises

These exercises review part 5. Solve them without an editor and without looking anything up before you open the solution.

::::exercise[Predict]
What does the paragraph show after a click on "Fill in"?

```vue
<script setup>
import { reactive, toRefs } from 'vue'

const filters = reactive({ query: '', category: '' })
const { query } = filters
const { category } = toRefs(filters)

function fill() {
  filters.query = 'tent'
  category.value = 'Camping'
}
</script>

<template>
  <button type="button" @click="fill">Fill in</button>
  <p>{{ query }} | {{ category }} | {{ filters.category }}</p>
</template>
```

:::solution[Solution]
Nothing comes before the first bar, then "Camping" appears twice. Destructuring copied the empty string of that moment into `query`, so it no longer follows the object. `category` is a ref from `toRefs` that writes into the field of the object, which is why `category` and `filters.category` show the same value.
:::
::::

::::exercise[Find the error]
The component shows how many things match the search. When the parent loads more things, the number after "of" doesn't change. After "Reset", the search text stays in the field, and the number of hits stops following what you type. Find the two mistakes and fix them.

```vue
<script setup>
import { computed, reactive } from 'vue'

const props = defineProps({ items: { type: Array, required: true } })

let filter = reactive({ query: '' })
const total = props.items.length
const hits = computed(() => props.items.filter((item) => item.name.toLowerCase().includes(filter.query)).length)

function reset() {
  filter = reactive({ query: '' })
}
</script>

<template>
  <input v-model="filter.query" aria-label="Search">
  <button type="button" @click="reset">Reset</button>
  <p>{{ hits }} of {{ total }} things</p>
</template>
```

:::solution[Solution]
`total` copies the length once, when the component is created, and stops following the prop after that. `reset` replaces the reactive object whose fields the template and `hits` have read, and Vue doesn't notice a new assignment to the variable. With a computed value for `total` and an object that stays the same, the number, the field and the hits follow again.

```js
const filter = reactive({ query: '' })
const total = computed(() => props.items.length)

function reset() {
  filter.query = ''
}
```
:::
::::

::::exercise[Predict]
What appears in the console, and in which order?

```js
import { nextTick, ref, watch, watchEffect } from 'vue'

const query = ref('')
const category = ref('')

watch(query, (now, before) => console.log('watch', JSON.stringify(before), JSON.stringify(now)))
watchEffect(() => {
  if (query.value !== '') console.log('effect', query.value, category.value)
})

category.value = 'Garden'
await nextTick()
query.value = 'shears'
await nextTick()
category.value = 'Tools'
await nextTick()
```

:::solution[Solution]
```text
watch "" "shears"
effect shears Garden
effect shears Tools
```

`watchEffect` runs right away but only reads `query`, because the condition isn't met. So the new category "Garden" doesn't run it, and `watch` only observes `query` anyway. With "shears" both of them report, and from this run on the effect reads `category` as well, which is why it reports again for "Tools".
:::
::::

::::exercise[Complete]
`settledQuery` should only follow the search field once nothing has been typed for 300 milliseconds. Add the missing line to the watcher.

```js
import { onWatcherCleanup, ref, watch } from 'vue'

const query = ref('')
const settledQuery = ref('')

watch(query, (text) => {
  const timer = setTimeout(() => {
    settledQuery.value = text
  }, 300)
  ______________________________
})
```

:::solution[Solution]
```js
  onWatcherCleanup(() => clearTimeout(timer))
```

Vue calls this function before the watcher runs for the next letter, which cancels the timer of the previous letter. Without the line, every timer runs out, and `settledQuery` jumps through all the intermediate states.
:::
::::

::::exercise[Justify]
The list of the running case filters by `settledQuery`, which a watcher sets 300 milliseconds after the last keystroke. Otherwise, the [chapter on watchers](../watchers/) advises computing a value that derives from other values with `computed`. Justify the exception.

:::solution[Solution]
A computed value only depends on reactive values and recalculates as soon as one of them changes. It can't wait. `settledQuery` also depends on time, though, since it should only change once nobody has typed for a while. Starting a timer and canceling it on the next keystroke is a side effect, and that's what watchers with `onWatcherCleanup` are for. Whatever derives from `settledQuery` afterwards, such as the number of hits, stays a computed value.
:::
::::

::::exercise[Predict]
`App` shows `ItemList` with `v-if` and removes it again later. In which order do the messages appear on mounting and on removal?

`ItemList.vue` with a card as its child:

```vue
<script setup>
import { onBeforeUnmount, onMounted, onUnmounted } from 'vue'

import ItemCard from './ItemCard.vue'

console.log('ItemList setup')
onMounted(() => console.log('ItemList onMounted'))
onBeforeUnmount(() => console.log('ItemList onBeforeUnmount'))
onUnmounted(() => console.log('ItemList onUnmounted'))
</script>

<template>
  <ItemCard />
</template>
```

`ItemCard.vue`:

```vue
<script setup>
import { onBeforeUnmount, onMounted, onUnmounted } from 'vue'

console.log('ItemCard setup')
onMounted(() => console.log('ItemCard onMounted'))
onBeforeUnmount(() => console.log('ItemCard onBeforeUnmount'))
onUnmounted(() => console.log('ItemCard onUnmounted'))
</script>

<template>
  <p>Card</p>
</template>
```

:::solution[Solution]
On mounting, "ItemList setup", "ItemCard setup", "ItemCard onMounted" and "ItemList onMounted" appear. On removal, "ItemList onBeforeUnmount", "ItemCard onBeforeUnmount", "ItemCard onUnmounted" and "ItemList onUnmounted" appear.

Vue sets up the parent first and its children after it. A component only counts as mounted once its children are mounted, so the list's `onMounted` comes last. On removal, the list reports first with `onBeforeUnmount`, but its `onUnmounted` only runs once the card is gone as well.
:::
::::

::::exercise[Predict]
The function `read` checks a stored entry like the composable `useLocalStorage`, but it receives the stored text instead of the key. What does the program print?

::code{file="examples/05-reactivity/review/{lang}/read-entry.mjs" run="false"}

:::solution[Solution]
```text
""
"tent"
""
""
[1,6]
{"id":6}
```

Without an entry, the initial value applies. `"tent"` in quotes is valid JSON for a string. Without the quotes, `JSON.parse` fails, and `catch` returns the initial value. `123` becomes a number whose type doesn't match the empty string. The last line shows the limit of the check with `typeof`, because an object has the type `object` just like an array.
:::
::::

::::exercise[Find the error]
A click on "Save the projector" doesn't change the number of favorites. After a reload, though, the projector is marked. Find the mistake and fix it.

```vue
<script setup>
import { useFavorites } from '@/composables/useFavorites.js'

const { count, isFavorite } = useFavorites()

function onToggle(id) {
  const { toggle } = useFavorites()
  toggle(id)
}
</script>

<template>
  <p>{{ count }} favorites</p>
  <button type="button" :aria-pressed="isFavorite(6)" @click="onToggle(6)">Save the projector</button>
</template>
```

:::solution[Solution]
`onToggle` calls `useFavorites` again on every click. Every call creates a ref of its own, and `toggle` only changes the ref of this new call. Its watcher writes to the storage, so everything is right after a reload, but `count` and `isFavorite` belong to the first call and don't change. On top of that, the watcher from the click belongs to no component and keeps running. A composable is therefore called once, synchronously, in `<script setup>`.

```js
const { count, isFavorite, toggle } = useFavorites()
```

The button then calls `toggle(6)` directly.
:::
::::

## The app after part 5

The result of Martina Hostettler's assignments in this part is in the course repo, in the folder `case/05-reactivity/en`. The app remembers the search text, the category and the favorites through the composables in `src/composables`, and the list follows the search field after a short pause. The catalog opens with the focus in the search field, and the dialog closes with Escape and guides the focus in and back out. `App` now registers the listener for the address in `onMounted` and removes it in `onUnmounted`. The tests in the folder `tests` check the wishes of this part.

```bash
npm install
npm test
```

Run the app as before, with the small server in one terminal and Vite in a second.

```bash
npm run server
npm run dev
```

If you didn't get through all of part 5, start part 6 from this state.
