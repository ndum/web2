---
title: TypeScript with Vue
description: Describing props, events and data with types, checking them with vue-tsc and choosing a version of TypeScript that works with Vue.
sidebar:
  order: 1
---

TypeScript adds types to JavaScript. You state what shape a value has, and a tool checks before the app ever runs whether the code matches. The course uses JavaScript, but create-vue asks whether you want TypeScript when it sets up a project. In a TypeScript project, every single file component starts with `<script setup lang="ts">`.

## In your project

Writing your whole project in TypeScript earns no points of its own in the [project assignment](../../project/assignment/). It pays off once your project has more than a handful of components or receives data from an API. Your editor then warns you as you type when a prop is missing, an event passes the wrong data or a field from the API has a different name. Plan some extra time, since you write the types yourself first. Vite only strips TypeScript down to JavaScript and checks no types, which is the job of vue-tsc.

## A small example

The example under `optional/typescript/en` is a simplified catalog written in TypeScript, with cards, a search and favorites as in parts 3 to 5. An interface describes a thing the way the course API delivers it.

::code{file="optional/typescript/{lang}/src/types.ts"}

The card declares its props and its event with types, where JavaScript would use objects like `{ type: Boolean }`. Writing `favorite = false` while destructuring the props sets the default. `defineEmits` describes the event as a list of the values it sends along.

::code{file="optional/typescript/{lang}/src/components/ItemCard.vue" lines="1-13"}

In `App.vue`, a `ref` only needs a type where its initial value doesn't reveal one. An empty array would otherwise get the type `never[]`, and no value could go into it.

::code{file="optional/typescript/{lang}/src/App.vue" lines="1-18"}

`npm run type-check` runs vue-tsc. If the template passes a string instead of a boolean to the card's `favorite`, vue-tsc reports the error with its line and column.

```text
src/App.vue(28,33): error TS2322: Type 'string' is not assignable to type 'boolean | undefined'.
```

`npm run build` checks the types first and only then builds. Pay attention to the version of TypeScript. TypeScript 7 is a new implementation written in Go that vue-tsc doesn't work with, and the TypeScript team advises Vue projects to stay on version 6 for now. The example pins 6.0.3 for this reason. If you install TypeScript without naming a version, you get version 7, and vue-tsc stops working.

## Official links

- [Vue documentation, TypeScript](https://vuejs.org/guide/typescript/overview.html)
- [Vue documentation, TypeScript with the Composition API](https://vuejs.org/guide/typescript/composition-api.html)
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Announcement of TypeScript 7](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
