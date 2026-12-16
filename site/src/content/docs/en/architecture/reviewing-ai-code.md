---
title: Reviewing AI-generated code
description: Typical mistakes in suggested Vue code and where the documentation explains them, Vue 2 patterns, the Options API inside script setup, Vuex, lost reactivity, changed props, lists without keys, a checklist, and tests and a linter as a safety net.
sidebar:
  order: 7
---

:::assignment
The team at the counter needs an overview of the loans that are overdue.

> As the team at the counter, I want to see the overdue loans and remind members of them, so that the things come back on time.

The new volunteer asked an AI assistant to write the components. The code looks reasonable, yet the lists stay empty and the console reports errors. The acceptance criteria are:

1. The code follows Vue 3 with `<script setup>` and contains no Vue 2 patterns.
2. No component changes a prop, and none loses the connection to its state.
3. A checklist and tests catch mistakes like these before the code reaches `main`.
:::

:::goals
After this chapter you can:

- Spot typical mistakes in suggested Vue code and find where the documentation explains them
- Translate Vue 2 patterns into Vue 3
- Find and fix lost reactivity and changed props
- Write lists with keys and without `v-if` next to `v-for`
- Use a checklist, tests and a linter as a safety net
:::

## Reviewing code you didn't write

[Chapter 0.3](../../start/tools-and-ai/) pointed out that assistants may suggest Vue patterns that the course doesn't use or that are outdated. Whatever you commit is your responsibility, no matter who wrote it. Read suggested code the way you would in a code review, line by line, and look up every pattern you don't recognize in the documentation. In your project's screencast, you explain particular features of your code, including the ones a tool suggested.

## Vue 2 patterns

Vue 2 reached its [end of life](https://v2.vuejs.org/eol/) on December 31, 2023 and hasn't received fixes since. The [migration guide](https://v3-migration.vuejs.org/) lists what changed in Vue 3, including these patterns.

| Vue 2 | Vue 3 | Source |
|---|---|---|
| `new Vue({ … })` starts an app | `createApp(App).mount('#app')` | [Global API](https://v3-migration.vuejs.org/breaking-changes/global-api.html) |
| global functions like `Vue.component` | functions of the app like `app.component` | [Global API](https://v3-migration.vuejs.org/breaking-changes/global-api.html) |
| filters like `{{ day \| date }}` | a function or a computed value | [Filters](https://v3-migration.vuejs.org/breaking-changes/filters.html) |
| `$on`, `$off` and `$once` | removed, use props and events, `provide` and `inject` or a store | [Events API](https://v3-migration.vuejs.org/breaking-changes/events-api.html) |
| the modifier `.native` | removed, listeners not declared in `emits` land on the child's root element | [v-on.native](https://v3-migration.vuejs.org/breaking-changes/v-on-native-modifier-removed.html) |
| `$listeners` | removed, the listeners are part of `$attrs` | [$listeners](https://v3-migration.vuejs.org/breaking-changes/listeners-removed.html) |
| `Vue.set` and `this.$set` for new properties | no longer needed | [Removed APIs](https://v3-migration.vuejs.org/breaking-changes/) |

Vue 2 made an object's properties reactive by adding getters and setters when the object was created. It therefore [couldn't detect](https://v2.vuejs.org/v2/guide/reactivity.html#Change-Detection-Caveats) a property added later or an array entry set through its index, and `Vue.set` filled that gap. Vue 3 wraps objects in a proxy that intercepts every access, including access to new properties.

Not every leftover from Vue 2 is easy to spot. A filter like `{{ loan.until | date }}` compiles without an error in Vue 3, because Vue reads the expression as JavaScript, where `|` is a bitwise OR. The page then shows a number where the date should be.

## The Options API in script setup

Code in `<script setup>` runs like the body of `setup()`, and [`this` doesn't exist](https://vuejs.org/api/composition-api-setup.html) there. A suggested `this.loans` in a computed value fails at runtime for that reason. Fields such as `data`, `methods` or `computed` in a second `<script>` belong to the Options API and don't fit together with `<script setup>`. Nobody needs to import `defineProps` and `defineEmits`, and anyone who does gets a warning at compile time that `defineProps` is a compiler macro. The [style guide](https://vuejs.org/style-guide/rules-essential.html) only accepts props without types, such as `defineProps(['loans'])`, in prototypes.

## Vuex and Vue CLI

For shared state, the Vue documentation recommends Pinia, and Vuex is in maintenance mode. A suggestion built on `new Vuex.Store`, `commit` and `mapState` belongs in a store made with `defineStore`, as in [chapter 7.2](../../state/pinia/). [Vue CLI](https://cli.vuejs.org/) is in maintenance mode too, and new projects start with create-vue and Vite. Instructions that use `vue create` or `npm run serve` date from that earlier period.

## Lost reactivity

Destructuring a reactive object or a store directly gives you copies of its values. The page then shows the state from the moment of destructuring and follows no later change, as [chapters 5.1](../../reactivity/in-detail/) and [7.2](../../state/pinia/) showed.

::playground{dir="examples/08-architecture/lost-reactivity"}

`toRefs` keeps the connection for a reactive object, `storeToRefs` does the same for a store. Since Vue 3.5 you may destructure props, but `watch` needs a destructured prop [wrapped in a function](https://vuejs.org/guide/components/props.html#reactive-props-destructure), such as `watch(() => loans, …)`.

## Changed props

In Vue, data flow only from the parent to the child, as [chapter 4.2](../../components/props/) showed. If a child assigns a new value to a prop, Vue prints a warning in the console and ignores the assignment. If the child changes an array or object that came in as a prop, for example with `splice`, Vue stays silent, and the change hits the parent's data.

::playground{dir="examples/08-architecture/mutated-prop"}

The child should emit an event instead and let the parent change its own state. If the child only needs a starting value, it keeps a copy of its own in a `ref`. For an array or an object, it has to make that copy itself, because `ref(props.notes)` still points to the parent's array.

## Lists with keys

The style guide asks for a `key` on every `v-for`. Without a key, or with the index as the key, Vue reuses elements by their position. When an entry disappears, state inside the elements, such as text someone typed, slides over to the next entry.

::playground{dir="examples/08-architecture/missing-key"}

The style guide also rules out `v-if` and `v-for` on the same element. Vue 3 evaluates `v-if` first, at a point where the loop variable doesn't exist yet. Either a computed value filters the list beforehand, or a `<template v-for>` wraps the element that carries the `v-if`.

## A checklist

These questions help with any piece of suggested Vue code.

1. Does the code run with Vue 3 and `<script setup>`, without `this`, filters, `$on` and `new Vue`?
2. Do props have types, and does no component change its props?
3. Do values from stores and reactive objects stay connected?
4. Does every `v-for` have a unique `key`, and is there no `v-if` on the same element?
5. Does the code use Pinia, Vue Router and Vite instead of Vuex, Vue CLI and older functions?
6. Does the page show loading, errors and empty lists when data come from a server?
7. Is there a test for what the code should do, and does it fail when the code is wrong?

## Tests and a linter as a safety net

Tests check what the code is supposed to do, and [chapter 8.4](../testing/) shows how to make sure they notice a mistake. A linter catches some mistakes as you type. When you choose the option "Linter", create-vue sets up ESLint with [eslint-plugin-vue](https://eslint.vuejs.org/rules/), as [chapter 3.2](../../vue/first-project/) showed. Among other things, its rules for Vue 3 report changed props with `vue/no-mutating-props`, missing keys with `vue/require-v-for-key`, `v-if` next to `v-for` with `vue/no-use-v-if-with-v-for` and Vue 2 patterns with rules such as `vue/no-deprecated-filter`. Lost reactivity only shows up with rules outside the presets, and whether a list sorts correctly is something only a test can tell.

## Giving the assistant context

An assistant doesn't know your project. Tell it the versions you use, such as Vue 3 with `<script setup>`, Pinia and Vue Router, and how your project is organized, and ask it to explain what its suggestion does. Don't adopt anything you can't explain yourself. Passwords, keys and personal data never belong in a request to an assistant. How to record this context in a file `AGENTS.md` is shown in the [next chapter](../building-with-agents/).

## In your project

You may use AI in the project. In the screencast you explain particular features of your code, and that shows whether you understand what's in your repository. Check every suggestion before you adopt it.

## In code

The first three questions use the examples above, the fourth the exercise project of this chapter. Write down what you expect before you change anything.

1. In the example with the changed prop, click "Count up". What does the console report, and what does the number show? Rewrite the child so that it emits an event.
2. In the example with the index as the key, type some text into the second row and remove the first row. Where is your text now? Change the key to `note.id` and try again.
3. In the example with the lost reactivity, click a few times. Which number keeps up? Replace the destructuring with `toRefs(state)`.
4. In the exercise project of this chapter, run the tests before you change anything. Which messages point to Vue 2 patterns?

:::solution[Answers]
1. The console reports `[Vue warn] Set operation on key "count" failed: target is readonly.`, and the number stays at 0, because a prop is read-only in the child. Instead, the child declares an event with `defineEmits(['add'])` and emits it, and `App.vue` counts up on its own with `@add="count++"`.
2. Your text now sits in the row "Reserve the benches" and no longer next to "Dry the tent". Vue reuses the elements by their position, so the field in the second row keeps its text. With `note.id` as the key, the text moves up to the first row together with "Dry the tent".
3. `state.count` counts up while `count` stays at 0, because destructuring copied the number at the start. With `toRefs(state)`, both numbers follow every click.
4. The tests for getting started fail with "Cannot read properties of undefined (reading 'filter')" in the line with `this.loans`, since `<script setup>` has no `this`. Another test finds `this.` and `filters:` in the source. In the challenge, Vue warns that `note` was accessed during render but isn't defined, because Vue 3 evaluates `v-if` before `v-for`.
:::

## Exercises

In the exercises, you fix the code that the assistant suggested for the team. The project is in the folder `exercises/08-architecture/ai-review/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
`OverdueList.vue` mixes `<script setup>` with `this` and a Vue 2 filter, and its props have no types. Rewrite the component in Vue 3. It shows the loans whose day lies before `today`, oldest first, with each date formatted the usual way for the page's language.

:::solution[Solution]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/OverdueList.vue"}
:::
::::

::::exercise[Going further]
The team page destructures the store directly and therefore shows no loans. `LoanRow.vue` changes its prop `reminded` instead of reporting the click on "Remind". Fix both, so that the store keeps track of who was reminded.

:::solution[Solution]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/views/TeamPage.vue" lines="10-15"}

::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/LoanRow.vue"}
:::
::::

::::exercise[Challenge]
`NoteList.vue` has `v-if` and `v-for` on the same element, no key, and it changes the prop `notes` when a note gets removed. Show only the open notes, give every row a unique key and leave the prop untouched.

:::solution[Solution]
::code{file="exercises/08-architecture/ai-review/solution/{lang}/src/components/NoteList.vue"}
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A computed value in `<script setup>` reads `this` and fails. | Take the props from `defineProps` and read `props.loans`. |
| An interpolation with `\|` shows a number instead of text. | Vue 3 has dropped filters. Call a function. |
| A list from a store stays empty even though the store has loaded. | Destructure the store with `storeToRefs` or read through the store. |
| The console reports that a target is readonly. | A component assigns a new value to its prop. Emit an event instead. |
| Typed text jumps into another row after a row is removed. | Use a unique `key` instead of the index. |
| Instructions start with `vue create` or install Vuex. | Use create-vue and Pinia. |

## Self-check

::::selfcheck
1. How do you recognize code that comes from Vue 2?
2. Why does a list from a directly destructured store stay empty?
3. What happens when a list uses the index as its key and an entry disappears?
4. Which mistakes does a linter find, and which can only a test find?

:::solution[Answers]
1. By `new Vue`, `this` in `<script setup>`, filters, `$on`, `.native`, `Vue.set`, or by Vuex and Vue CLI.
2. Destructuring copies the values. When the store later replaces its list, the page still shows the old one.
3. Vue reuses the elements by their position, and their state ends up with a different entry.
4. The linter finds patterns such as changed props, missing keys and Vue 2 functions. Only a test shows whether the app does the right thing.
:::
::::

:::assignment
The list of overdue loans is right now. Still, the new volunteer wants to keep working with an agent. How the repository passes the rules of the project on to an agent is the topic of the [next chapter](../building-with-agents/).
:::
