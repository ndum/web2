---
title: State in the right place
description: Local, shared and global state, data from the server and from the address, lifting state into the parent, a module for shared state, and when an app needs no store.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler has a new wish.

> As a member, I want to see my requests everywhere in the app, so that I know what I have already asked for.

The volunteer hesitates. `App` already provides the catalog, the favorites and the signed-in member, and each new page needs some of them again. Before a fourth piece joins them, he wants to settle where each piece belongs. The acceptance criteria:

1. For the favorites, the login, the filter and the requests, a place is chosen and the choice is explained.
2. The header and the list show the same favorites, and no component keeps a copy of its own.
3. The header and the overview show the same requests, wherever someone requests a thing.
:::

:::goals
After this chapter you can

- tell local, shared and global state apart,
- recognize data from the server and state in the address,
- lift state into the parent and pass it on with props and events,
- put shared state into a module with functions,
- explain when an app needs no store.
:::

## Kinds of state

State is any data that changes while someone works with the app and that shows up on the page. The running case app already has a fair amount of it. The search field holds its text, the dialog knows whether it's open, `App` holds the catalog, the favorites and the member, and since part 6 the address carries the search, the category and the sort order. These places differ in who needs the state and how long it should last.

State that many parts of the app need goes into a store. A store is an object outside the components that holds state and comes with its own functions for changing it. These functions are called actions, and an action may also fetch data from the server. [Chapter 7.2](../pinia/) builds stores with the Pinia library.

| Kind | Example in the running case app | Place |
|---|---|---|
| local | whether the dialog is open | a `ref` in the component |
| shared | the favorites for header and list | the common parent component |
| global | the signed-in member | a module or a store |
| from the server | catalog and requests | the server, with a copy in the browser |
| in the address | search, category and sort order | params and query |

The figure asks about the address first, because anything someone wants to share or reload has to live there. The server comes next, since data that belongs to others is something the app can only ask for. Only after that does it matter how many components need a value.

![Where a piece of state belongs. A decision tree with four numbered questions on the left from top to bottom and the places for the state on the right. A yes leads to the place on the right, a no to the next question. If an address should keep the value, to share and reload, it goes into the address, as route.params or route.query. If it lives on the server instead, a store fetches it in an action. If only one component needs it, it stays local as a ref in the component. If a few components with a common parent need it, it goes into the parent and travels with props and events. In every other case it belongs in a store with Pinia.](../../../../assets/figures/en/p7c1-state-decision.svg)

## Lifting state into the parent

When two siblings need the same state, it belongs in their common parent. The parent passes it down as a prop and changes it when a child reports an event, as in part 4.

::playground{dir="examples/07-state/lift-state-up"}

In deep trees this [gets tedious](https://vuejs.org/guide/scaling-up/state-management.html), because the props pass through components that have no use for them. This is called prop drilling. Within a subtree, `provide` and `inject` from [chapter 4.5](../../components/provide-and-inject/) help, and the running case app has worked that way since part 6.

## A module for shared state

A JavaScript module runs only once, and every component that imports it receives the same objects. A `ref` inside a module is thus global state already, with no library involved.

::playground{dir="examples/07-state/reactive-module"}

Any component that imports the module can change the state however it likes, and in a large app, nobody can tell after a while who changed what. The [Vue documentation warns about this](https://vuejs.org/guide/scaling-up/state-management.html#simple-state-management-with-reactivity-api). The module in the example therefore hands out its requests wrapped in `readonly` and changes them only in its own functions `add` and `remove`. Apps rendered on a server can't use such a module, since all visitors would share one state there, but an SPA like the one in this course isn't affected.

## Getting by without a store

A store pays off when many components in different places read and change the same state. A value that only one component needs stays local, and a value shared by two siblings is fine in their parent. Data from the server is merely a copy in the browser, and the copy goes out of date as other members request things and the team records returns. A store can hold such a copy, as long as it reloads it whenever it may be outdated.

For the running case app, this leads to the following plan.

1. The header, the catalog and the favorites page need the favorites. They go into a store and are also kept in the browser's storage, as [chapter 7.4](../persistence/) shows.
2. The header, the guard and the form need the signed-in member. It goes into a store, while the server decides whether the login is valid.
3. The search, the category and the sort order stay in the address.
4. The requests live on the association's server. A store keeps a copy of the member's requests for the header, a thing's page and the overview.

## In code

The first three questions move state to a different place and show what breaks along the way. You answer the fourth on paper with the figure.

1. In the first example, give `ItemList` its own list of favorites again and remove the props. What does the header show now?
2. In the example with the module, try to change the requests in `AppHeader` with `requests.value.push({ id: 1 })`. What does the console report?
3. Replace `readonly(list)` with `list` in the module and try again.
4. Use the figure to place the three fields of the reservation form. Does anything change if someone should find a half-filled request again after a reload?

:::solution[Answers]
1. The header stays at `Favorites: 0`, while the buttons in the list appear marked. The list changes only its own copy, and the parent knows nothing about it.
2. Vue warns twice, with `Set operation on key "0" failed: target is readonly.` and the same message for `length`. The list stays empty, and the header still shows 0.
3. The write now goes through without a warning. The header shows one request, and "My requests" lists an entry without a name, together with the button "Withdraw". Any component can now change the list without going through `add`, incomplete entries included.
4. Only the form needs the first day, the last day and the note, so they stay local in the component. For a draft that should survive a reload, that's no longer enough, and it goes into the browser's storage as well, as [chapter 7.4](../persistence/) shows.
:::

## Exercises

In the exercises you lift the favorites into the parent and give the requests a module of their own. You'll find the project in the course repo in the folder `exercises/07-state/where-state/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
`ItemList` keeps the favorites to itself, and the header always shows 0. Lift the favorites into `App`. `ItemList` receives them as the prop `favorites` and reports a click on "Favorite" with the event `toggle-favorite`. `AppHeader` receives the number as the prop `favoriteCount`.

:::solution[Solution]
::code{file="exercises/07-state/where-state/solution/{lang}/src/App.vue"}

`ItemList` no longer changes anything itself. It shows the favorites from its prop and reports each click with `emit('toggle-favorite', item.id)`.
:::
::::

::::exercise[Going further]
Create `src/requests.js`. It exports the requests as the ref `requests`, holding an array, along with the functions `add(item)` and `remove(id)`. The button "Request" in the list calls `add`, the header shows the number of requests, and `RequestList` lists them with a button "Withdraw".

:::solution[Solution]
::code{file="exercises/07-state/where-state/solution/{lang}/src/components/RequestList.vue" lines="1-16"}

At this level, the module `src/requests.js` exports `const requests = ref([])` and two functions. `add(item)` appends an entry with `requests.value.push({ id: item.id, name: item.name })`, and `remove(id)` replaces the list with a filtered one, `requests.value = requests.value.filter((request) => request.id !== id)`. Each component imports what it needs, `RequestList` the list and `remove`, `AppHeader` only `requests`.
:::
::::

::::exercise[Challenge]
Other files should only be able to read `requests`, and changes should only go through `add` and `remove`. Besides, each thing appears in the list at most once.

:::solution[Solution]
::code{file="exercises/07-state/where-state/solution/{lang}/src/requests.js" lines="1-12"}

The module keeps the writable `list` to itself and exports only the `readonly` view of it. An attempt to write from outside changes nothing, and Vue warns in the console.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| Two components show different favorites. | Each keeps a copy of its own. Lift the state into the common parent. |
| Vue warns because a child component changes its prop. | The child reports an event, and the parent changes its state. |
| Many components change the state of a module, and nobody knows who changed what. | Hand out the state through `readonly` and change it only in functions of the module. |
| The filter lives in global state and is missing from a shared link. | Anything that should be shared and reloaded belongs in the address. |
| An AI assistant creates a store for every value, even for an open dialog. | Local state stays in the component. A store pays off for state that many parts of the app need. |

## Self-check

::::selfcheck
1. In which order does the figure ask its questions, and why does the address come first?
2. What is prop drilling, and what helps against it?
3. Why does the module hand out the requests through `readonly`?
4. Why is the catalog in the browser only a copy?

:::solution[Answers]
1. Address, server, one component, a few components, and a store for everything else. Anything someone wants to share or reload has to be in the address, however many components need it.
2. Props pass through components that don't need them, only to reach children further down. `provide` and `inject`, a module or a store help.
3. The state then changes only inside the functions of the module, which narrows a bug down to a few places.
4. It belongs to the association's server. Other members and the team change it, and the app only learns about that on the next load.
:::
::::

:::assignment
For the login and the requests, the volunteer wants more than a module. He'd like to see in the developer tools what changes when and to prepare the state easily in tests, so in the [next chapter](../pinia/) he turns to Pinia.
:::
