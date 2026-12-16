---
title: Competence grid for part 3
description: What you can do after part 3 and how to check it yourself, plus the state of the app after part 3.
sidebar:
  label: Competence grid
  order: 6
---

This grid helps you judge whether you are ready for part 4. Go through it row by row and solve each check task without looking anything up. If a task comes easily, you have reached the goal. If it doesn't, the link in the last column takes you to the section to read again.

| I can … | Check task | Look it up |
|---|---|---|
| compare Vue, React and Angular by criteria | Explain in three sentences what speaks for Vue and what for React when an association with volunteers who come and go builds an app. | [Frameworks compared](../frameworks/) |
| read survey numbers together with their source | Explain why the downloads of a package don't tell you how many people use it. | [Frameworks compared](../frameworks/#popularity) |
| create a project with create-vue and explain its files | Create a project and explain what `index.html`, `src/main.js` and `src/App.vue` do. | [The first project](../first-project/) |
| write a single file component with a style of its own | Write a component with a red heading that leaves the other headings of the app alone. | [The first project](../first-project/#using-components) |
| use the Vue DevTools | Find the state of a component in the DevTools and change a value in it. | [The first project](../first-project/#the-vue-devtools) |
| show values with interpolation and `v-bind` | Show a link for a thing whose address contains its id. | [Template syntax](../template-syntax/#binding-attributes) |
| render lists and conditions | Show only the things on loan without putting `v-if` and `v-for` on the same element. | [Template syntax](../template-syntax/#lists) |
| react to events and use modifiers | Write a link that increases a number without the browser following it. | [Template syntax](../template-syntax/#events) |
| hold state with `ref` and `reactive` | Explain why `const { query } = filters` breaks the search. | [Reactive state](../reactive-state/#reactive) |
| derive values with `computed` | Calculate the number of tools that are in right now. | [Reactive state](../reactive-state/#computed) |
| bind fields with `v-model` and modifiers | Bind a text field for the number of days so that a number arrives in the ref. | [Forms](../forms/#modifiers) |
| check input and show messages accessibly | Connect an error message to its field so that a screen reader reads it out. | [Forms](../forms/#checking-input) |

For part 4 you mainly need single file components, the template syntax, and `ref` together with `computed`.

## Review exercises

These exercises go over part 3 once more. Solve them without an editor and without looking anything up, and only then open the solution.

::::exercise[Predict]
What does the paragraph show, and which of the three buttons are disabled?

```vue
<script setup>
const note = '<b>Battery</b> missing'
const available = false
</script>

<template>
  <p>{{ note }}</p>
  <button type="button" disabled="false">A</button>
  <button type="button" :disabled="available">B</button>
  <button type="button" :disabled="!available">C</button>
</template>
```

:::solution[Solution]
The paragraph shows `<b>Battery</b> missing`, angle brackets and all, because interpolation always inserts text as text. A and C are disabled, B isn't. In A, `"false"` without a colon is an ordinary string, so the attribute `disabled` is set, whatever its value. In B the expression gives `false`, and Vue removes the attribute. In C, `!available` gives `true`.
:::
::::

::::exercise[Predict]
What does the paragraph show after two clicks on A? And after one more click on B?

```vue
<script setup>
import { ref } from 'vue'

let plain = 0
const counted = ref(0)

function addPlain() {
  plain++
}

function addRef() {
  counted.value++
}
</script>

<template>
  <button type="button" @click="addPlain">A</button>
  <button type="button" @click="addRef">B</button>
  <p>{{ plain }} {{ counted }}</p>
</template>
```

:::solution[Solution]
After two clicks on A it shows `0 0`. By then `plain` is 2, but Vue knows nothing about it and doesn't render again. After the click on B it shows `2 1`, because the change of the ref triggers a new render, and during that render Vue reads `plain` again as well. An app must not rely on this, since everything the page shows that can change belongs in a ref.
:::
::::

::::exercise[Find the error]
The list should show only the things that are in, and every name should link to the thing's page. Find the two mistakes and fix them.

```vue
<template>
  <ul>
    <li v-for="item in items" v-if="item.availableFrom === null" :key="item.id">
      <a href="{{ '#/items/' + item.id }}">{{ item.name }}</a>
    </li>
  </ul>
</template>
```

:::solution[Solution]
1. `v-if` and `v-for` sit on the same element. Vue evaluates `v-if` first, when `item` doesn't exist yet. `v-for` belongs on a surrounding `<template>`, or a computed value filters the list beforehand.
2. Attributes have no interpolation, so the link leads to an address with curly braces. The correct binding is `:href="'#/items/' + item.id"`.

```vue
<template>
  <ul>
    <template v-for="item in items" :key="item.id">
      <li v-if="item.availableFrom === null">
        <a :href="'#/items/' + item.id">{{ item.name }}</a>
      </li>
    </template>
  </ul>
</template>
```
:::
::::

::::exercise[Find the error]
The search field is bound to `filters.query`. The paragraph should show the search text, and "Reset" should clear the filters, but neither works. Find the two mistakes.

```vue
<script setup>
import { reactive } from 'vue'

const filters = reactive({ query: '', category: '' })
const { query } = filters

function reset() {
  filters = reactive({ query: '', category: '' })
}
</script>

<template>
  <input v-model="filters.query" aria-label="Search">
  <p>{{ query }}</p>
  <button type="button" @click="reset">Reset</button>
</template>
```

:::solution[Solution]
1. `const { query } = filters` copies the empty string from the start, and from then on `query` doesn't follow the object. The paragraph therefore stays empty, and it should show `{{ filters.query }}`.
2. `reset` assigns a new object to `filters`. With `const` this fails with a `TypeError`, and with `let` the page would keep following the old object. `reset` has to change the fields one by one.

```js
function reset() {
  filters.query = ''
  filters.category = ''
}
```
:::
::::

::::exercise[Complete]
Complete the computed value so that it counts how many things of the selected category are in right now. What does the paragraph show at the start, and what does it show after the click on "Camping"?

```vue
<script setup>
import { computed, ref } from 'vue'

const items = [
  { id: 1, name: 'Drill', category: 'Tools', availableFrom: null },
  { id: 5, name: 'Jigsaw', category: 'Tools', availableFrom: null },
  { id: 11, name: 'Cordless screwdriver', category: 'Tools', availableFrom: '2026-11-05' },
  { id: 2, name: 'Tent for four', category: 'Camping', availableFrom: '2026-11-12' },
]
const category = ref('Tools')

const availableInCategory = computed(() => ___)
</script>

<template>
  <p>{{ availableInCategory }}</p>
  <button type="button" @click="category = 'Camping'">Camping</button>
</template>
```

:::solution[Solution]
```js
const availableInCategory = computed(
  () => items.filter((item) => item.category === category.value && item.availableFrom === null).length,
)
```

At the start the paragraph shows 2, for the drill and the jigsaw. The click on "Camping" makes Vue recalculate, because the computed value reads `category`, and the paragraph shows 0, since the tent is on loan.
:::
::::

::::exercise[Complete]
Fill in the gaps so that `days` is a number, the note arrives without spaces at its edges, the checkbox sets `rulesRead` to `true` or `false`, and sending the form doesn't reload the page.

```vue
<script setup>
import { ref } from 'vue'

const days = ref(1)
const note = ref('')
const rulesRead = ref(false)

function submit() {
  // records the request
}
</script>

<template>
  <form ___>
    <label for="days">Number of days</label>
    <input id="days" ___>
    <label for="note">Note</label>
    <textarea id="note" ___></textarea>
    <label><input type="checkbox" ___> I have read the loan rules.</label>
    <button type="submit">Send request</button>
  </form>
</template>
```

:::solution[Solution]
```vue
<form @submit.prevent="submit">
  <label for="days">Number of days</label>
  <input id="days" v-model.number="days">
  <label for="note">Note</label>
  <textarea id="note" v-model.trim="note"></textarea>
  <label><input v-model="rulesRead" type="checkbox"> I have read the loan rules.</label>
  <button type="submit">Send request</button>
</form>
```

`.number` turns the text of the field into a number, and `.trim` removes the spaces at the edges. With `v-model`, a single checkbox gives a boolean. `.prevent` calls `preventDefault()`, otherwise the browser would send the form and reload the page. `type="number"` instead of `.number` would deliver a number too.
:::
::::

::::exercise[Justify]
A volunteer wants to write `:key="index"` in the catalog, arguing that every thing stays in its place anyway. Explain why the catalog needs the id as its key.

:::solution[Solution]
Here is one possible answer.

> The key tells Vue which element belongs to which thing. When someone filters by category or searches for a name, the positions change, and with `index` as the key Vue matches the elements by position. An input field or open details would then stay in place and end up belonging to another thing. The id doesn't change when the list is filtered, so with it Vue finds the right element for every thing.
:::
::::

::::exercise[Justify]
A new volunteer knows React and asks why the catalog of Lorraine Commons is built with Vue. Justify the choice in three or four sentences, and also say what speaks for React.

:::solution[Solution]
Here is one possible answer.

> The association depends on volunteers who come and go, and people who know HTML, CSS and JavaScript get up to speed fastest in Vue, because its templates are ordinary HTML with a few additions. Router, state and tools come from the same team, so nobody has to pick libraries first. React is far more widespread, which would help in finding volunteers. What you know from React, such as components, props and state, you will find in Vue under other names.
:::
::::

## The app after part 3

The result of Martina Hostettler's assignments in this part is in the folder `case/03-vue/en` of the course repo. The app shows the catalog with a search, a filter by category and the number of things that are in. Every thing has a page with the form for the reservation request. The rules for the request are in `src/reservation.js`, and everything else is in `src/App.vue`. The tests in the folder `tests` check the wishes from this part.

```bash
npm install
npm test
```

To run the app, start the small server in one terminal and Vite in a second one, as in part 2.

```bash
npm run server
npm run dev
```

If you didn't finish everything in part 3, start part 4 from this state.
