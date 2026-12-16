---
title: Breaking down an interface
description: Breaking an interface down into a tree of components based on a wireframe, giving every component one task and a name, and deciding who owns which data.
sidebar:
  order: 1
---

:::assignment
The volunteer has looked through `App.vue` and made a suggestion. "Let's split the app into components, then nobody has to understand 180 lines to change the form." Martina Hostettler agrees. "As long as the members don't notice anything."

> As a volunteer, I want to split the app into small components with one task each, so that I can change one spot without understanding the rest.

The acceptance criteria are:

1. A tree shows all components of the app and the task of each one.
2. Every component has a multi-word name and a file of its own.
3. For every piece of state it is settled which component owns it.
4. Header, footer and opening hours are already components of their own, and the page looks as before.
:::

:::goals
After this chapter you can

- break an interface down into a tree of components based on a wireframe,
- give every component exactly one task and a fitting name,
- put components into files and folders,
- decide which component owns a piece of state,
- move parts that need no data into components of their own.

For this you need single file components from the chapter "The first project".
:::

## The tree of components

At the end of part 3, `App.vue` contains the catalog, the search, the filter, the page of a thing and the form with its rules. Anyone changing the form scrolls past the search, and a change in one place can hit another. That's the point at which splitting the app pays off.

The easiest way is to start from a wireframe of the page, a sketch on paper or a screenshot. You draw frames around the areas that belong together. Every frame becomes a component, and frames inside another frame become its children. The result is a tree with `App` at the top.

![The tree of components drawn from a wireframe. On the left a wireframe of the catalog page. The header is AppHeader, the search field SearchBar, the category select CategoryFilter, the list ItemList with an ItemCard for every item and the footer AppFooter. On the right the planned tree of the app. App contains AppHeader, CatalogView, ItemView and AppFooter. CatalogView contains SearchBar, CategoryFilter and ItemList with ItemCard, ItemView contains ReservationForm and BaseDialog, AppFooter contains OpeningHours. App owns catalog, favorites, search text and category, ReservationForm the request.](../../../../assets/figures/en/p4c1-component-tree.svg)

The two pages of the app are `CatalogView` and `ItemView`. They put the building blocks below them together, and in part 6 Vue Router takes over switching between them. With `BaseDialog`, the tree already shows a building block that only arrives in the chapter on slots. That chapter also builds `PageLayout`, a frame around all pages that the tree doesn't show yet.

## One task per component

A good component can be described in one sentence without an "and". `ItemCard` shows a thing. `SearchBar` takes a search text. `ReservationForm` takes a reservation request. If a component needs an "and", such as "shows the catalog and the form", it holds more than one task.

A component can also be too small. One for a single paragraph adds a file but no benefit. Good candidates are parts that repeat, like the card of a thing, and parts with logic of their own, like the form or the opening hours.

## Names and files

Components get multi-word names in PascalCase, so they can't be confused with HTML elements like `header` or `footer`. The [Vue style guide](https://vuejs.org/style-guide/) recommends a few conventions for this.

1. Components that exist only once in the app share a prefix. The style guide suggests `The`, as in `TheWelcome` from the create-vue example. This course uses `App`, as in `AppHeader` and `AppFooter`.
2. General building blocks without a connection to the app start with `Base`, like `BaseDialog`.
3. Names go from general to specific, which is why the parts of the catalog are called `ItemList` and `ItemCard` and not `ListOfItems`.

Every component gets a file of its own named after it. Building blocks live in `src/components`, whole pages like `CatalogView` in `src/views`. create-vue uses that folder as well once you select the router.

## The place for state

Every piece of state belongs to exactly one component, which holds it, changes it and passes it on to the components below. If only one component needs it, it stays there. If several need it, it belongs in the lowest component above all the components that need it. For the association's app that means:

1. Both `CatalogView` and `ItemView` need the catalog. The lowest component above both is `App`.
2. Only `CatalogView` needs the search text. But it should survive when someone opens a thing and comes back. During that time `CatalogView` disappears, so the search text belongs to `App` as well.
3. The cards and the header need the favorites, so again `App`.
4. Only `ReservationForm` needs the fields of the request, so they stay there.

The chapter "Props" shows how data get from `App` to the cards. The chapter "Events and v-model" shows how a card tells `App` that someone wants to reserve.

## Moving out parts without data

The easiest parts to move out are the ones that need nothing from outside, the header, the footer and the opening hours. Look at how the example puts the page together, and work out which components it has before you open it.

::playground{dir="examples/04-components/split-layout"}

After that, `App.vue` is short and reads like a table of contents. The footer in turn uses `OpeningHours`, because components can be nested as deeply as you like. The style moves with the component into its file and applies only there thanks to `scoped`.

## In code

In the example with header and footer, you read the tree off the imports and check which file a change affects.

1. Draw the tree of components of the example before you open the playground. Does it match what the preview shows?
2. Change the opening hours on Saturday. In how many files do you have to change something, and in which not?
3. Move the line below the opening hours out of `AppFooter` into a new component `AppAddress.vue` and include it in the footer.
4. Think about why `OpeningHours` sits in `AppFooter` and not directly in `App`. When would `App` be the better place?

:::solution[Answers]
1. `App` is at the top, below it `AppHeader` and `AppFooter`, and `OpeningHours` hangs below `AppFooter`. The element `main` is no component, it is part of the template of `App`.
2. Only in `OpeningHours.vue`. `App.vue` and `AppFooter.vue` just include the component and don't know what it shows.
3. `AppAddress.vue` holds a template with the paragraph. `AppFooter.vue` imports it with `import AppAddress from './AppAddress.vue'` and puts `<AppAddress />` where the paragraph was.
4. The opening hours belong to the footer, and `App` only puts the big parts together. If they should also appear outside the footer, next to the catalog for example, or if `App` had to show and hide them depending on the page, `App` would be the better place.
:::

## Exercises

In the exercises you break down a shortened version of the app from part 3, in the project `exercises/04-components/breaking-down/en` of the course repo. Copy the folder, install the packages and run the tests. You solve the challenge on paper, it has no tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Move the header out of `App.vue` into the component `src/components/AppHeader.vue` and the footer into `AppFooter.vue`. The opening hours in the footer become a component of their own, `OpeningHours.vue`, which `AppFooter` uses. Include header and footer in `App.vue` with the alias `@`. Afterwards `App.vue` contains neither a `header` nor a `footer` element, and the page looks as before.

:::solution[Solution]
::code{file="exercises/04-components/breaking-down/solution/{lang}/src/components/AppHeader.vue"}

::code{file="exercises/04-components/breaking-down/solution/{lang}/src/components/AppFooter.vue"}

`OpeningHours.vue` holds the heading and the two lines with the hours from `App.vue`. `App.vue` gets the imports `import AppHeader from '@/components/AppHeader.vue'` and `import AppFooter from '@/components/AppFooter.vue'`, and `<AppHeader />` and `<AppFooter />` take the place of header and footer. The style of header and footer now belongs to the components and applies only to them thanks to `scoped`.
:::
::::

::::exercise[Going further]
Move the catalog with its heading, search field and list into the page `src/views/CatalogView.vue`, so that `App.vue` only puts header, catalog and footer together. Decide by the rule from the section "The place for state" which component owns the search text and the data in this project. Justify your decision and explain why the association's app keeps the search text somewhere else.

:::solution[Solution]
::code{file="exercises/04-components/breaking-down/solution/{lang}/src/views/CatalogView.vue"}

::code{file="exercises/04-components/breaking-down/solution/{lang}/src/App.vue"}

In this project only `CatalogView` needs the search text and the data, so it owns both, and `App` no longer holds any state. The import of the data now starts with `../../`, because the file sits one level deeper. The association's app, however, has a page for every thing. The search text should survive a visit there while `CatalogView` disappears, so in that app it lives in `App`. The next two chapters show how `App` hands it to `CatalogView`.
:::
::::

::::exercise[Challenge]
For the page of a thing, the volunteer plans the page `ItemView` with the form `ReservationForm` and the dialog `BaseDialog`, which shows a request once more before it is recorded. Draw the tree of the app with this page, from `App` down to the building blocks of the page. Then decide for four pieces of state which component owns them, and justify each decision with the rule from the section "The place for state".

1. the catalog
2. the favorites, which the cards in the catalog and the header show
3. the fields of the request
4. the request that waits for confirmation in the dialog after it was sent

:::solution[Solution]
```text
App
├── AppHeader
├── CatalogView
├── ItemView
│   ├── ReservationForm
│   └── BaseDialog
└── AppFooter
    └── OpeningHours
```

1. `App`, because `CatalogView` and `ItemView` need the catalog, and `App` is the lowest component above both.
2. `App`, because the cards in `CatalogView` and the header show the favorites, and the lowest component above them is `App` again.
3. `ReservationForm`, because only the form needs the fields.
4. `ItemView`. The form creates the request and the dialog shows it, so the component above both needs it. `ReservationForm` reports the finished request with an event, as the chapter "Events and v-model" shows, and `ItemView` holds it until someone confirms or goes back. The running case app does the same.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| Every element gets a component of its own. | Move out only parts with a task of their own, such as repeated parts and parts with logic of their own. |
| A component is called `Header` or `Card`. | Choose multi-word names, such as `AppHeader` and `ItemCard`. |
| Two components hold the same state, such as the search text, and drift apart. | Give every piece of state to exactly one component and pass it on from there. |
| The search text gets lost when someone opens a thing and comes back. | Put the state into a component that stays when the page changes. |
| A component that was moved out imports the data itself, although `App` already loads them. | Pass data down from above, as the chapter "Props" shows. |
| An AI assistant registers every component with `app.component` in `main.js`. | Import components where they are used. That keeps it visible where they come from, and the build leaves out what isn't used. |

## Self-check

::::selfcheck
1. How can you tell that a component does too much?
2. Which prefixes does this course use for components that exist only once and for general building blocks?
3. By which rule do you decide which component owns a piece of state?
4. Why does `App` own the search text and not `CatalogView`?

:::solution[Answers]
1. Its task can't be described in one sentence without an "and", its template is long, and it holds state that has nothing to do with each other.
2. `App` for components that exist only once, such as `AppHeader`, and `Base` for general building blocks, such as `BaseDialog`.
3. If only one component needs a piece of state, it stays there. Otherwise it belongs in the lowest component above all the components that need it.
4. `CatalogView` disappears when someone opens a thing. The search text should survive that, so it lives in `App`, which is always there.
:::
::::

:::assignment
Martina Hostettler gets in touch after the board meeting. At the counter, members keep asking whether the drill is in right now.
:::
