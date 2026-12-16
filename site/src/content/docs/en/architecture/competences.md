---
title: Competence grid for part 8
description: What you can do after part 8, how to check it on your own, and the state of the app at the end of the part.
sidebar:
  label: Competence grid
  order: 9
---

Part 8 is optional. This grid helps you judge whether you can apply its chapters in your own project. Go through it row by row and solve each check without looking anything up. Afterwards, compare your answer with the section that the last column links to and with the exercises and solutions of that chapter. The review exercises below the grid come with their own solutions, which you can expand.

| I can … | Check | Look it up |
|---|---|---|
| organize an app by feature | Sort an app with a catalog and favorites by feature and explain where the card for a thing belongs. | [Project structure and layers](../structure-and-layers/#folders-by-feature) |
| name the layers of an SPA | Draw the layers of the running case app and the direction of their imports. | [Project structure and layers](../structure-and-layers/#layers) |
| check the rules of a project structure with a test | Write a test that reports any `fetch` outside `src/api`. | [Project structure and layers](../structure-and-layers/#checking-the-rules) |
| separate presentational and container components | Make a card independent of every store. | [Design patterns in SPAs](../design-patterns/#presentational-and-container-components) |
| pass dependencies with `provide` and `inject` | Give a store the API through `inject` and replace it in a test. | [Design patterns in SPAs](../design-patterns/#dependencies-with-provide-and-inject) |
| write an adapter and strategies | Translate a foreign format with an adapter and sort with a table of strategies. | [Design patterns in SPAs](../design-patterns/#an-adapter-for-the-api) |
| record an architecture decision | Write an ADR with status, context, decision and consequences. | [Recording architecture decisions](../architecture-decisions/#the-structure) |
| supersede a decision | Supersede an ADR with a new one without deleting the old one. | [Recording architecture decisions](../architecture-decisions/#a-decision-supersedes-another) |
| test components through their behavior | Test a form through input, messages and events. | [Testing](../testing/#testing-a-component) |
| test stores with a replaced `fetch` | Test a store that sends a request, without a server. | [Testing](../testing/#testing-a-store-and-replacing-fetch) |
| check my tests with mutants | Explain what a mutant that passes all tests says about your tests. | [Testing](../testing/#checking-tests-with-mutants) |
| name and label controls | Give a name to a button that only shows a symbol. | [Accessibility](../accessibility/#names-for-buttons-and-links) |
| set the focus after a change | Move the focus to the next entry after removing one. | [Accessibility](../accessibility/#the-focus-after-a-change) |
| announce status messages | Announce the number of hits in a live region. | [Accessibility](../accessibility/#status-messages) |
| build an SPA for GitHub Pages | Set the base path and `404.html` for a project page. | [Build and deployment](../build-and-deployment/#a-fallback-page-for-github-pages) |
| use environment variables and modes | Explain which files `vite build --mode demo` reads and which of their values reach the browser. | [Build and deployment](../build-and-deployment/#environment-variables-and-modes) |
| write a workflow that tests, builds and publishes | Write a workflow for GitHub Pages that publishes nothing when a test fails. | [Build and deployment](../build-and-deployment/#a-github-actions-workflow) |
| spot and translate Vue 2 patterns | Translate a filter and `this` in `<script setup>` into Vue 3. | [Reviewing AI-generated code](../reviewing-ai-code/#vue-2-patterns) |
| fix lost reactivity and changed props | Find a directly destructured store and a changed prop in suggested code. | [Reviewing AI-generated code](../reviewing-ai-code/#lost-reactivity) |
| check suggested code with a checklist | Check a piece of Vue code with the checklist and name the source of every finding. | [Reviewing AI-generated code](../reviewing-ai-code/#a-checklist) |
| write an `AGENTS.md` for my project | Name four details that belong in the `AGENTS.md` of a Vue project. | [Building with AI agents](../building-with-agents/#an-agentsmd-for-your-project) |
| give an agent the architecture and the patterns | Write the first request for a new project with the stack, the layers, the adapter and the tests, asking for a plan first. | [Building with AI agents](../building-with-agents/#setting-the-architecture) |
| write a skill of my own and check third-party skills | Write the front matter of a skill `write-tests` and name what you read in a third-party skill before using it. | [Building with AI agents](../building-with-agents/#a-skill-of-your-own) |
| keep every step of an agent in check with tests and the diff | List the six steps of the routine and say what you watch for in particular in the diff. | [Building with AI agents](../building-with-agents/#checking-every-step) |

These skills help you give your project a clear structure, tests and accessibility. The [exam](../../exam/) doesn't cover part 8.

## Review exercises

These exercises review part 8. Solve them without an editor and without looking anything up before you open the solution.

::::exercise[Find the error]
This page lives in `src/features/catalog/ItemView.vue` of the running case app. Which two rules of the structure does it break, and how do you fix them?

```vue
<script setup>
import { onMounted, ref } from 'vue'

import { useReservationsStore } from '@/features/reservations/reservationsStore.js'

const props = defineProps({ id: { type: Number, required: true } })
const reservations = useReservationsStore()
const item = ref(null)

onMounted(async () => {
  const response = await fetch('/api/en/items')
  item.value = (await response.json()).find((thing) => thing.id === props.id)
})
</script>
```

:::solution[Solution]
The page imports the store without going through the feature's `index.js`. The right import is `import { useReservationsStore } from '@/features/reservations'`. It also calls `fetch` outside `src/api`, although only the layer for the API should know the addresses of the course API. So the page gets the thing from the catalog store instead, for example with `useCatalogStore().byId(props.id)`. The architecture test names the file for both rules.
:::
::::

::::exercise[Predict]
What does the program print? Write down both lines.

::code{file="examples/08-architecture/review/{lang}/sorters.mjs" run="false"}

:::solution[Solution]
```text
deposit: Drill, Jigsaw, Beer bench set, Tent for four, Bike trailer, Projector
availability: Drill, Jigsaw, Projector, Beer bench set, Bike trailer, Tent for four
```

With the same deposit, `byName` decides, which puts the drill before the jigsaw. For availability, `null` turns into an empty string that sorts before every date, so the things that are in come first. The bike trailer and the tent are both back on 11/12/2026, and there the name decides again.
:::
::::

::::exercise[Justify]
ADR 4 of the running case app records that the app reaches the course API through Vite's proxy. Later, a server of the association delivers the app and the API at the same address, and the proxy goes away. What happens to ADR 4, and what goes into the new ADR? Justify both.

:::solution[Solution]
ADR 4 stays, and its status reads "Superseded by ADR 8" with a link. Anyone who later wonders why the app once needed a proxy finds the reason there, namely the two origins during development. The new ADR gets the next free number, 8, and says in its status that it supersedes ADR 4. Its context describes the server that delivers the app and the API together, the decision states the new approach in full sentences, and the consequences list the pros and cons.
:::
::::

::::exercise[Predict]
The program runs two tests against the correct limit of seven days and against three mutants. What does it print? Which two tests are missing so that every mutant gets caught?

::code{file="examples/08-architecture/review/{lang}/mutants.mjs" run="false"}

:::solution[Solution]
```text
MAX_DAYS = 7: all tests pass
MAX_DAYS = 6: all tests pass
MAX_DAYS = 9: all tests pass
MAX_DAYS = 10: 1 test fails
```

Three days are allowed under each of these limits, and the test with ten days only fails once the limit itself allows ten days. The mutants 6 and 9 go unnoticed. A test with exactly seven days, which are allowed, catches the limit 6, and a test with eight days, which aren't, catches the limits 9 and 10. A test should therefore check a limit from both sides.
:::
::::

::::exercise[Complete]
The helper calls a composable inside a small app so that `inject` works. Fill in the gaps (1) to (3) so that the test passes.

```js
import { createApp } from 'vue'
import { expect, it } from 'vitest'

import { apiKey, useApi } from '../src/api/index.js'
import { createMemoryApi } from '../src/api/memory.js'

function withSetup(composable, provides = {}) {
  let result
  const app = createApp({
    setup() {
      // (1)
      return () => {}
    },
  })
  for (const key of Reflect.ownKeys(provides)) app.provide(key, provides[key])
  // (2)
  return [result, app]
}

it('gives useApi the API that the app provides', () => {
  const api = createMemoryApi()
  const [result, app] = withSetup(() => useApi(), /* (3) */)
  expect(result).toBe(api)
  app.unmount()
})
```

:::solution[Solution]
1. `result = composable()` calls the composable in `setup`, while Vue sets up the component.
2. `app.mount(document.createElement('div'))` mounts the app, and only then does `setup` run.
3. `{ [apiKey]: api }` gives the app the stand-in under the key that `useApi` reads.

The values are in place before the app is mounted, because `inject` reads them in `setup`. The whole helper is in the chapter [Testing](../testing/#testing-composables).
:::
::::

::::exercise[Find the error]
This search is hard to use with a screen reader. Find the two mistakes and fix them.

```vue
<template>
  <input v-model="query" type="search" placeholder="Search">
  <p v-if="query" role="status">{{ hits.length }} things found</p>
</template>
```

:::solution[Solution]
The field only has a placeholder. It disappears while you type and usually doesn't reach the required contrast, so the field needs a `label` that points to its `id` with `for`. Because of `v-if`, the live region only appears together with its first message, so it stays silent. It has to be on the page from the start, and only its content changes.

```vue
<template>
  <label for="search">Search</label>
  <input id="search" v-model="query" type="search">
  <p role="status">{{ hits.length }} things found</p>
</template>
```
:::
::::

::::exercise[Justify]
The demo on the course site runs in hash mode. Your own project, on the other hand, can run in history mode on GitHub Pages if it brings a `404.html`. Justify both decisions.

:::solution[Solution]
The demo lives in a folder of the course site, and that site's `404.html` belongs to the course. So the demo can't bring a fallback page of its own there. The browser never sends the part after `#` to the server, so every address of the demo also works on a reload. Your project lives in a repository of its own, and you decide on the `404.html` of its page on GitHub Pages yourself. As a copy of `index.html`, it starts the app at every address, and the addresses stay free of `#`.
:::
::::

::::exercise[Find the error]
An AI assistant suggested this list of overdue loans. The store replaces its list `loans` as soon as the loans are loaded. Find the two mistakes and fix them.

```vue
<script setup>
import { computed } from 'vue'

import { useLoansStore } from '@/stores/loans.js'

const { loans } = useLoansStore()
const overdue = computed(() => loans.filter((loan) => loan.until < '2026-11-18'))
</script>

<template>
  <ul>
    <li v-for="loan in overdue" :key="loan.id">{{ loan.name }}, {{ loan.until | date }}</li>
  </ul>
</template>
```

:::solution[Solution]
Destructuring the store directly grabs the list it holds at that moment and loses the connection to the store. Once the store replaces that list after loading, the page keeps showing the old, empty one. `storeToRefs` keeps the connection, and the computed value then reads `loans.value`. The filter `| date` comes from Vue 2. In Vue 3, `|` is a bitwise OR, and as soon as the list has entries, a 0 appears instead of the date. A plain function takes over the filter's job.

```vue
<script setup>
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import { useLoansStore } from '@/stores/loans.js'

const { loans } = storeToRefs(useLoansStore())
const overdue = computed(() => loans.value.filter((loan) => loan.until < '2026-11-18'))
const formatDate = (day) => new Date(day).toLocaleDateString('en-US', { timeZone: 'UTC' })
</script>

<template>
  <ul>
    <li v-for="loan in overdue" :key="loan.id">{{ loan.name }}, {{ formatDate(loan.until) }}</li>
  </ul>
</template>
```
:::
::::

::::exercise[Find the error]
This `AGENTS.md` is meant to explain the project to an agent. Find the three places that lead it astray.

```markdown
# Loans

## Commands

- `npm run serve` starts the app
- `npm test` runs the tests

## Rules

- If a test fails, adjust it
- Install packages wherever they save work
```

:::solution[Solution]
`npm run serve` dates from Vue CLI, while projects with Vite start with `npm run dev`. The first rule lets the agent adjust tests instead of improving the code, so passing tests no longer mean anything. The second rule invites it to install a package for every small job, although new packages should need asking first. `npm run build` is also missing, the command the agent uses to check that the app builds.
:::
::::

## The app after part 8

The app that Martina Hostettler's assignments in this part produced is in the folder `case/08-architecture/en` of the course repo. Its files are sorted by feature, only `src/api` talks to the server, and the stores get the API from `main.js`. The decisions are written down in `docs/adr`. You can use the app with the keyboard and with a screen reader, and its [demo](../../../demo/en/) runs on the course site without a server. The tests in the folder `tests` cover the wishes from all parts as well as the rules of the structure and the accessibility.

```bash
npm install
npm test
npm run demo
```
