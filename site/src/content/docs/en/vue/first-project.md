---
title: The first project
description: Setting up a Vue project with create-vue, understanding its files, single file components, createApp and mount, the Vue DevTools and linting.
sidebar:
  order: 2
---

:::assignment
The volunteer who works as a software developer has some advice for getting started. "Set up the project with the official tool, then it looks like any other Vue project." Martina Hostettler turned that into an assignment.

> As a volunteer, I want the app to be structured like a typical Vue project, so that new volunteers find their way around right away.

The acceptance criteria are:

1. The project is created with create-vue and uses JavaScript.
2. The start page shows the name of the association and the number of things in the catalog.
3. The opening hours live in a component of their own.
4. The Vue DevTools are available during development.
:::

:::goals
After this chapter you can

- set up and start a project with create-vue in JavaScript,
- explain the files of a Vue project and what each of them does,
- write a single file component with a template, a script and a style,
- explain how `createApp` and `mount` bring the app onto the page,
- use the Vue DevTools and the linter.

You need Node and npm from the [chapter "Setup"](../../start/setup/) and Vite from the [chapter "Tools"](../../spa/tools/).
:::

## A project with create-vue

create-vue is the official tool for new Vue projects. It sets up a project with Vite, which you know from part 2, and first asks you what the project should contain. You start it in the folder where the project should be created.

```bash
npm create vue@latest
```

The tool asks a few questions. For this course you answer them as follows, as of create-vue 3.20261210.1 from December 10, 2026.

1. Enter `lorraine-commons` as the name.
2. For "Use TypeScript?" choose No. The course uses JavaScript, while create-vue proposes TypeScript by default.
3. Among the features, select only "Linter". Router, Pinia and Vitest come in parts 6 to 8.
4. Leave the experimental features empty.
5. When asked whether to skip the example code, choose No so that you can look at it.

Then install the packages and start the development server.

```bash
cd lorraine-commons
npm install
npm run dev
```

At `http://localhost:5173/` a page appears with the Vue logo and the sentence "You did it!".

## The files of the project

create-vue sets up more files than the SPA from part 2. You know `index.html`, `package.json` and `vite.config.js` from the Vite project, and the others are new.

| File or folder | Purpose |
|---|---|
| `index.html` | the only HTML page, with the element `<div id="app">` and the script `src/main.js` |
| `src/main.js` | starts the app with `createApp` and `mount` |
| `src/App.vue` | the top component, from which the app grows |
| `src/components/` | further components, in the example `HelloWorld.vue` and `TheWelcome.vue` |
| `src/assets/` | CSS and images that Vite processes during the build |
| `public/` | files that Vite serves unchanged, such as `favicon.ico` |
| `vite.config.js` | the configuration of Vite with the plugins for Vue and the DevTools |
| `jsconfig.json` | tells the editor where the alias `@` points |
| `package.json` | the packages and the scripts `dev`, `build`, `preview` and `lint` |
| `eslint.config.js`, `.oxlintrc.json` | the rules for the linter |
| `.vscode/extensions.json` | recommends extensions for VS Code, among them "Vue (Official)" |

In the exercise projects of this part, the configuration of Vite looks like this. Compared with the create-vue project, only the block `test` for the tests has been added.

::code{file="exercises/03-vue/first-project/{lang}/vite.config.js"}

Without the plugin `vue()`, Vite couldn't translate files ending in `.vue`. The plugin `vueDevTools()` adds the DevTools to the page during development and is left out of the build. So that an import looks the same in every folder, `resolve.alias` makes `@` stand for the folder `src`.

## Single file components

A component in Vue is usually a single file component, or SFC. A file ending in `.vue` holds up to three blocks, the template with the structure, the script with state and logic, and the style with the appearance. Look at the smallest useful component and work out what it shows before you open it in the playground.

::playground{dir="examples/03-vue/first-component"}

The block `<script setup>` runs once, when Vue creates the component. The template can use everything declared at the top level of this block, constants, functions and imports. `{{ association }}` inserts the value of the constant as text, and the [next chapter](../template-syntax/) covers this syntax in more detail. The block `<style scoped>` applies to this component only.

A browser can't do anything with a `.vue` file, so Vite translates it into a JavaScript module with the Vue plugin. The template becomes a render function that creates the elements of the page, and the style becomes ordinary CSS.

![How a single file component gets onto the page. At the top the file App.vue with three blocks side by side, template for the structure, script setup for state and logic and style scoped for the looks. Below, Vite translates the file with the plugin for Vue into a JavaScript module with a render function and into CSS. main.js imports the module, creates the app with createApp and mounts it with mount into the element with the id app in index.html.](../../../../assets/figures/en/p3c2-sfc.svg)

## createApp and mount

The module `src/main.js` connects the component with the page.

::code{file="exercises/03-vue/first-project/{lang}/src/main.js"}

`createApp(App)` creates an app whose top component is `App`. The call `mount('#app')` then looks for the element with the id `app` on the page and replaces its content with what the component renders. From then on, Vue keeps the page in step with the state. Between the two calls you can set up the app further, and in part 6 this is where the router comes in. The CSS import brings in the rules that apply to the whole app.

## Using components

A component can use other components. You import the file in the script, and the component is ready to use as a tag of its own in the template. In the example, `App.vue` includes the opening hours.

::playground{dir="examples/03-vue/scoped-style"}

Both components have an `h2` heading, but only the one in `OpeningHours.vue` is red. With `scoped`, Vue adds an attribute such as `data-v-7ba5bd90` to every element of the component during translation, and the same attribute to every selector in its style. The rule therefore matches only elements of this component.

In a create-vue project, components live in the folder `src/components`. Instead of a path such as `../components/OpeningHours.vue` you write `@/components/OpeningHours.vue`. The alias `@` always points to `src`, no matter which folder the importing file sits in. Components get multi-word names in PascalCase, such as `OpeningHours`, so they can't be confused with HTML elements. `App` is the only exception.

## The Vue DevTools

While `npm run dev` runs, the page shows a small bar with two buttons at the bottom center. The button with the Vue logo opens the DevTools right inside the page. Under "Components" you see the tree of components and, next to it, the state of the selected component. You can change values there as well, and the page follows immediately. The button with the crosshair turns on the inspector. When you then move over the page, it shows which component an element belongs to, and a click opens the file in your editor.

The DevTools come from the plugin `vite-plugin-vue-devtools` and run only during development. The build leaves them out. For Chromium browsers and Firefox there is also the extension "Vue.js devtools", which adds a Vue tab to the browser's developer tools.

## Linting

A linter reads the code without running it and reports mistakes and suspicious spots. With the answer "Linter", create-vue sets up two of them, the fast Oxlint and ESLint with the rules for Vue. `npm run lint` runs both, one after the other, and lets them fix whatever can be fixed automatically. They report what remains with file, line and rule, for example like this.

```text
src/components/ItemList.vue
   5:7  error  'unused' is assigned a value but never used                   no-unused-vars
  10:5  error  Elements in iteration expect to have 'v-bind:key' directives  vue/require-v-for-key
```

The first message is about a variable that is never used. The second is about a list without a `key`, and the [next chapter](../template-syntax/) explains why Vue needs that key. In VS Code, the extension "ESLint" shows the same messages while you type, and "Vue (Official)" adds colors, completion and checks for `.vue` files. The exercise projects of the course do without the linter to keep the installation small. In a project of your own it is worth having.

## In code

In the example on the opening hours, you predict which heading gets which color before you change `scoped` and the imports. The last two questions need your create-vue project.

1. What color is the heading "Catalog" if you remove the word `scoped` in `OpeningHours.vue`? Try it in the playground.
2. Put `scoped` back and add a `<style>` block with `h2 { color: blue; }` to `App.vue`. Which heading turns blue, and why does the other one stay red?
3. Change the import in `App.vue` to `import Hours from './OpeningHours.vue'`. What do you have to adjust in the template?
4. Open the DevTools in your create-vue project and expand the component `TheWelcome` in the tree. How many `WelcomeItem` components does it contain, and where are they in `TheWelcome.vue`?
5. In your project, add the line `const unused = 1` to the script of `src/components/HelloWorld.vue` and the list `<ul><li v-for="n in 3">{{ n }}</li></ul>` to its template. Run `npm run lint`. Which messages appear, and how do you fix them?

:::solution[Answers]
1. Red, like the heading of the opening hours. Without `scoped`, the rule for `h2` applies to the whole app, "Catalog" in `App.vue` included.
2. "Catalog" turns blue, because the rule in `App.vue` has no `scoped` and applies to every `h2`. The heading of the opening hours stays red, because its selector with the attribute `data-v-` is more specific than `h2` alone and therefore wins.
3. The template then needs `<Hours />` instead of `<OpeningHours />`. The tag has to match the name you import the component under. Otherwise Vue reports `Failed to resolve component: OpeningHours`.
4. With the version of create-vue the course uses, `TheWelcome` contains five `WelcomeItem` components. In `TheWelcome.vue` the `<WelcomeItem>` tags follow one another in the template, each with content of its own, and the tree of the DevTools lists them in the same order.
5. The two messages from the section "Linting" appear, `no-unused-vars` for the variable and `vue/require-v-for-key` for the list, each with its file and line. You delete the variable and give the list a key, such as `:key="n"`. After that, `npm run lint` reports nothing.
:::

## Exercises

In the exercises you build the start page of the assignment in the project `exercises/03-vue/first-project/en` of the course repo, which is set up like a create-vue project. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

With `npm run dev` you see the app and the DevTools in the browser. At the start every test fails, and that is intended.

::::exercise[Getting started]
In `src/App.vue`, replace the example with the beginning of the catalog. The main heading reads "Lorraine Commons", and below it the page shows the number of things, such as "60 things in the catalog". Import the data with `import items from '../data/items.json'`, and the number is `items.length`.

:::solution[Solution]
The script imports the data with `import items from '../data/items.json'`, and the template shows the name and the number.

::code{file="exercises/03-vue/first-project/solution/{lang}/src/App.vue" lines="11-15"}

During the import, Vite turns the JSON file into an ordinary array. `{{ items.length }}` stands in the template so that the number comes from the data and grows with the catalog.
:::
::::

::::exercise[Going further]
Create the component `src/components/OpeningHours.vue`. It shows the heading "Opening hours" and below it "Wednesday 5 to 7 p.m." and "Saturday 10 a.m. to 1 p.m.". Give it a style of its own with `scoped` and include it in `App.vue` with the alias `@`.

:::solution[Solution]
::code{file="exercises/03-vue/first-project/solution/{lang}/src/components/OpeningHours.vue"}

`App.vue` gets the import `import OpeningHours from '@/components/OpeningHours.vue'`, and the template contains `<OpeningHours />`. A component without a script needs no block `<script setup>`.
:::
::::

::::exercise[Challenge]
Add a `footer` to `App.vue` that names the Vue version and the mode in which Vite runs the app, such as "Built with Vue 3.5.47, mode development". The version comes from `import { version } from 'vue'`, and you know the mode from the [chapter "Tools"](../../spa/tools/). What does the footer show after `npm run build` and `npm run preview`, and what in the tests?

:::solution[Solution]
::code{file="exercises/03-vue/first-project/solution/{lang}/src/App.vue"}

`import.meta.env.MODE` is `development` with `npm run dev`, `production` in the build and `test` in the tests. Vite writes the value into the code during translation, so the build says "production" for good. The constant `mode` is needed because the template only reaches values from the script and doesn't know `import.meta`.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| You picked Yes for "Use TypeScript?" by accident, and the project contains `.ts` files. | Create the project again and choose No. The course uses JavaScript. |
| You opened `index.html` directly in the browser, and the page stays empty. | Start the app with `npm run dev`. The browser can't read `.vue` files by itself. |
| The console says `Failed to resolve component: OpeningHours`. | Import the component in the script and spell its name the same way in the template. |
| VS Code colors `.vue` files wrongly or reports odd errors. | Install the extension "Vue (Official)" and disable the older extension Vetur. |
| An AI assistant suggests `vue create`. | That's the Vue CLI, which is in maintenance mode. New projects start with `npm create vue@latest`. |
| An AI assistant writes `new Vue({ el: '#app' })` or demands a single root element in the template. | Both come from Vue 2. In Vue 3, `createApp(App).mount('#app')` starts the app, and a template may have several roots. |

## Self-check

::::selfcheck
1. How do you answer the questions of create-vue for this course, and why?
2. What do `index.html`, `src/main.js` and `src/App.vue` do?
3. What does `scoped` do in a `<style>` block?
4. What does `@` stand for in an import, and where is that defined?

:::solution[Answers]
1. No for TypeScript, because the course uses JavaScript, only "Linter" among the features, because router, Pinia and Vitest come later, and keep the example code so you can look at it.
2. `index.html` is the only page and contains the element `#app`. `main.js` creates the app with `createApp` and mounts it there with `mount`. `App.vue` is the top component.
3. The rules apply only to the elements of this component. During translation Vue adds an attribute `data-v-` to the elements and to the selectors.
4. For the folder `src`. It is defined in `vite.config.js` under `resolve.alias`, and `jsconfig.json` tells the editor.
:::
::::

:::assignment
Next, Martina Hostettler wants to see the catalog in the new app. "Show all the things with their category and whether they're in right now, like in the version built by hand."
:::
