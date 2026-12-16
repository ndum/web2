---
title: Design patterns in SPAs
description: Patterns as a shared vocabulary, the observer behind reactivity, presentational and container components, dependencies through provide and inject, an adapter for the API, the store as a facade and strategies for sorting.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler wants to show the app at the general meeting.

> As a board member, I want to demonstrate the app at the general meeting, even if no server of the association runs there, so that the members can try it out.

The volunteer would also like a sort order by availability, and the new volunteer wonders why the card for a thing knows no store. The acceptance criteria are:

1. The stores get the API from outside and work with both the course API and a stand-in, with no change to their code.
2. A new sort order needs no change to the template.
3. The card for a thing works on every page without knowing a store.
:::

:::goals
After this chapter you can

- use design patterns as a shared vocabulary,
- recognize the observer pattern in Vue's reactivity,
- separate presentational components from containers,
- pass dependencies with `provide` and `inject`,
- write an adapter and strategies and use a store as a facade.
:::

## Patterns as a shared language

A design pattern describes a proven solution to a problem that comes up again and again in software design. Many patterns became widely known through the 1994 book "Design Patterns" by Gamma, Helm, Johnson and Vlissides, which describes 23 of them for object-oriented software. Their names make it easier to talk about code. "There's an adapter behind the stores" says in one sentence what would otherwise take a paragraph. In an SPA built with Vue, the patterns mostly take the shape of functions, modules and components and rarely that of classes.

## The observer in reactivity

In the observer pattern, every dependent object learns automatically when the object it depends on changes. Vue's reactivity works this way. Vue remembers [which effects read a reactive value](https://vuejs.org/guide/extras/reactivity-in-depth.html) and runs them again after the value changes. Rendering a component happens inside such an effect, and a `watch` is an observer you write yourself. [Deep dive 1.5](../../javascript/proxies/) built a small system of this kind with a proxy.

## Presentational and container components

A presentational component shows only what it receives as props and reports clicks as events. A container knows the stores and the API and passes the data down.

::playground{dir="examples/08-architecture/presentational-container"}

Dan Abramov described this split for React in 2015, in his article [Presentational and Container Components](https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0). In 2019 he added a note that he no longer recommends it, because Hooks can move stateful logic out of a component without the split. In Vue, composables do the same. The idea still helps wherever one component appears in several places. In the running case app, the catalog and the favorites show the same `ItemCard`, which knows no store, and each page decides what a click on "Favorite" means. Not every component has to be one or the other.

## Dependencies with provide and inject

A dependency is anything a piece of code needs to do its job, such as the API that a store calls. With dependency injection, the code doesn't fetch that dependency itself but receives it from outside. The [Vue documentation](https://vuejs.org/guide/components/provide-inject.html) offers `provide` and `inject` for this, and a value given with `app.provide` is available to the whole app.

::playground{dir="examples/08-architecture/api-adapter"}

`App.vue` only calls `useApi()` and has no idea which implementation `main.js` provided. The running case app does the same for its stores in `main.js`.

::code{file="case/08-architecture/{lang}/src/main.js" lines="10-18"}

Pinia runs a setup store in the context of the app, so `inject` works inside a store as well. The running case app wraps the call in a function that complains when nobody provided an API.

::code{file="case/08-architecture/{lang}/src/api/index.js" lines="9-23"}

The key is a `Symbol` that other files import. A symbol can't collide with any other key, which is why the Vue documentation recommends [symbol keys](https://vuejs.org/guide/components/provide-inject.html#working-with-symbol-keys) for larger apps. Tests provide the same API or a stand-in and can then use the real stores.

## An adapter for the API

An adapter translates one interface into the one that another part of the code expects. The stores expect functions like `loadItems()` that answer with `ok`, `status` and `data`. For the course API, `createHttpApi` turns addresses, methods, status codes and JSON into exactly that, as [chapter 8.1](../structure-and-layers/) showed. `createMemoryApi` gives the same answers from the browser's memory and needs no server. Which of the two the app gets is decided in `createApi`, and no store can tell the difference. The demo for the general meeting in [chapter 8.6](../build-and-deployment/) therefore runs the very same app on `createMemoryApi`.

## The store as a facade

A facade gives a whole subsystem one simple entry point. The catalog store offers the things, a status and the actions `load` and `markReturned`. How it loads, how the API answers and which message appears after an error stay hidden from the pages.

::code{file="case/08-architecture/{lang}/src/features/catalog/catalogStore.js" lines="6-25"}

Pinia doesn't use the word facade, but a store that loads its own data and exposes only finished values and actions plays that role. If the way the catalog loads changes, only the store changes, and the pages stay as they are.

## Strategies for sorting

A strategy is one of several interchangeable ways to do the same task. Here each sort order is a function that compares two things, and the page picks one of them instead of knowing every sort order itself.

::playground{dir="examples/08-architecture/sort-strategies"}

The running case app keeps its sort orders in `src/features/catalog/sorters.js` and builds the menu from them. Sorting by availability is just one more entry, and the template of the catalog stays as it was.

## In your project

Reach for a pattern once you have the problem it solves. An adapter pays off as soon as you have an API that you may want to swap later or replace in tests. Name the pattern in your README or in an architecture decision, so your teacher knows what to look for in the screencast.

## In code

The first three questions use the examples above, the last two the running case app. Write down what you expect before you change anything.

1. In the first example, let every `ItemCard` track with a `ref` of its own whether it's a favorite, instead of emitting the event, and remove the prop `favorite`. What does the number at the top show after you click three different cards?
2. In the example with the adapter, replace the call `createMemoryApi()` in `main.js` with `createBrokenApi()`. What changes in `App.vue`, and what changes on the page?
3. In the example with the strategies, add the sort order "Deposit, highest first". Which files do you edit?
4. The course API starts delivering the things in a different format. Which files of the running case app change?
5. Later on, the catalog should also show donations that arrive through a second function of the API. Where do you change the running case app, and which pages notice?

:::solution[Answers]
1. The top still reads `Favorites: 0`. Each card knows only its own state, and since no card emits an event anymore, `App.vue` never hears about a click. The container holds the state because it is the only part that sees all the cards.
2. `App.vue` stays the same, and you only adjust the import and the call in `main.js`. Instead of the list, the page shows the message "The server cannot be reached." with `role="alert"`, because `App.vue` simply evaluates whatever `loadItems` returns.
3. Only `sorters.js`. A new entry with `label: 'Deposit, highest first'` and `compare: (a, b) => b.deposit - a.deposit || byName(a, b)` shows up in the menu by itself, since `App.vue` builds the menu from the entries.
4. Only `src/api/http.js`, where `loadItems` translates the new format into the app's format, like `toItem` in going further below. The stores, the pages and the stand-in `memory.js` stay the same. The stand-in for the course API in `tests/fake-api.js` switches to the new format, so the tests cover the translation.
5. The layer for the API gets a second function, and `load` in the catalog store calls both and merges the lists into `items`. No page notices. They keep reading `items`, and `App.vue` keeps showing `status` and `error`, because the store is their facade.
:::

## Exercises

In the exercises, you split a catalog into a presentational component and a container, write an adapter for a foreign data format and sort with strategies. The project is in the folder `exercises/08-architecture/patterns/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
`ItemCard.vue` fetches the favorites store itself, so it can't be shown without Pinia. Turn it into a presentational component with the props `id`, `name`, `category`, `deposit` and `favorite` that reports a click on "Favorite" as the event `toggle-favorite` with the thing's number. The catalog page becomes the container that knows the store.

:::solution[Solution]
::code{file="exercises/08-architecture/patterns/solution/{lang}/src/components/ItemCard.vue"}

The page passes the state with `:favorite="favorites.isFavorite(item.id)"` and calls the store with `@toggle-favorite="favorites.toggle"`.
:::
::::

::::exercise[Going further]
The association is trying out a lending software. It delivers its things in `public/things.json` in a format of its own, with `itemId`, `title`, `group`, the deposit in cents as `depositCents` and the return date as `returnDate`. Write a function `toItem(thing)` in `src/api/adapter.js` that turns such a thing into an item in the app's format, and make `fetchItems()` return only items like that. Afterwards, no component knows the other format.

:::solution[Solution]
::code{file="exercises/08-architecture/patterns/solution/{lang}/src/api/adapter.js"}

::code{file="exercises/08-architecture/patterns/solution/{lang}/src/api/items.js"}

If the lending software changes its format, only the adapter has to change.
:::
::::

::::exercise[Challenge]
The page sorts with one `if` per sort order, and the menu is written out in the template. Create the strategies `name`, `deposit` and `availability` in `src/sorters.js`, each with a `label` and a `compare`, and build the menu from these entries. Sorted by availability, the things that are in come first, followed by the rest in order of their return date.

:::solution[Solution]
::code{file="exercises/08-architecture/patterns/solution/{lang}/src/sorters.js"}

::code{file="exercises/08-architecture/patterns/solution/{lang}/src/views/CatalogView.vue" lines="18-26"}

A thing that's in has no date. `?? ''` turns that into an empty string, which sorts before every date.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A pattern used without its problem only makes the code longer. | Introduce a pattern once the problem it solves shows up. |
| A presentational component calls a store and can no longer be shown or tested on its own. | Pass data in as props and report clicks as events. |
| `inject` returns `undefined`. | `provide` is missing or uses a different key. Import the key as a `Symbol` from one file. |
| Fields of the other API show up in components. | Only the adapter knows the other format. |
| Every new sort order adds another `if` to the page. | Put each sort order into a table as a strategy. |
| An AI assistant suggests a global event bus with `$on`. | Vue 3 [removed `$on`](https://v3-migration.vuejs.org/breaking-changes/events-api.html). Use props and events, `provide` and `inject` or a store. |

## Self-check

::::selfcheck
1. What does a design pattern describe, and what are its names good for?
2. Where does the observer pattern show up in Vue?
3. How does a presentational component differ from a container?
4. Why don't the stores change when the app gets a stand-in for the API?

:::solution[Answers]
1. A proven solution to a recurring problem. Its name lets you refer to the whole solution in a single word.
2. In reactivity. Effects such as rendering a component or a `watch` read reactive values and run again after a change.
3. The presentational component gets everything through props and reports events. The container knows the stores and the API.
4. They only call API functions that both adapters offer in the same way, and they get their API through `inject`.
:::
::::

:::assignment
As the new volunteer reads on through the code, she runs into decisions whose reasons nobody fully remembers.
:::
