---
title: Template syntax
description: Showing values with interpolation and v-bind, binding classes and styles, rendering parts and lists with v-if, v-show and v-for, and reacting to events with v-on.
sidebar:
  order: 3
---

:::assignment
The catalog is the first part to move into the new app.

> As a member, I want to see every thing in the catalog with its category and availability, so that I know what I can borrow.

The acceptance criteria are:

1. The catalog shows every thing with its name and category.
2. Things that are in are marked "Available", things on loan show the date from which they are back, and the two look different.
3. A click on the name shows the deposit of the thing.
:::

:::goals
After this chapter you can

- show values with interpolation and bind attributes with `v-bind`,
- set classes and styles depending on data,
- show parts of the page conditionally with `v-if` and `v-show`,
- render lists with `v-for` and `key`,
- react to events with `v-on` and use modifiers.
:::

## Interpolation

The template of a component is HTML with a few additions. The simplest one is interpolation with double curly braces. Vue evaluates the expression between them and inserts the result as text. Read the example and work out what each paragraph shows.

::playground{dir="examples/03-vue/interpolation"}

Between the braces goes a JavaScript expression, anything that produces a value. Method calls such as `toUpperCase()`, arithmetic and the operator `? :` are allowed, while statements such as `if`, loops or `const` are not. Anything longer belongs in a function in the script or in one of the computed values from the [next chapter](../reactive-state/).

The last paragraph shows the tags of `note` as characters. Vue always inserts interpolation as text and so does what you needed `escapeHtml` for in part 2. Attributes that start with `v-` are called directives, and they tell Vue what to do with an element. The directive `v-html` inserts HTML without checking it, which opens the door to the cross-site scripting of part 2. Use it only for content you wrote yourself, never for data from members or from an API.

## Binding attributes

Interpolation works in text only, not in attributes. You bind an attribute to an expression with the directive `v-bind`, usually in its short form with a colon. `:href="'#/items/' + item.id"` sets the attribute `href` to the result of the expression.

![The parts of a directive. The directive v-on\:click.prevent="reserve" split into its parts. v-on is the name of the directive, click the argument, prevent a modifier and reserve the value, a JavaScript expression. Below, the shorthands, @click.prevent="reserve" equals v-on\:click.prevent="reserve", and \:href="link" equals v-bind\:href="link".](../../../../assets/figures/en/p3c3-directive.svg)

For attributes that are simply on or off, such as `disabled`, Vue removes the attribute when the expression is `false`. `:disabled="item.availableFrom !== null"` therefore disables the button only for things on loan.

::playground{dir="examples/03-vue/bindings"}

## Classes and styles

For classes, `:class` has a notation of its own. You pass an object whose keys are class names, and Vue sets every class whose value is truthy. `:class="{ 'on-loan': drill.availableFrom !== null }"` sets the class `on-loan` only for things on loan. A plain `class` attribute next to it stays, because Vue merges the two. Instead of an object, an array such as `:class="['card', size]"` works as well.

`:style` takes an object with CSS properties in camelCase, such as `{ borderWidth: '3px' }`. Classes are usually the better choice, because the appearance then stays in the CSS, where you can change it in one place.

## Conditions

`v-if` renders an element only if the expression is true. With `v-else-if` and `v-else` directly after it, you get a chain in which Vue shows at most one part. This fits the loading states you know from part 2.

::playground{dir="examples/03-vue/conditions"}

`v-show`, in contrast, only hides an element with `display: none`, and the element stays on the page. This pays off for parts that open and close often. `v-if` fits when a part rarely appears or an element should be missing entirely. To show or hide several elements together without adding an extra element to the page, put `v-if` on a `<template>`, which Vue itself doesn't render.

## Lists

`v-for` renders one element for every entry of an array. `v-for="item in items"` provides each entry under the name `item`, and `v-for="(item, index) in items"` provides its position too.

::playground{dir="examples/03-vue/lists"}

The attribute `:key` tells Vue which element belongs to which entry. When the list changes, through a filter or a new sort order for example, Vue moves the existing elements by their key instead of refilling them in order. Without a key, an input field or open details can end up next to the wrong thing. The key must be unique and stable. The id of a thing works, but the position `index` doesn't, because it changes when you filter the list or remove an entry. The last question in the section "In code" shows what happens then.

Never put `v-if` and `v-for` on the same element. Vue evaluates `v-if` first, and at that point the loop variable doesn't exist yet. A filtered list is a job for the computed values of the [next chapter](../reactive-state/), or you put `v-for` on a surrounding `<template>`.

## Events

`v-on` reacts to events, usually in its short form with `@`. `@click="reserve"` calls the function `reserve` on a click. If there is an expression instead, Vue runs it, for example `@click="count = 0"` or `@click="toggle(item.id)"`. The event itself is available as `$event`.

The examples need a value that can change, and `ref` provides one. It is a reactive container for a value that the template follows. In the script you read and write the value through `.value`, and in the template you leave `.value` out. The [next chapter](../reactive-state/) explains what's behind this.

::playground{dir="examples/03-vue/events"}

Modifiers attach to a directive with a dot and take care of common tasks. `.prevent` calls `preventDefault()`, so the link goes nowhere. `.stop` stops the event before it reaches surrounding elements, and `.once` reacts to the first event only. For keys, modifiers such as `.enter` or `.esc` pick the key, so `@keyup.enter` reacts only to the Enter key.

## In code

The first three questions belong to the list example in the section "Lists", where you predict how Vue renders conditions and loops together. The fourth question belongs to this example, in which every thing has a field for a note.

::playground{dir="examples/03-vue/list-keys"}

1. What does the list show if you set `availableFrom` of the raclette oven to `'2026-11-20'`?
2. Add `v-if="item.availableFrom === null"` to the `li` element as well. What does the playground report, and why?
3. Fix the problem from question 2 with a `<template v-for="(item, index) in items" :key="item.id">` around the `li` element, which now carries only `v-if`.
4. In the example with the notes, type "Pegs missing" next to the tent and click "Remove the first thing". Where is the note now? Then change `:key="item.id"` to `:key="index"` and try again. Where is the note this time, and why?

:::solution[Answers]
1. The raclette oven gets the class `on-loan` and turns red like the tent and the beer bench set. Its number, name and category stay the same, because the list doesn't show the date.
2. Vue warns that `item` isn't defined during render and then stops with `Cannot read properties of undefined (reading 'availableFrom')`. Vue evaluates `v-if` before `v-for`, and at that moment the loop variable doesn't exist yet.
3. The `<template>` takes over `v-for` and `:key`, and the `li` inside carries only `v-if`. Now the loop runs first, and the list shows only the two things that are in, as "1. Drill" and "3. Raclette oven", because `index` still counts all the things. The `<template>` element itself doesn't appear on the page.
4. With `:key="item.id"` the note stays with the tent, because Vue removes only the entry of the drill. With `:key="index"`, "Pegs missing" moves to the raclette oven. Vue then matches the elements by their position, so the second element keeps its field with the note and now shows the raclette oven.
:::

## Exercises

In the exercises you build the catalog of the assignment in the project `exercises/03-vue/template-syntax/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

With `npm run dev` you see the catalog in the browser. At the start every test fails.

::::exercise[Getting started]
In `App.vue`, show all things as a list `<ul class="catalog">`. Each `li` contains the name in an element with the class `name` and the category in an element with the class `category`. Give every entry its id as the `key`.

:::solution[Solution]
The list comes from `<li v-for="item in items" :key="item.id">`, which contains `<span class="name">{{ item.name }}</span>` and `<span class="category">{{ item.category }}</span>`. The tests find the two parts by the classes `name` and `category`.
:::
::::

::::exercise[Going further]
For every thing, show "Available" or "Available again from 11/12/2026" in an element with the class `state`. `formatDate` from `src/format.js` formats the date. Give the entries of things on loan the class `on-loan`, and the CSS turns their state red.

:::solution[Solution]
The class sits on the `li` element.

::code{file="exercises/03-vue/template-syntax/solution/{lang}/src/App.vue" lines="19-19"}

For the state, two elements with `v-if` and `v-else` follow each other directly.

::code{file="exercises/03-vue/template-syntax/solution/{lang}/src/App.vue" lines="24-25"}

To use `formatDate` in the template, you import it in the script, because the template can use everything that `<script setup>` imports.
:::
::::

::::exercise[Challenge]
Turn the name into a `button` with the class `name`. A click on it shows the deposit in an element with the class `details`, such as "Deposit CHF 80.00", and a second click hides it again. At most one thing is open at a time. The details sit in every entry with `v-show`, and `aria-expanded` on the button tells screen readers whether they are open. `const openId = ref(null)` holds the state, and `formatDeposit` formats the deposit.

:::solution[Solution]
::code{file="exercises/03-vue/template-syntax/solution/{lang}/src/App.vue"}

`openId` remembers the id of the open thing. There is only one such value, so only one thing can be open at a time. `toggle` closes the details when someone clicks the same name a second time. `:aria-expanded` gets `true` or `false`, and Vue writes the value into the attribute as text. A button, unlike plain text, can also be reached and triggered with the keyboard.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `href="{{ link }}"` leads to an address with curly braces. | Attributes have no interpolation. Write `:href="link"`. |
| `disabled="false"` still disables the button. | Without the colon the value is a string, so the attribute is set. Write `:disabled="false"`. |
| Vue reports `v-else/v-else-if has no adjacent v-if or v-else-if.` | `v-else` has to follow the element with `v-if` directly, with no other element in between. |
| After filtering, input or open details end up next to the wrong thing. | Use a stable id as the `key`, not the position. |
| `v-if` and `v-for` sit on the same element, and the loop variable is missing. | Put `v-for` on a surrounding `<template>` or filter the list beforehand. |
| An AI assistant shows text from the data with `v-html`. | Use interpolation. `v-html` inserts HTML unchecked and opens the door to injected code. |

## Self-check

::::selfcheck
1. How does `{{ note }}` differ from `v-html="note"`?
2. What happens with `disabled="false"`, and what with `:disabled="false"`?
3. When do you choose `v-show` over `v-if`?
4. Why does `v-for` need a `key`, and which value is suitable?

:::solution[Answers]
1. Interpolation inserts the value as text, so tags appear as characters. `v-html` inserts it as HTML without checking it.
2. Without the colon, `"false"` is a string, the attribute is set and the button is disabled. With the colon the expression gives `false`, and Vue removes the attribute.
3. When a part opens and closes often. `v-show` only hides the element, while `v-if` removes it and builds it again.
4. So that Vue matches the elements to the right entries when the list changes. A unique, stable value such as the id is suitable.
:::
::::

:::assignment
The first volunteers at the counter look things up in the catalog, and with 60 things the list gets long. Martina Hostettler asks whether it can be searched and filtered by category, and whether the counter can see how many things are in right now.
:::
