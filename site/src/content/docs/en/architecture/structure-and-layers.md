---
title: Project structure and layers
description: Folders by kind or by feature, the layers of an SPA from the app shell down to the API, imports that point one way, shared code, one interface per feature and a test that guards these rules.
sidebar:
  order: 1
---

:::assignment
A second volunteer started working on the app a week ago. She writes to Martina Hostettler that she can't find her way around the code.

> As a new volunteer, I want to find everything that belongs to one part of the app in one place, so that I can change the requests without knowing the whole app.

The first volunteer agrees with her. The files for reservation requests are spread over four folders, and the addresses of the course API turn up in several stores. The acceptance criteria are:

1. Everything that belongs to a feature lives in one folder.
2. Only one layer knows the addresses of the API and calls `fetch`.
3. A test reports when someone breaks one of these rules.
:::

:::goals
After this chapter you can

- compare folders by kind with folders by feature,
- name the layers of an SPA and keep their dependencies pointing one way,
- keep shared code apart from the features,
- give a feature an interface,
- check the rules of a project structure with a test.
:::

## Folders by kind

A project from create-vue sorts its files by kind, with `components`, `views` for the pages, `router` and, once you add Pinia, `stores`. In a small app, that makes every file easy to find. Each new function adds files to every one of these folders, though, and code that belongs together drifts apart. In the running case app after part 7, the page "My requests" is in `views`, the request form in `components`, its store in `stores` and the rules for a request in `src/reservation.js`.

## Folders by feature

A feature is a function that members would also recognize as part of the app, such as the catalog, the favorites or the requests. Each feature gets a folder in `src/features` that holds its pages, its own components, its store and its routes. Whoever works on the requests finds almost everything in `src/features/reservations`.

![Folders by kind and by feature. Two folder trees side by side. On the left the app is sorted by the kind of file, in views, components, stores and composables, and the four marked files of the requests sit in four different folders. On the right every feature has a folder below features, catalog and reservations with their pages, components, stores and routes. The files of the requests sit together there in the folder reservations. Shared building blocks live in components, the layer for the API in api.](../../../../assets/figures/en/p8c1-folders.svg)

Both layouts are common, and folders by kind are enough for an app with a handful of pages. Folders by feature pay off once several people work on different functions or a single function grows to many files. Moving from one layout to the other is the kind of decision you learn to record in [chapter 8.3](../architecture-decisions/).

## Layers

Apart from its folders, an SPA has layers, and each layer has a job. At the top, `main.js`, `App.vue` and the router assemble the app. Below them sit the features with their pages, components and stores. The features use shared building blocks and the layer for the API, and only that layer talks to the server.

![The layers of the app. Four levels from top to bottom, the arrows show who imports whom. An area groups the three layers of the app, and the server sits below it outside the app. At the top, main.js, App.vue and the router put the app together and import the features. The features hold pages, their own components and stores, and they import shared building blocks and the layer for the API. Shared building blocks in components, composables and utils know no feature. Only the layer for the API in src/api talks to the server with fetch. Next to http.js it holds the stand-in memory.js, which keeps its data in the browser. No arrow points upwards.](../../../../assets/figures/en/p8c1-layers.svg)

Imports only ever point down. A shared building block such as the card that shows a thing knows nothing about any feature, and the layer for the API knows neither pages nor stores. So you can change or test any lower layer without knowing what sits above it.

## The layer for the API

In the running case app after part 8, `src/api/http.js` is the only file that knows the addresses and methods of the course API. The stores call functions such as `loadItems()` and never learn that a `GET /items` request sits behind them.

::code{file="case/08-architecture/{lang}/src/api/http.js" lines="30-40"}

Each function names nothing but a path and a method. Further up in the file, `call` puts the address of the course API in front and turns every response into the same object with `ok`, `status` and `data`. When the API renames an address, one line in this file changes, and no store notices. How the stores get hold of this layer is the subject of the [next chapter](../design-patterns/).

## Shared code

Code that only one feature needs stays in that feature's folder. Once a second feature needs it too, it moves to the shared building blocks. The catalog and the favorites in the running case app show the same card, so `ItemCard.vue` lives in `src/components`. The composable `useLocalStorage` sits in `src/composables`, and the helpers that format dates and amounts in `src/utils`. The header and the footer live in `src/layout`. They read the stores of several features, which puts them in the top layer next to `App.vue`, away from the shared building blocks.

## An interface per feature

In an `index.js`, each feature declares what other features may use. The page for a thing belongs to the catalog but shows the request form, so the reservations feature exports the form, its store and the key for drafts.

::code{file="case/08-architecture/{lang}/src/features/reservations/index.js"}

Every feature also brings its routes in a `routes.js`, and the router combines them.

::code{file="case/08-architecture/{lang}/src/router/index.js" lines="20-31"}

As long as a feature's `index.js` stays the same, changing a file inside the feature only affects the other files in that folder.

## Checking the rules

A rule that exists only in people's heads is easy to forget when a change is rushed. So a test reads the sources of the running case app and names every file that calls `fetch` outside `src/api` or imports from another feature without going through its `index.js`.

::code{file="case/08-architecture/{lang}/tests/architecture.test.js" lines="18-50"}

`sources` lists every `.js` and `.vue` file below `src`. The helper `importsOf` uses a regular expression to find what a file imports, including the `import()` calls of routes that load on demand. From the path, `featureOf` works out which feature a file belongs to, so files within one feature may still import each other directly. The test needs no browser, because it reads the files with `node:fs`. A file that breaks a rule ends up in the list `offenders`, and the failure message names it.

## In your project

Decide on your folders, by kind or by feature, before you write the first page, and note the decision in your README. Let a single layer talk to the server from day one. A later move to another data source then stays small.

## In code

These questions use the running case app after part 8, in the folder `case/08-architecture/en` of the course repo. Write down what you expect before you change anything, and undo each change afterwards.

1. Count the folders that hold the files for the requests now. Where were these files in `case/07-state/en`?
2. Add a call `fetch('/api/en/items')` to `src/features/catalog/CatalogView.vue` and run the tests. Which test complains, and which file does it name?
3. In `src/features/catalog/ItemView.vue`, import the store from `@/features/reservations/reservationsStore.js` instead of `@/features/reservations`. What does the test report now?
4. The course API renames `/reservations` to `/requests`. Which files do you have to change?

:::solution[Answers]
1. All six files for the requests now share one folder, `src/features/reservations`. Only the calls to the course API stay in `src/api/http.js`. In `case/07-state/en`, the page was in `views`, the form in `components`, the store in `stores` and the rules in `src/reservation.js`.
2. Two tests fail. The architecture test names `features/catalog/CatalogView.vue`, because `fetch` shows up there outside `src/api`. The demo test notices that the app calls `fetch` even though the stand-in for the API is supposed to answer without a server.
3. The test "reaches other features only through their index.js" fails and names `features/catalog/ItemView.vue -> @/features/reservations/reservationsStore.js`. The app itself still runs. The rule only guards the feature's interface.
4. Within the app, only `src/api/http.js`, where the three lines with `/reservations` change. The stand-in in `tests/fake-api.js` imitates the server, so it needs the new address as well, and so do the tests that look for calls to `/reservations`. The route `/reservations` stays as it is, since it's a page of the app and not an address of the API.
:::

## Exercises

In the exercises, you sort a small app with a catalog and favorites by feature. The project is in the folder `exercises/08-architecture/structure/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Sort the files by feature. `CatalogView.vue` moves to `src/features/catalog`, while `FavoritesView.vue` and the favorites store, renamed to `favoritesStore.js`, move to `src/features/favorites`. `AppHeader.vue` and `ItemCard.vue` stay in `src/components`, and the folders `src/views` and `src/stores` go away. Fix the imports in the router and in the header.

:::solution[Solution]
```text
src/
  components/AppHeader.vue, ItemCard.vue
  features/catalog/CatalogView.vue
  features/favorites/FavoritesView.vue, favoritesStore.js
  router/index.js
```

The solution in the course repo already includes going further and the challenge, so its router reads the routes from the features.
:::
::::

::::exercise[Going further]
Both pages load the catalog on their own with `fetch`. Create the layer for the API in `src/api/items.js` with a function `fetchItems()`, and a store `useCatalogStore` in `src/features/catalog/catalogStore.js` that uses it to load the catalog once for both pages. Outside `src/api`, nothing calls `fetch` anymore.

:::solution[Solution]
::code{file="exercises/08-architecture/structure/solution/{lang}/src/api/items.js"}

::code{file="exercises/08-architecture/structure/solution/{lang}/src/features/catalog/catalogStore.js"}

The action `load` returns right away if the catalog is already loading or loaded. The favorites page still calls it, in case someone opens that page first.
:::
::::

::::exercise[Challenge]
Give both features an `index.js` that hands out their store, and a `routes.js` with their routes. The router combines the routes, and no feature reaches into another feature's files.

:::solution[Solution]
::code{file="exercises/08-architecture/structure/solution/{lang}/src/features/catalog/index.js"}

::code{file="exercises/08-architecture/structure/solution/{lang}/src/router/index.js"}

The favorites page gets the catalog through `@/features/catalog`, and the header gets the favorites through `@/features/favorites`. Within a feature, the files import each other directly with `./`.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A file fits no feature and lands in a folder for odds and ends. | If exactly one feature uses it, it goes there. If several do, it belongs to the shared building blocks. |
| Two features reach deep into each other's files. | Go through the `index.js`, and check whether the part belongs to the shared building blocks. |
| A component in `src/components` reads a store. | Pass its data in as props and let the feature's page know the store. |
| Moving files breaks imports all over the app. | Import with the alias `@`, and reach other features only through their `index.js`. |
| An AI assistant puts every new file into `src/components`. | Tell it how the project is organized, and check where the file belongs. |

## Self-check

::::selfcheck
1. How do folders by kind differ from folders by feature?
2. Which layers does the running case app have, and which way do its imports point?
3. What is a feature's `index.js` for?
4. Why does a test check the rules of the structure?

:::solution[Answers]
1. Folders by kind keep files of the same kind together, such as all pages. Folders by feature keep together everything that belongs to one function.
2. The app with its router, the features, the shared building blocks and the layer for the API. Imports only point down.
3. It defines what other features may use. Anything that isn't in it can change without other features noticing.
4. A rule that exists only in people's heads is easy to forget during a change. The test reports every violation together with the file.
:::
::::

:::assignment
The general meeting is coming up, and Martina Hostettler wants to show the members what the app can already do.
:::
