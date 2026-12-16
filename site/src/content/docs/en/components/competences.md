---
title: Competence grid for part 4
description: What you can do after part 4 and how to check it yourself, plus the state of the app after part 4.
sidebar:
  label: Competence grid
  order: 6
---

Use this grid to judge whether you are ready for part 5. Read each row and solve the check task next to it without looking anything up. If it feels easy, you have reached the goal. If not, the link in the last column takes you to the right place.

| I can … | Check task | Look it up |
|---|---|---|
| break an interface down into a tree of components | Draw the tree for the page of a thing and state the task of every component in one sentence. | [Breaking down an interface](../breaking-down/#the-tree-of-components) |
| name and file components well | Explain why a component shouldn't be called `Card` and which folder `CatalogView.vue` belongs in. | [Breaking down an interface](../breaking-down/#names-and-files) |
| decide which component owns a piece of state | Explain why the favorites belong to `App` and not to the cards. | [Breaking down an interface](../breaking-down/#the-place-for-state) |
| declare and pass props | Give a card a required prop `deposit` of type `Number` and pass it correctly. | [Props](../props/) |
| emit and check events | Let a card emit `reserve` with the id on a click and check the id in the object notation. | [Events and v-model](../events-and-v-model/#checking-events) |
| implement `v-model` on my own components | Build a search field with `defineModel` and bind it with `v-model` in the parent. | [Events and v-model](../events-and-v-model/#v-model-on-your-own-components) |
| pass content with slots | Build a component with a slot that shows a fallback text without content. | [Slots](../slots/#passing-content) |
| use named and scoped slots | Let a list have its entries shaped by the parent through a scoped slot. | [Slots](../slots/#scoped-slots) |
| build a dialog that a screen reader recognizes | Name the attributes by which a screen reader recognizes a dialog and its title. | [Slots](../slots/#a-dialog-with-slots) |
| pass values through the tree with `provide` and `inject` | Provide a value in `App` and get it three levels down without props in between. | [Provide and inject](../provide-and-inject/#provide-and-inject) |
| design components by the rules | Sort five components of the app into presentational and container components. | [Provide and inject](../provide-and-inject/#rules-for-components) |
| move content with `Teleport` | Explain why a dialog inside a card with `transform` and `overflow: hidden` gets clipped and what `Teleport` changes about it. | [Provide and inject](../provide-and-inject/#teleport) |

For part 5 you mainly need `ref`, `computed`, props and events, because it is about how Vue notices changes.

## Review exercises

These exercises go over part 4 again. Solve them without an editor and without looking anything up before you open the solution.

::::exercise[Find the error]
A click on "Reserve" should tell `App` which thing gets reserved, and the button should be disabled afterwards. Instead nothing happens. Find the two mistakes.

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
1. `props.available = false` changes a prop. Props are read-only, so during development Vue blocks the assignment with a warning, and the button stays enabled. Whether a thing is available belongs to the parent, which changes it after the event.
2. There is no `this` in `<script setup>`, so the call fails with a `TypeError`, and no event reaches `App`. The event comes from the function that `defineEmits` returns.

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

The button in the template then calls `emit('reserve', id)`, and `App` sets the availability of the thing.
:::
::::

::::exercise[Find the error]
The card expects the prop `id` as a number and `available` as a boolean. The projector should appear as on loan, but the card shows "Available", and the console reports two warnings. Find the two mistakes.

```vue
<template>
  <ItemCard id="6" name="Projector" available="false" />
</template>
```

:::solution[Solution]
The colon is missing on `id` and `available`. Without it, Vue passes text, "6" and "false", and text that isn't empty counts as true. Vue warns about the wrong type for both props.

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
Both show "saw". The two `SearchBar` components read and change the same ref `query` of `App`. When someone types into the first field, it reports the text with `update:modelValue`, `App` changes the ref, and Vue passes the new value to both fields through the prop `modelValue` and to the paragraph.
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
The first box shows "Opening hours" and below it "No content.". The content of a slot belongs to the parent, so it reads `title` from `App`, not from `InfoBox`. `App` doesn't fill the default slot, so the fallback content appears there. The second box shows "Notice" and "No content.", fallback content only.
:::
::::

::::exercise[Complete]
`App` owns the favorites as an array of ids. Complete `toggleFavorite` so that a click adds a thing to the favorites or removes it again, and complete the prop `favorite` that tells the card whether it is a favorite.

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

The prop is `:favorite="favorites.includes(item.id)"`. `toggleFavorite` replaces the array with a new one, with or without the id. The card only reports the click and never changes its prop itself, `App` as the owner changes the array, and Vue then updates the cards.
:::
::::

::::exercise[Complete]
The form sits two levels below `App` and needs the signed-in member. Fill in the gaps so that `App` provides the member read-only and the form gets `null` when there is no provider.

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

A `Symbol` is unique, so no other `provide` can use the key by accident. `readonly` allows changes only in `App`, and the second argument of `inject` is the default value in case no component above provides the member.
:::
::::

::::exercise[Justify]
Sort `ItemCard`, `SearchBar`, `CatalogView`, `ReservationForm` and `App` into presentational and container components and justify each choice in one sentence.

:::solution[Solution]
For example like this.

1. `ItemCard` is a presentational component, it shows a thing from its props and reports clicks with events.
2. `SearchBar` is a presentational component, it only binds the search text that its `v-model` gives it.
3. `CatalogView` is a container component, it computes the filtered list from the catalog and passes the event `reserve` on to `App`.
4. `ReservationForm` is a presentational component with state of its own for the fields, and it leaves the decision about the finished request to `ItemView` by reporting it with an event.
5. `App` is a container component, it owns the catalog, the favorites, the search text and the category and decides what happens on the events.
:::
::::

::::exercise[Justify]
A volunteer suggests passing the signed-in member to the form with props, like the things. Explain why `provide` and `inject` fit better here, and name a case in which a prop is clearer.

:::solution[Solution]
For example like this.

> The form sits below `ItemView`, and with props `ItemView` would have to take the member and pass it on, although it doesn't need it. With `provide`, only `App` and the components that really read the member know the key, and with `readonly` every change stays in `App`. If only a child needs a value, though, such as the card needing the name of a thing from the list, a prop is clearer, because the template shows where the value comes from.
:::
::::

## The app after part 4

What Martina Hostettler's assignments in this part added up to is in the course repo in the folder `case/04-components/en`. The app of part 3 is split into components, the pages live in `src/views` and the building blocks in `src/components`. The cards have buttons to reserve and for favorites, a dialog asks before a request is recorded, and the test member appears in the header and in the form. The tests in the folder `tests` check the wishes from this part.

```bash
npm install
npm test
```

For the app, start the small server in one terminal and Vite in a second one, as before.

```bash
npm run server
npm run dev
```

If you didn't finish everything in part 4, start part 5 from this state.
