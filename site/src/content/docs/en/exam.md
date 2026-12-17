---
title: Exam
description: How the exam after part 7 is built, which competences it covers and which subject areas and learning goals belong to it.
---

After part 7 you take a 90-minute exam. It covers competences 1 to 7 from parts 0 to 7 with knowledge questions and practical tasks on code. The only material you may bring is a summary you wrote yourself, two A4 pages at most. There is no practice exam. How the exam and the [project](../project/assignment/) add up to the module grade is explained on the [assessment](../assessment/) page, and your teacher will tell you how the exam itself runs.

## Structure of the exam

The exam has two parts.

1. In the knowledge questions, you explain terms and how they relate, predict what a short piece of code prints or displays, and justify decisions, such as whether a value belongs in a component, a composable or a store.
2. In the practical tasks, you read, complete and fix code, for example a component with props and events, a route with a parameter, a watcher or a store.

Apart from your summary, you may not use notes, the internet or AI tools. Make sure you can write the common functions without looking them up, such as `defineProps`, `defineEmits`, `v-model`, `computed`, `watch`, `useRoute` and `defineStore`.

## Competences

The course is built around nine competences. The exam covers the first seven, which you develop in parts 0 to 7. After part 7 you can:

1. Use the JavaScript features that SPA frameworks rely on, such as modules, destructuring, array methods and `async` and `await`
2. Explain how an SPA is built and how it works, and tell it apart from web pages that the server renders
3. Break an interface down into components and connect them with props, events and slots
4. Use the reactivity of Vue on purpose and move reusable logic into composables
5. Build client-side routing with params, nested routes and guards
6. Place state on purpose (local, global, on the server or in the address) and manage shared state with Pinia
7. Load and save data through an HTTP API and handle loading, error and empty states along the way

Competences 8 and 9 come into play in your project, where you design, structure and test an SPA of your own and use AI tools responsibly. Part 8 supports you there as optional self-study. The project also builds on competences 3 to 7.

## Subject areas and learning goals

The following sections go through the course part by part. Each one names the competences of its part and sums up the learning goals of its chapters, which every chapter lists in full at its start.

### Part 0, Getting started

Part 0 sets up your working environment. After the chapter [Setup](../start/setup/), you can install a project, start it, run its tests and read errors in the DevTools console, which every practical task requires. The exam takes for granted the JavaScript basics that the [entry test](../start/entry-test/) asks about.

### Part 1, JavaScript for SPAs

Part 1 serves competence 1. Loading data with `fetch` also counts toward competence 7.

| Chapter | You can … |
|---|---|
| [Modules and packages](../javascript/modules/) | split code with `export` and `import`, describe a project with `package.json`, install packages, run scripts and explain what the lock file is for |
| [Values and references](../javascript/values-and-references/) | tell primitive values and objects apart when assigning them, make shallow and deep copies of objects and arrays and change data without changing the original |
| [Functions and arrays](../javascript/functions-and-arrays/) | read callbacks, analyze lists with `map`, `filter`, `find`, `some`, `every` and `reduce`, sort without changing the original and write functions that build functions |
| [Asynchronous JavaScript](../javascript/async/) | predict the order of timers and promises, work with `async` and `await`, load data with `fetch`, tell server errors from network errors, show loading and error states and abort requests |

### Part 2, SPA basics

Part 2 serves competence 2.

| Chapter | You can … |
|---|---|
| [Web pages and web apps](../spa/web-pages-and-web-apps/) | explain how a multi-page website and an SPA load pages, place server-side rendering and statically generated pages, name the costs of an SPA and decide with reasons whether an SPA is worth it |
| [An SPA by hand](../spa/spa-by-hand/) | build an interface from state and a render function, change the state through events, insert text safely into HTML and build a router on the hash of the address |
| [Tools](../spa/tools/) | develop and build an SPA with Vite, explain the dev server and hot module replacement, forward requests through a proxy, set environment variables and the base path and inspect requests in the DevTools |

### Part 3, Getting started with Vue

Part 3 lays the foundation for competences 3 and 4.

| Chapter | You can … |
|---|---|
| [Frameworks compared](../vue/frameworks/) | explain the work a framework takes off an SPA, compare Vue, React and Angular, read survey numbers together with their limits and match the terms of the three frameworks |
| [The first project](../vue/first-project/) | create a project with create-vue, explain its files, write a single file component, explain `createApp` and `mount` and use the Vue DevTools |
| [Template syntax](../vue/template-syntax/) | bind values, attributes, classes and styles, show things conditionally with `v-if` and `v-show`, render lists with `v-for` and `key` and react to events with `v-on` |
| [Reactive state](../vue/reactive-state/) | explain why a plain variable does not update the page, hold state with `ref` and `reactive`, derive values with `computed` and choose between a function and a computed value |
| [Forms](../vue/forms/) | bind fields with `v-model` and its modifiers, submit a form with `@submit.prevent`, validate input and show errors so that everyone notices them |

### Part 4, Components

Part 4 serves competence 3.

| Chapter | You can … |
|---|---|
| [Breaking down an interface](../components/breaking-down/) | break an interface down into a tree of components with one job each, name and file the components and decide which component owns a piece of state |
| [Props](../components/props/) | declare props and their types with `defineProps`, pass values as text or as expressions, use required props and defaults and explain why data only flows from parent to child |
| [Events and v-model](../components/events-and-v-model/) | declare, emit and validate events with `defineEmits`, react to them in the parent and implement `v-model` on your own components with `defineModel` |
| [Slots](../components/slots/) | pass content through default slots, fallback content, named slots and scoped slots and build a page frame and an accessible dialog |
| [Provide and inject](../components/provide-and-inject/) | provide values with `provide` and receive them with `inject`, keep the keys in a file of their own, apply the rules for designing components and move content with `Teleport` |

### Part 5, Reactivity and composables

Part 5 serves competence 4.

| Chapter | You can … |
|---|---|
| [Reactivity in detail](../reactivity/in-detail/) | explain how Vue tracks dependencies, find bugs with copied values and replaced objects, keep fields connected with `toRef` and `toRefs`, use `shallowRef` and wait for the updated page with `nextTick` |
| [Watchers](../reactivity/watchers/) | react to changes with `watch` and `watchEffect`, use the options `immediate`, `deep` and `once`, clean up with `onWatcherCleanup` and choose between `computed`, `watch` and `watchEffect` |
| [Lifecycle and template refs](../reactivity/lifecycle/) | name the hooks of a component in order, reach elements with `useTemplateRef`, set the focus and add and clean up listeners and timers |
| [Composables](../reactivity/composables/) | move state and logic into a composable, follow the rules for names, calls and return values, accept arguments with `toValue` and judge when a library such as VueUse fits |

### Part 6, Routing

Part 6 serves competence 5.

| Chapter | You can … |
|---|---|
| [Vue Router](../routing/vue-router/) | set up an app with Vue Router, show pages with `RouterView` and link them with `RouterLink`, name routes, style active links and tell history mode from hash mode |
| [Params and query](../routing/params-and-query/) | define and read routes with params, pass params as props, read and write the query and navigate with `router.push` and `router.replace` |
| [Nested routes and layouts](../routing/nested-routes/) | build child routes and layouts with their own `RouterView`, set a start page for a section and tell active links from exactly active ones |
| [Navigation guards](../routing/navigation-guards/) | describe how a navigation runs, write global guards and guards for single routes, return to the original target after signing in and explain why a guard in the browser protects no data |
| [Lazy loading and 404](../routing/lazy-loading-and-404/) | define a route for unknown addresses, load routes on demand, control scrolling with `scrollBehavior` and set the title and the focus after a navigation |

### Part 7, State and data

Part 7 serves competences 6 and 7.

| Chapter | You can … |
|---|---|
| [State in the right place](../state/where-state-belongs/) | tell local, shared and global state, data from the server and state in the address apart, lift state into the parent or move it into a module and explain when an app needs no store |
| [Pinia](../state/pinia/) | set up Pinia, write a setup store with state, getters and actions, take it apart with `storeToRefs`, use it in other stores and in guards and test stores |
| [Data from an API](../state/data-from-an-api/) | load data in an action, show loading, error and empty states, send data as JSON, evaluate the answers of the API, abort requests and explain when CORS is needed |
| [Persistence](../state/persistence/) | keep values as JSON in `localStorage` and `sessionStorage`, connect a store to the browser storage, keep tabs in sync, explain what never belongs in that storage and ask the server about a sign-in after a reload |

## Not part of the exam

The five deep dives are not part of the exam. They consist of the two chapters [Proxies and getters](../javascript/proxies/) and [Server state libraries](../state/server-state/) and the three boxes [Destructuring props](../components/props/#deep-dive-destructuring-props), [Dynamic components and KeepAlive](../components/provide-and-inject/#deep-dive-dynamic-components-and-keepalive) and [File-based routing](../routing/vue-router/#deep-dive-file-based-routing). The [optional topics](../optional/overview/), the optional part 8 and [chapter 0.3](../start/tools-and-ai/) on tools and AI aren't part of it either. The [JS workshop](../js/) is no subject area of its own, but every task relies on its basics.

## Preparation

Every part ends with a competence grid. Work through its checks without looking anything up, and revisit the rows where you feel unsure. Each grid is followed by review exercises whose solutions you can expand. The grids of parts 0 to 7 are on these pages.

- [Competence grid for part 0](../start/competences/)
- [Competence grid for part 1](../javascript/competences/)
- [Competence grid for part 2](../spa/competences/)
- [Competence grid for part 3](../vue/competences/)
- [Competence grid for part 4](../components/competences/)
- [Competence grid for part 5](../reactivity/competences/)
- [Competence grid for part 6](../routing/competences/)
- [Competence grid for part 7](../state/competences/)

To prepare for the knowledge questions, use the self-checks at the end of every chapter and the questions in the sections "In code". Write down your answer to each question first, and only then expand the answers. Wherever you were off, read that section of the chapter again.

To prepare for the practical tasks, solve the exercises of the chapters a second time without peeking at the solutions, and check your result with the tests of the exercise projects. Your summary will be your only material, so practice writing the most common building blocks from memory, such as a component with props and an event, a route with a parameter, a watcher and a store. For practice without an editor, turn to the review exercises below the grids, where you predict what code prints, find mistakes, fill in gaps and justify decisions.

The folder `case` in the course repo holds the running case app as it stands after each part, so you can see Martina Hostettler's assignments as finished code. Bring the questions the grids raised to class before the exam, because the exam itself starts without a round of questions.

Your summary should hold whatever you find hard to remember. Choosing what goes into it is good revision in itself.
