---
title: Reviewing AI-generated code
description: Typical mistakes in suggested Vue code with their source in the documentation, Vue 2 patterns, the Options API in script setup, Vuex, lost reactivity, changed props, lists without keys, a checklist and tests and a linter as a safety net.
sidebar:
  order: 7
---

:::assignment
The team at the counter needs an overview of the loans that are overdue.

> As the team at the counter, I want to see the overdue loans and remind members of them, so that the things come back on time.

The new volunteer asked an AI assistant for the components. The code looks reasonable, but the lists stay empty, and the console reports errors. The acceptance criteria are:

1. The code follows Vue 3 with `<script setup>`, without Vue 2 patterns.
2. No component changes a prop, and none loses the connection to its state.
3. A checklist and tests catch mistakes like these before the code reaches `main`.
:::

:::goals
After this chapter you can

- spot typical mistakes in suggested Vue code and find their source in the documentation,
- translate Vue 2 patterns into Vue 3,
- find and fix lost reactivity and changed props,
- write lists with keys and without `v-if` next to `v-for`,
- use a checklist, tests and a linter as a safety net.
:::

## Reviewing code you didn't write

Chapter 0.1 noted that assistants can suggest Vue patterns that the course doesn't use or that are outdated. You're responsible for what you commit, no matter who wrote it. So read suggested code as you would in a review, line by line, and look up every pattern you don't know in the documentation. In the project you explain particular features of your code in the screencast, including those a tool suggested.

## Vue 2 patterns

Vue 2 reached its [end of life](https://v2.vuejs.org/eol/) on December 31, 2023 and has received no fixes since. The [migration guide](https://v3-migration.vuejs.org/) lists what changed in Vue 3, these patterns among them.

| Vue 2 | Vue 3 | Source |
|---|---|---|
| `new Vue({ … })` starts an app | `createApp(App).mount('#app')` | [Global API](https://v3-migration.vuejs.org/breaking-changes/global-api.html) |
| global functions like `Vue.component` | functions of the app like `app.component` | [Global API](https://v3-migration.vuejs.org/breaking-changes/global-api.html) |
| filters like `{{ day \| date }}` | a function or a computed value | [Filters](https://v3-migration.vuejs.org/breaking-changes/filters.html) |
| `$on`, `$off` and `$once` | removed, use props and events, `provide` and `inject` or a store | [Events API](https://v3-migration.vuejs.org/breaking-changes/events-api.html) |
| the modifier `.native` | removed, listeners not declared in `emits` land on the child's root element | [v-on.native](https://v3-migration.vuejs.org/breaking-changes/v-on-native-modifier-removed.html) |
| `$listeners` | removed, the listeners are part of `$attrs` | [$listeners](https://v3-migration.vuejs.org/breaking-changes/listeners-removed.html) |
| `Vue.set` and `this.$set` for new properties | no longer needed | [Removed APIs](https://v3-migration.vuejs.org/breaking-changes/) |

Vue 2 made the properties of an object reactive with getters and setters when the object was created. So it [didn't notice](https://v2.vuejs.org/v2/guide/reactivity.html#Change-Detection-Caveats) a property added later, or an entry someone set through an array index, and `Vue.set` made up for that. Vue 3 uses a proxy that intercepts every access, to new properties as well.

Some of this doesn't stand out right away. A filter like `{{ loan.until | date }}` compiles without an error in Vue 3, because Vue reads the expression as JavaScript, where `|` is a bitwise OR. The page then shows a number instead of a date.

## The Options API in script setup

Code in `<script setup>` runs like the body of `setup()`, and there's [no `this`](https://vuejs.org/api/composition-api-setup.html) in there. A suggested `this.loans` in a computed value therefore fails at runtime. Fields like `data`, `methods` or `computed` in a second `<script>` belong to the Options API and don't fit `<script setup>`. Nobody needs to import `defineProps` and `defineEmits`. Whoever does gets a warning while compiling that `defineProps` is a compiler macro. The [style guide](https://vuejs.org/style-guide/rules-essential.html) only accepts props without types, such as `defineProps(['loans'])`, in prototypes.

## Vuex and Vue CLI

For shared state, the Vue documentation recommends Pinia, and Vuex is in maintenance mode. A suggestion with `new Vuex.Store`, `commit` and `mapState` therefore belongs in a store with `defineStore`, as in chapter 7.2. [Vue CLI](https://cli.vuejs.org/) is in maintenance mode as well, and a new project starts with create-vue and Vite. Instructions with `vue create` or `npm run serve` come from that time.

## Lost reactivity

Whoever takes a reactive object or a store apart directly gets copies of the values. The page then shows the state at the moment of taking it apart and follows no change anymore, as chapters 5.1 and 7.2 showed.

::playground{dir="examples/08-architecture/lost-reactivity"}

`toRefs` keeps the connection for a reactive object, `storeToRefs` for a store. Since Vue 3.5 you may destructure props, but `watch` needs a destructured prop [as a function](https://vuejs.org/guide/components/props.html#reactive-props-destructure), such as `watch(() => loans, …)`.

## Changed props

In Vue, data only flow from the parent to the child, as chapter 4.2 showed. When a child assigns a new value to a prop, Vue warns in the console, and the assignment has no effect. When it changes an array or an object from a prop instead, for example with `splice`, Vue doesn't warn, and the change hits the parent's data.

::playground{dir="examples/08-architecture/mutated-prop"}

Instead, the child reports an event, and the parent changes its state. If the child only needs a starting value, it makes a copy of its own with `ref`. It has to copy an array or an object itself, because `ref(props.notes)` still points to the parent's array.

## Lists with keys

The style guide asks for a `key` with every `v-for`. Without a key, or with the index as the key, Vue reuses the elements by their position. When an entry disappears, the state inside the elements, such as typed text, moves on to the next entry.

::playground{dir="examples/08-architecture/missing-key"}

The style guide also says that `v-if` and `v-for` never belong on the same element. In Vue 3, Vue evaluates `v-if` first, when the loop variable doesn't exist yet. A computed value filters the list beforehand, or a `<template v-for>` wraps the element with `v-if`.

## A checklist

These questions help with every suggested piece of Vue code.

1. Does the code run with Vue 3 and `<script setup>`, without `this`, filters, `$on` and `new Vue`?
2. Do props have types, and does no component change its props?
3. Do values from stores and reactive objects stay connected?
4. Does every `v-for` have a unique `key`, and is there no `v-if` on the same element?
5. Does the code use Pinia, Vue Router and Vite instead of Vuex, Vue CLI and older functions?
6. Does the page show loading, errors and empty lists when data come from a server?
7. Is there a test for what the code should do, and does it fail when the code is wrong?

## Tests and a linter as a safety net

Tests check what the code should do, and chapter 8.4 shows how to check whether they notice a mistake. A linter finds some mistakes while you type. With the option "Linter", create-vue sets up ESLint with [eslint-plugin-vue](https://eslint.vuejs.org/rules/), as chapter 3.2 showed. Its rules for Vue 3 report, among other things, changed props with `vue/no-mutating-props`, missing keys with `vue/require-v-for-key`, `v-if` next to `v-for` with `vue/no-use-v-if-with-v-for` and Vue 2 patterns with rules like `vue/no-deprecated-filter`. It only catches lost reactivity with rules that aren't part of the presets, and only a test knows whether a list sorts correctly.

## Giving the assistant context

An assistant doesn't know your project. Tell it the versions, such as Vue 3 with `<script setup>`, Pinia and Vue Router, and how your project is organized, and ask it to explain what its suggestion does. Whatever you can't explain, you don't take over. Passwords, keys and personal data never go into a request to an assistant.

## In your project

In the project you may use AI. In the screencast you explain particular features of your code, and that shows whether you understand what is in your repository. So check every suggestion before you take it over.

## In code

The first three questions use the examples above, the fourth the exercise project of this chapter. Write down what you expect before you change anything.

1. In the example with the changed prop, click "Count up". What does the console report, and what does the number show? Rewrite the child so that it reports an event.
2. In the example with the index as the key, type some text into the second row and remove the first. Where is your text now? Change the key to `note.id` and repeat it.
3. In the example with the lost reactivity, click several times. Which number follows? Replace the destructuring with `toRefs(state)`.
4. In the exercise project of this chapter, run the tests before you change anything. Which messages point to Vue 2 patterns?

:::solution[Answers]
1. The console reports `[Vue warn] Set operation on key "count" failed: target is readonly.`, and the number stays at 0, because a prop is read-only in the child. Instead, the child declares an event with `defineEmits(['add'])` and emits it, and `App.vue` counts up itself with `@add="count++"`.
2. Your text is now in the row "Reserve the benches" and no longer next to "Dry the tent". Vue reuses the elements by their position, and the field of the second row keeps its text. With `note.id` as the key, the text moves up to the first row together with "Dry the tent".
3. `state.count` counts up while `count` stays at 0, because the destructuring copied the number at the start. With `toRefs(state)`, both numbers follow every click.
4. The tests for getting started fail with "Cannot read properties of undefined (reading 'filter')" in the line with `this.loans`, because there's no `this` in `<script setup>`. One test also finds `this.` and `filters:` in the source. In the challenge, Vue warns that `note` was accessed during render but isn't defined, because Vue 3 evaluates `v-if` before `v-for`.
:::

## Exercises

In the exercises, you fix the code the assistant suggested for the team. You'll find the project in the folder `exercises/08-architecture/ai-review/en` of the course repo. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
`OverdueList.vue` mixes `<script setup>` with `this` and a Vue 2 filter, and its props have no types. Rewrite the component in Vue 3. It shows the loans whose day is before `today`, the oldest first, with a date as usual in the language of the page.

:::solution[Solution]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/OverdueList.vue"}
:::
::::

::::exercise[Going further]
The team page takes the store apart directly and therefore shows no loans. `LoanRow.vue` changes its prop `reminded` instead of reporting the click on "Remind". Fix both, so that the store records who was reminded.

:::solution[Solution]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/views/TeamPage.vue" lines="10-15"}

::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/LoanRow.vue"}
:::
::::

::::exercise[Challenge]
`NoteList.vue` has `v-if` and `v-for` on the same element, no key, and it changes the prop `notes` when removing a note. Show only the open notes, give every row a unique key and leave the prop unchanged.

:::solution[Solution]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/NoteList.vue"}
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A computed value in `<script setup>` reads `this` and fails. | Take the props from `defineProps` and read `props.loans`. |
| An interpolation with `\|` shows a number instead of text. | Vue 3 has no filters anymore. Call a function. |
| A list from a store stays empty although the store has loaded. | Take the store apart with `storeToRefs` or read through the store. |
| The console reports that a target is readonly. | A component assigns a new value to its prop. Report an event. |
| Typed text jumps into another row after removing one. | Use a unique `key`, not the index. |
| Instructions start with `vue create` or install Vuex. | Use create-vue and Pinia. |

## Self-check

::::selfcheck
1. How do you recognize code that comes from Vue 2?
2. Why does a list from a store that was taken apart directly stay empty?
3. What happens when a list uses the index as its key and an entry disappears?
4. Which mistakes does a linter find, and which only a test?

:::solution[Answers]
1. By `new Vue`, `this` in `<script setup>`, filters, `$on`, `.native`, `Vue.set` or by Vuex and Vue CLI.
2. Taking it apart copies the values. When the store later replaces its list, the page still shows the old one.
3. Vue reuses the elements by their position, and their state ends up with another entry.
4. The linter finds patterns like changed props, missing keys and Vue 2 functions. Only a test shows whether the app does the right thing.
:::
::::

:::assignment
This is where the story of the association ends in the course. The [competence grid](../competences/) and its review exercises show you where you stand after part 8.
:::
