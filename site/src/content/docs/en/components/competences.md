---
title: Competence grid for part 4
description: What you can do after part 4 and how to check it yourself, plus the state of the app after part 4.
sidebar:
  label: Competence grid
  order: 6
---

This grid helps you judge whether you are ready for part 5. Go through it row by row and solve each check task without looking anything up. If a task comes easily, you have reached the goal. If it doesn't, the link in the last column takes you to the section to read again.

| I can … | Check task | Look it up |
|---|---|---|
| break an interface down into a tree of components | Draw the tree for the page of a thing and state the task of every component in one sentence. | [Breaking down an interface](../breaking-down/#the-tree-of-components) |
| name components and organize their files | Explain why a component shouldn't be called `Card` and which folder `CatalogView.vue` belongs in. | [Breaking down an interface](../breaking-down/#names-and-files) |
| decide which component owns a piece of state | Explain why the favorites belong to `App` and not to the cards. | [Breaking down an interface](../breaking-down/#ownership-of-state) |
| declare and pass props | Give a card a required prop `deposit` of type `Number` and pass it correctly. | [Props](../props/) |
| emit and validate events | Make a card emit `reserve` with its id on a click, and validate the id in the object notation. | [Events and v-model](../events-and-v-model/#validating-events) |
| implement `v-model` on my own components | Build a search field with `defineModel` and bind it with `v-model` in the parent. | [Events and v-model](../events-and-v-model/#v-model-on-your-own-components) |
| pass content with slots | Build a component with a slot that shows a fallback text when it gets no content. | [Slots](../slots/#passing-content) |
| use named and scoped slots | Build a list whose parent shapes the entries through a scoped slot. | [Slots](../slots/#scoped-slots) |
| build a dialog that a screen reader recognizes | Name the attributes by which a screen reader recognizes a dialog and its title. | [Slots](../slots/#a-dialog-with-slots) |
| pass values through the tree with `provide` and `inject` | Provide a value in `App` and receive it three levels down, with no props in between. | [Provide and inject](../provide-and-inject/#provide-and-inject) |
| design components by the rules | Sort five components of the app into presentational and container components. | [Provide and inject](../provide-and-inject/#rules-for-components) |
| move content with `Teleport` | Explain why a dialog inside a card with `transform` and `overflow: hidden` gets clipped, and what `Teleport` changes. | [Provide and inject](../provide-and-inject/#teleport) |

For part 5 you mainly need `ref`, `computed`, props and events, since that part looks at how Vue notices changes.

## Review exercises

These exercises go over part 4 once more. Solve them without an editor and without looking anything up, and only then open the solution.

::::exercise[Find the error]
A click on "Reserve" should tell `App` which thing someone wants to reserve, and the button should be disabled afterwards. Instead, nothing happens. Find the two mistakes.

```vue
<script setup>
const props = defineProps({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  available: { type: Boolean, default: true },
})

function reserve() {
  props.available = false
  this.$emit('reserve', props.id)
}
</script>

<template>
  <h2>{{ name }}</h2>
  <button type="button" :disabled="!available" @click="reserve">Reserve</button>
</template>
```

:::solution[Solution]
1. `props.available = false` changes a prop. Props are read-only, so during development Vue blocks the assignment with a warning, and the button stays enabled. The availability of a thing belongs to the parent, which changes it after the event.
2. `<script setup>` has no `this`, so the call fails with a `TypeError`, and no event reaches `App`. The event has to come from the function that `defineEmits` returns.

```vue
<script setup>
const props = defineProps({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  available: { type: Boolean, default: true },
})

// The card reports the click, the parent owns the availability
const emit = defineEmits(['reserve'])
</script>
```

The button in the template then calls `emit('reserve', id)`, and `App` updates the availability of the thing.
:::
::::

::::exercise[Find the error]
The card expects the prop `id` as a number and `available` as a boolean. The projector should show as on loan, but the card says "Available", and the console reports two warnings. Find the two mistakes.

```vue
<template>
  <ItemCard id="6" name="Projector" available="false" />
</template>
```

:::solution[Solution]
`id` and `available` lack the colon. Without it Vue passes the texts "6" and "false", and any text that isn't empty counts as true. Vue warns about the wrong type of both props.

```vue
<template>
  <ItemCard :id="6" name="Projector" :available="false" />
</template>
```
:::
::::

::::exercise[Predict]
Someone types "saw" into the first field. What do the second field and the paragraph show afterwards?

```vue
<!-- SearchBar.vue -->
<script setup>
const query = defineModel({ type: String, default: '' })
</script>

<template>
  <input v-model="query" aria-label="Search">
</template>

<!-- App.vue -->
<script setup>
import { ref } from 'vue'

import SearchBar from './SearchBar.vue'

const query = ref('tent')
</script>

<template>
  <SearchBar v-model="query" />
  <SearchBar v-model="query" />
  <p>{{ query }}</p>
</template>
```

:::solution[Solution]
Both show "saw". The two `SearchBar` components read and change the same ref `query` in `App`. When someone types into the first field, it reports the text with `update:modelValue`, `App` changes the ref, and Vue passes the new value to the paragraph and, through the prop `modelValue`, to both fields.
:::
::::

::::exercise[Predict]
What do the two boxes show?

```vue
<!-- InfoBox.vue -->
<script setup>
const title = 'Notice from the box'
</script>

<template>
  <section>
    <h2><slot name="title">Notice</slot></h2>
    <slot>No content.</slot>
  </section>
</template>

<!-- App.vue -->
<script setup>
import InfoBox from './InfoBox.vue'

const title = 'Opening hours'
</script>

<template>
  <InfoBox>
    <template #title>{{ title }}</template>
  </InfoBox>
  <InfoBox />
</template>
```

:::solution[Solution]
The first box shows "Opening hours" with "No content." below it. The content of a slot belongs to the parent, so it reads `title` from `App` and not from `InfoBox`. `App` leaves the default slot empty, so its fallback content appears. The second box shows only fallback content, "Notice" and "No content.".
:::
::::

::::exercise[Complete]
`App` owns the favorites as an array of ids. Complete `toggleFavorite` so that a click adds a thing to the favorites or removes it again, and fill in the prop `favorite`, which tells the card whether it is a favorite.

```vue
<script setup>
import { ref } from 'vue'

import ItemCard from './ItemCard.vue'
import { items } from './items.js'

// The ids of the favorite things
const favorites = ref([])

function toggleFavorite(id) {
  // ___
}
</script>

<template>
  <ItemCard
    v-for="item in items"
    :id="item.id"
    :key="item.id"
    :name="item.name"
    :favorite="___"
    @toggle-favorite="toggleFavorite"
  />
</template>
```

:::solution[Solution]
```js
function toggleFavorite(id) {
  favorites.value = favorites.value.includes(id)
    ? favorites.value.filter((entry) => entry !== id)
    : [...favorites.value, id]
}
```

The prop is `:favorite="favorites.includes(item.id)"`. `toggleFavorite` replaces the array with a new one, with or without the id. The card only reports the click and never changes its prop. `App` owns the array and changes it, and Vue then updates the cards.
:::
::::

::::exercise[Complete]
The form sits two levels below `App` and needs the signed-in member. Fill in the gaps so that `App` provides the member read-only and the form gets `null` if no component provides it.

```js
// keys.js
export const memberKey = ___

// App.vue
const member = ref({ number: 'M-117', name: 'Martina Hostettler' })
provide(___, ___)

// ReservationForm.vue, two levels below App
const member = inject(___, ___)
```

:::solution[Solution]
```js
// keys.js
export const memberKey = Symbol('member')

// App.vue
const member = ref({ number: 'M-117', name: 'Martina Hostettler' })
provide(memberKey, readonly(member))

// ReservationForm.vue, two levels below App
const member = inject(memberKey, null)
```

A `Symbol` is unique, so no other `provide` can use the key by accident. `readonly` allows changes only in `App`, and the second argument of `inject` is the default value for the case that no component above provides the member.
:::
::::

::::exercise[Justify]
Sort `ItemCard`, `SearchBar`, `CatalogView`, `ReservationForm` and `App` into presentational and container components, and justify each choice in one sentence.

:::solution[Solution]
Here is one possible answer.

1. `ItemCard` is a presentational component, because it shows a thing from its props and reports clicks with events.
2. `SearchBar` is a presentational component, because it only binds the search text that its `v-model` hands it.
3. `CatalogView` is a container component, because it computes the filtered list from the catalog and passes the event `reserve` on to `App`.
4. `ReservationForm` is a presentational component with state of its own for its fields, and by reporting the finished request with an event it leaves the decision to `ItemView`.
5. `App` is a container component, because it owns the catalog, the favorites, the search text and the category and decides what happens on the events.
:::
::::

::::exercise[Justify]
A volunteer suggests passing the signed-in member to the form with props, the way the things get passed. Explain why `provide` and `inject` fit better here, and name a case in which a prop is clearer.

:::solution[Solution]
Here is one possible answer.

> The form sits below `ItemView`, so with props `ItemView` would have to accept the member and pass it on without needing it. With `provide`, only `App` and the components that read the member know the key, and `readonly` keeps every change in `App`. If only a child needs a value, though, as the card needs the name of a thing from the list, a prop is clearer, because the template shows where the value comes from.
:::
::::

## The app after part 4

The result of Martina Hostettler's assignments in this part is in the folder `case/04-components/en` of the course repo. The app of part 3 is split into components, with the pages in `src/views` and the building blocks in `src/components`. The cards have buttons for reserving and for favorites, a dialog asks for confirmation before a request is recorded, and the test member appears in the header and in the form. The tests in the folder `tests` check the wishes from this part.

```bash
npm install
npm test
```

To run the app, start the small server in one terminal and Vite in a second one, as before.

```bash
npm run server
npm run dev
```

If you didn't finish everything in part 4, start part 5 from this state.
