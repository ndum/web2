---
title: Frameworks compared
description: Vue, React and Angular compared by five criteria, survey numbers and their limits, the concepts that carry over, and the free choice in the project.
sidebar:
  order: 1
---

:::assignment
Three names keep coming up in the association for the move of the catalog, Vue, React and Angular. Before the volunteers get going, the board wants to understand the choice.

> As the board, we want to know which framework the app will be built with and why, so that we can still find volunteers to work on it a few years from now.

The acceptance criteria for your answer are:

1. It compares Vue, React and Angular by the same criteria.
2. Numbers on how widespread they are name their source and year.
3. It says what a later switch of framework would cost and what would carry over.
:::

:::goals
After this chapter you can

- explain what work a framework takes off an SPA,
- compare Vue, React and Angular by entry barrier, scope, visibility of the concepts, spread and transfer,
- read survey numbers together with their source and name their limits,
- map the terms of Vue to those of React and Angular.
:::

## The work of a framework

In part 2 you saw where the SPA built by hand runs into limits. A framework for user interfaces takes over this work. You describe what the page looks like for a given state, and the framework changes only the elements in the DOM that the state affects. The search field someone is typing into therefore stays the same element and keeps its focus. The framework inserts text from data as text, unless you explicitly ask for HTML. On top of that come components, parts of an interface with their own structure and behavior that you can use in several places.

Three frameworks are especially widespread. React comes from Meta, back then still Facebook, and has been public since 2013. Evan You released Vue in 2014. It is an independent project that lives on donations and sponsors. Angular comes from Google and appeared in 2016 as a complete rewrite of the older AngularJS. All three are open source and can handle the same tasks. They differ in what they bring along and in how much they prescribe.

## Five criteria

What matters to the association is how quickly new volunteers get started, what the framework brings along, how easily you can tell from the code what happens, how many people know it and what carries over if it ever switches. That makes five criteria.

| Criterion | Vue | React | Angular |
|---|---|---|---|
| Entry barrier | templates made of HTML with a few additions | JSX and hooks that follow fixed rules | TypeScript, classes, decorators and dependency injection |
| Scope of the official ecosystem | router, state, DevTools and testing tools from the Vue team | a library for components, the rest from other projects | everything from one source, forms and an HTTP client included |
| Visibility of the concepts | `ref` and `computed` show what is reactive | the whole component runs again on every change | signals show what is reactive, like `ref` in Vue |
| Spread, Stack Overflow 2026 | 17.2% | 41.5% | 16.0% |
| Transfer | components, props and events as in React | components and props as in Vue | `signal` and `computed` like `ref` and `computed` in Vue |

## Entry barrier

A component in Vue is a file ending in `.vue` that combines HTML, JavaScript and CSS in three blocks. The template is ordinary HTML with a few additions such as `v-if` or `{{ }}`. If you know HTML, CSS and JavaScript, you can read such a file from day one.

React describes the interface in JSX, an extension of JavaScript that puts HTML-like tags into the code. A component is a function that runs again whenever its state changes. State lives in hooks such as `useState`, which follow fixed rules. They must not be called inside a condition, for example, because React tells the hooks of a component apart by their order.

Angular works with TypeScript, classes and decorators such as `@Component`. Dependency injection and fixed conventions for the structure of a project come on top. That helps large teams, but it takes more knowledge before the first component runs.

## Scope of the official ecosystem

An SPA needs more than components, namely routing, shared state, build tools and tests. In Vue, Vue Router, Pinia for state, the Vue DevTools and Vue Test Utils all come from the Vue team. Evan You originally built the build tool Vite for Vue, and today other frameworks use it too.

React itself is a library for components. Routing, state, data loading and the build come from other projects. For a new app, the documentation on [react.dev](https://react.dev/learn/creating-a-react-app) recommends a framework such as Next.js or React Router that brings these parts along. Angular, on the other hand, ships everything from one source, a router, forms, an HTTP client, testing tools and a command line tool.

## Visibility of the concepts

In Vue the code shows what is reactive. A value the page should react to is created with `ref`, a derived value with `computed`. Vue keeps track of which parts of the page read which values and updates only those. The chapter "Reactive state" and part 5 look at this more closely.

When something changes, React runs the whole component function again and compares the result with the previous one. To keep this from doing too much work, there are helpers such as `useMemo` and, since 2025, the React Compiler, which applies such optimizations automatically. For several versions now, Angular has built on signals, which resemble `ref` and `computed` in Vue, and since version 21 new apps run without the library Zone.js, which used to detect changes.

## Spread

Surveys among developers and download counts show how widespread a framework is.

![Usage and retention of React, Vue and Angular. Two bar charts on a scale from 0 to 100%. At the top the Stack Overflow survey of 2026 with the share of the 10,281 respondents who worked extensively with the framework over the past year, React 41.5, Vue.js 17.2 and Angular 16.0%. At the bottom State of JS 2025 with the share of the users who would use the framework again, React 72, Vue.js 84 and Angular 48%.](../../../../assets/figures/en/p3c1-surveys.svg)

In the [2026 Developer Survey by Stack Overflow](https://survey.stackoverflow.co/2026/technology/data), 10,281 people answered the question on web frameworks. 41.5% had done extensive development work in React over the past year, 17.2% in Vue and 16.0% in Angular. In the [2025 survey](https://survey.stackoverflow.co/2025/technology), React also led among professional developers, with 46.9% compared to 19.8% for Angular and 18.4% for Vue.

[State of JS 2025](https://2025.stateofjs.com/en-US/libraries/front-end-frameworks/), with 13,002 responses, also asks whether people would use a framework again. Of those who had used it, 84% would use Vue again, 72% React and 48% Angular. On npm, the registry of JavaScript packages, the package `react` was downloaded about 224 million times in the week starting September 29, 2026, `vue` about 20 million times and `@angular/core` about 7 million times.

Only people who hear about a survey and feel like answering take part, and every survey reaches a different audience. State of JS asks whether someone has ever used a framework, Stack Overflow what someone did extensive work in over the past year. Downloads count every installation, including automated ones on build servers and installations as a dependency of other packages. For the choice, the numbers therefore give only a rough direction. React leads by far in all three sources, Vue and Angular are roughly level in the surveys, and people who have used Vue are the most likely to use it again.

## Transfer

Once you master one framework, you find the same ideas in the others under different names. The table maps the terms of this course to those of React and Angular.

| Concept | Vue | React | Angular |
|---|---|---|---|
| Component | single file component, `.vue` | function that returns JSX | class with `@Component` |
| Reactive state | `ref` | `useState` | `signal` |
| Derived value | `computed` | `useMemo` or computed directly | `computed` |
| Data for child components | props with `defineProps` | props | `input()` |
| Message to the parent | events with `defineEmits` | function passed as a prop | `output()` |
| Condition in the template | `v-if` | `&&` or `? :` in JSX | `@if` |
| List | `v-for` with `:key` | `map` with `key` | `@for` with `track` |
| Inserting content | slots | `children` | `<ng-content>` |
| Routing | Vue Router | React Router or a framework | Angular Router |

The concepts come with you, while the syntax and the quirks are new. A switch mainly costs the code that has to be rewritten and the experience with the tools. What a component should do, how data flow and where state lives stay the same.

## The choice for Lorraine Commons

This course uses Vue, because people who know HTML, CSS and JavaScript get up to speed with it fastest. Router, state and tools come from the same team, and what is reactive shows in the code. That way you learn the concepts without having to learn JSX, TypeScript or dependency injection at the same time. That React is used more often belongs in an honest answer.

For the project at the end of the module, you choose the framework yourself, as long as the result is an SPA with routing in the browser. Two optional topics later show the same app in React and in Angular.

## In code

The same favorites counter in the three frameworks shows how close the concepts are. A click on "Favorite" increases the number, and below it the page says "1 favorite" or, for example, "2 favorites".

:::tabs[One counter in three frameworks]
::tab{label="Vue"}

```vue
<script setup>
import { computed, ref } from 'vue'

const count = ref(0)
const label = computed(() => (count.value === 1 ? '1 favorite' : `${count.value} favorites`))
</script>

<template>
  <button type="button" @click="count++">Favorite</button>
  <p>{{ label }}</p>
</template>
```

::tab{label="React"}

```jsx
import { useState } from 'react'

export default function FavoriteCounter() {
  const [count, setCount] = useState(0)
  const label = count === 1 ? '1 favorite' : `${count} favorites`
  return (
    <>
      <button type="button" onClick={() => setCount(count + 1)}>Favorite</button>
      <p>{label}</p>
    </>
  )
}
```

::tab{label="Angular"}

```ts
import { Component, computed, signal } from '@angular/core'

@Component({
  selector: 'app-favorite-counter',
  template: `
    <button type="button" (click)="count.set(count() + 1)">Favorite</button>
    <p>{{ label() }}</p>
  `,
})
export class FavoriteCounter {
  count = signal(0)
  label = computed(() => (this.count() === 1 ? '1 favorite' : `${this.count()} favorites`))
}
```

:::

1. Where does each version keep the state, and how does the click change it?
2. Where is the derived text, and when is it recalculated?
3. How does each version say that it reacts to the click?
4. Which version can you read fastest with HTML, CSS and JavaScript, and why?

:::solution[Answers]
1. Vue keeps it in `ref(0)`, the click counts up with `count++`, and the template unwraps the ref by itself. In React, `useState(0)` returns the value and the function `setCount`, which sets a new value. In Angular, `signal(0)` holds the value, and `count.set(...)` sets a new one.
2. In Vue and Angular in `computed`, which recalculates only when `count` changes. In React, `label` is an ordinary constant that is created anew every time the function runs, because React calls the whole function again on every change.
3. Vue writes `@click`, React `onClick` with a function and Angular `(click)`. In every case it is the same `click` event of the button.
4. Usually Vue, because the template is ordinary HTML with a few additions and the script is ordinary JavaScript. In React the tags sit inside the JavaScript as JSX, and Angular adds TypeScript, a class and a decorator.
:::

## Exercises

::::exercise[Getting started]
One volunteer knows React, another one Angular. Name the Vue counterpart of `useState`, `@for`, `input()`, `children` and `signal`, and of a function that a parent component passes to its child component as a prop.

:::solution[Solution]
`useState` and `signal` correspond to `ref`, `@for` corresponds to `v-for`, and `input()` corresponds to a prop declared with `defineProps`. `children` corresponds to a slot. A function passed as a prop plays the role in React that an event with `defineEmits` plays in Vue. The child component reports something, and the parent decides what happens.
:::
::::

::::exercise[Going further]
Write the answer to the board of Lorraine Commons, six to ten sentences long. It meets the three acceptance criteria of the assignment.

:::solution[Solution]
For example this answer.

> We compared Vue, React and Angular by entry barrier, scope, spread and transfer. Vue is the quickest to learn for people who know HTML, CSS and JavaScript, and its router, state management and tools come from the same team. React is the most widespread. In the 2026 Developer Survey by Stack Overflow, 41.5% used it, compared to 17.2% for Vue. For routing and state, however, React relies on additional projects. Angular brings everything along but requires TypeScript and more prior knowledge. In State of JS 2025, 84% of those who had used Vue would use it again. We recommend Vue because new volunteers can get started quickly. If the association switched later, the code would have to be rewritten, but the split into components, the data and the workflows would stay the same.

The answer gives a source and a year for every number, does not hide React's strength and answers the question about switching.
:::
::::

::::exercise[Challenge]
In State of JS 2025, 52% have used Vue, while in the 2026 Developer Survey by Stack Overflow it is 17.2%. Explain the difference with at least two reasons and derive a rule for dealing with such numbers.

:::solution[Solution]
The surveys reach different audiences. State of JS mostly draws people who are interested in JavaScript and who often try several frameworks. Stack Overflow reaches developers of every kind, including many who never build user interfaces. The two surveys also ask different things. State of JS wants to know whether someone has ever used a framework, Stack Overflow what someone did extensive work in over the past year. That leads to a rule. Don't compare numbers from different surveys directly, compare only within the same survey, and always state who was asked and what.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A survey number gets passed on without source and year. | Always name the source, the year and the exact question, because the numbers change every year. |
| Downloads are read as the number of people using a framework. | Downloads count installations, automated ones included. They show a direction, not a head count. |
| One framework is considered the best. | Base the criteria on the task and the team, not on a ranking. |
| People claim that Vue teaches you nothing about React or Angular. | Components, props, events, state and routing exist everywhere, only the names change. |
| An AI assistant produces examples for Vue 2, for instance with `new Vue()`, `Vue.component()` or filters such as `{{ deposit \| chf }}`. | Insist on Vue 3 with `<script setup>`. Vue 2 has not been maintained since the end of 2023. |
| An AI assistant quotes numbers on how widespread frameworks are. | Check the numbers at the source. Without web search an assistant only knows the state of its training data, and even with web search it doesn't always reproduce numbers correctly. |

## Self-check

::::selfcheck
1. Compared with the SPA built by hand in part 2, what work does a framework take off an SPA?
2. How do Vue, React and Angular differ in the scope of their official ecosystem?
3. Why do npm download counts say little about how many people use a framework?
4. What are `ref`, `v-for` and props called in React and in Angular?

:::solution[Answers]
1. It keeps the page in step with the state and changes only what has changed, so input fields keep their focus. It inserts text from data as text, unless you explicitly ask for HTML. Components come on top.
2. In Vue, the router, state management, DevTools and testing tools come from the Vue team. React is a library for components, and the rest comes from other projects or from a framework such as Next.js. Angular ships everything from one source.
3. They count installations, including automated ones on build servers and installations as a dependency of other packages.
4. `ref` is `useState` in React and `signal` in Angular. `v-for` corresponds to `map` in JSX and to `@for`. Props are also called props in React and `input()` in Angular.
:::
::::

:::assignment
The board follows the recommendation, and Martina Hostettler replies with a single sentence. "Then go ahead, and do it in a way the next volunteer can find their way around."
:::
