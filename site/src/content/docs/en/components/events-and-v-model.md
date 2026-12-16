---
title: Events and v-model
description: Emitting and validating events with defineEmits, reacting to them in the parent, and implementing v-model on your own components with defineModel, several times if needed.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler has collected the wishes from the counter.

> As a member, I want to reserve a thing right on its card and mark it as a favorite, so that I get to the form faster and find my favorite things again.

The acceptance criteria are:

1. The button "Reserve" on a card opens the page of the thing with the form.
2. A button "Favorite" marks a thing and removes the mark again, and a screen reader learns whether the button is pressed.
3. The header shows how many favorites there are.
4. Search field and category are components of their own and work as before.
:::

:::goals
After this chapter you can

- declare events with `defineEmits` and emit them with data,
- react to events in the parent component,
- validate events in the object notation,
- implement `v-model` on your own components with `defineModel`,
- use several `v-model` bindings on one component.
:::

## Emitting events

Props carry data from the parent to the child. For the way back, the child emits an event, and the parent reacts to it. The card therefore only reports that someone clicked "Reserve", and the component that owns the data decides what happens next.

`defineEmits` declares the events of a component and returns a function that emits them. Read the example and work out what appears after a click on the second card.

::playground{dir="examples/04-components/emit-reserve"}

`emit('reserve', id)` emits the event `reserve` and passes the id along as data. `App` listens with `@reserve="reserve"`, as it would for a click on an HTML element, and the function `reserve` receives the id as its argument. Unlike DOM events, the events of a component don't bubble any further up, so only the direct parent can listen.

![Props down, events up. App is at the top. Below it on the left is ItemCard, App gives it the id and the name through props, and the card reports the id back with the event reserve. Below it on the right is SearchBar, App gives it the value modelValue, and the search field reports changes with the event update\:modelValue. v-model connects both.](../../../../assets/figures/en/p4c3-props-events.svg)

An event is named after what someone wants to do in the component, such as `reserve` for the button "Reserve" or `toggleFavorite` for the button "Favorite". It isn't named after what the parent does in response, such as `openItemPage`, because the card doesn't know what happens next. You write the names in camelCase in the script and usually in kebab-case in the parent's template, as in `@toggle-favorite`. Vue treats both spellings as the same, as it does for props.

## Validating events

`defineEmits` also takes an object instead of an array. Each event then gets a function that checks the data and returns `true` or `false`. If it returns `false`, Vue writes a warning to the console during development but emits the event anyway.

::playground{dir="examples/04-components/emit-validate"}

The second card gets its id as the text "6", because the colon is missing. On load, Vue warns about the wrong type of the prop, and on the click it warns about the data of the event with `Invalid event arguments: event validation failed for event "reserve".`. The declaration in `defineEmits` also documents which events a component knows, so anyone who uses the component can see in one place which events they can listen to.

## v-model on your own components

The search field becomes the component `SearchBar`. The search text still belongs to `App`, but the component should be able to read and change it, the way an input field does with `v-model`. Since Vue 3.4 the macro `defineModel` handles this.

::playground{dir="examples/04-components/define-model"}

`defineModel` returns a ref. When `SearchBar` reads the ref, it gets the value from `App`, and when `SearchBar` changes the ref because someone types, the value in `App` changes. Behind this are a prop and an event of the kind you already know, so these two lines do the same thing.

```vue
<SearchBar v-model="query" />
<SearchBar :model-value="query" @update:model-value="query = $event" />
```

The prop is called `modelValue` and the event `update:modelValue`. `defineModel` declares both and saves you the code that wires them together.

## Several v-model bindings

A component can bind several values. Each model then gets a name, as in `defineModel('query')` and `defineModel('category')`, and the parent binds them with `v-model:query` and `v-model:category`.

::playground{dir="examples/04-components/several-models"}

The running case app does this on the catalog page. `App` owns the search text and the category, so both survive a visit to the page of a thing. `CatalogView` receives them through two models and passes them on to `SearchBar` and `CategoryFilter` with `v-model`.

## Favorites

Favorites show how props and events work together. `App` keeps the ids of the favorites in an array. Every card learns through the prop `favorite` whether it is a favorite and reports a click with the event `toggleFavorite`. `App` changes the array, and Vue updates the card and the header, which counts the favorites.

The button "Favorite" is a toggle. `:aria-pressed="favorite"` tells a screen reader whether it is pressed, and the CSS can highlight it with the selector `[aria-pressed='true']`. Until part 5 the app forgets the favorites on every reload, and then a composable takes over remembering them.

## In code

With the example on validating events you predict when Vue warns and which data arrive in `App`. The last question belongs to the example with `defineModel`.

1. Click both buttons "Reserve". What appears in the playground's console afterwards, and which line comes from `App`?
2. Put a colon in front of `id="6"`. Which warnings disappear?
3. Change the check to `(id) => id > 0` and remove the colon again. Why doesn't Vue warn on the click anymore?
4. Switch to the example with `defineModel` and set the initial value of `query` in `App` to "saw". What do the field and the list show?

:::solution[Answers]
1. Vue warns right on load that the prop `id` expects a number and got the string "6". The clicks then log `reserve 1` and `reserve 6`, both from the function `reserve` in `App`, the second one with the string "6" instead of a number. In between, Vue warns with `Invalid event arguments`, because the check returns `false` for the projector.
2. Both warnings disappear. With the colon the number 6 arrives, the prop has the right type, and `Number.isInteger(6)` gives `true`.
3. In the comparison `'6' > 0`, JavaScript converts the string into a number, so the check gives `true`. The warning about the type of the prop on load stays, and `App` still receives a string.
4. The field shows "saw", and the list shows only the jigsaw and the circular saw. `SearchBar` reads the value from `App` through the prop `modelValue`, and the list filters with the same ref.
:::

## Exercises

In the exercises you build the button "Reserve" and split the filters of the catalog into components, in the project `exercises/04-components/events/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Add a button "Reserve" with the class `reserve` to `ItemCard`. A click emits the event `reserve` with the id of the thing. Declare the event with `defineEmits`. `App` then shows, for example, "Reservation requested for Drill." in an element with the class `message`.

:::solution[Solution]
`ItemCard` declares the event and emits it on a click.

::code{file="exercises/04-components/events/solution/{lang}/src/components/ItemCard.vue" lines="10-12"}

::code{file="exercises/04-components/events/solution/{lang}/src/components/ItemCard.vue" lines="21-21"}

`App` listens on the card with `@reserve="reserve"`, looks up the thing by its id and writes the message into a ref `message`.

::code{file="exercises/04-components/events/solution/{lang}/src/App.vue" lines="12-15"}

The solution validates the id in the object notation from the section "Validating events". For getting started, `defineEmits(['reserve'])` is enough.
:::
::::

::::exercise[Going further]
Turn the search field into the component `src/components/SearchBar.vue` and the category select into the component `src/components/CategoryFilter.vue`. Both bind their value with `defineModel`, and `CategoryFilter` receives the categories as the prop `categories`. `App` uses them as `<SearchBar v-model="query" />` and `<CategoryFilter v-model="category" :categories="categories" />`, and search and filter work as before.

:::solution[Solution]
::code{file="exercises/04-components/events/solution/{lang}/src/components/SearchBar.vue"}

::code{file="exercises/04-components/events/solution/{lang}/src/components/CategoryFilter.vue"}

Both components bind the ref from `defineModel` to their field with `v-model`, as they would an ordinary ref. `App` keeps `query`, `category` and the computed values and only replaces the fields with the two components. `CategoryFilter` gets the categories as a prop, because they come from the data of `App`.
:::
::::

::::exercise[Challenge]
Put the heading, the filters and the cards together in the page `src/views/CatalogView.vue`. It receives the things as the prop `items` and binds search text and category with two models, `defineModel('query')` and `defineModel('category')`. `App` keeps owning both and binds them with `v-model:query` and `v-model:category`. A click on "Reserve" still shows the message in `App`, although the card now sits inside `CatalogView`.

:::solution[Solution]
::code{file="exercises/04-components/events/solution/{lang}/src/views/CatalogView.vue"}

::code{file="exercises/04-components/events/solution/{lang}/src/App.vue"}

`CatalogView` passes its two models on to `SearchBar` and `CategoryFilter` with `v-model`. When someone types, `SearchBar` reports the text to `CatalogView`, `CatalogView` reports it to `App` with `update:query`, and `App` changes the ref. Events go no further than the parent, so `CatalogView` passes the event `reserve` on to `App` with `emit('reserve', $event)`. The running case app is built the same way.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `<script setup>` contains `this.$emit('reserve')`. | There is no `this`. `const emit = defineEmits([...])` returns the function `emit`. |
| The grandparent listens to an event of its grandchild and gets nothing. | Events don't bubble further up. The component in between passes the event on, `@reserve="emit('reserve', $event)"`. |
| The child changes its prop, and Vue warns that the prop is readonly. | Emit an event, or use `defineModel` for a bound value. |
| An event arrives in the parent without data. | Pass the data as the second argument of `emit`, `emit('reserve', id)`. |
| An AI assistant suggests `.sync` or the option `model`. | Both come from Vue 2. In Vue 3, `defineModel` takes over this job. |
| An AI assistant connects components through an event bus. | Between parent and child, props and events are enough. For state that many components share, part 7 brings Pinia. |

## Self-check

::::selfcheck
1. How does a child component tell its parent something?
2. What happens when the check function of an event returns `false`?
3. What is `v-model` on a component shorthand for?
4. Why does `App` own the favorites and not the cards?

:::solution[Answers]
1. It emits an event with the function from `defineEmits`, with data if needed, and the parent listens with `@`.
2. During development Vue warns in the console, and it emits the event anyway.
3. For the prop `modelValue` together with the event `update:modelValue`.
4. All cards and the header need the favorites, and the lowest component above all of them is `App`.
:::
::::

:::assignment
Martina Hostettler would like to see a request once more and confirm it before it goes out. The volunteer would also like all pages to share one frame with a header and a footer.
:::
