---
title: Pinia
description: Setting up stores with Pinia, setup stores with state, getters and actions, storeToRefs, stores that use other stores, a store in a navigation guard, the Vue DevTools and tests for stores.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler gets in touch from the counter.

> As a volunteer at the counter, I want none of the previous member's requests to stay visible after signing out, so that the next member at the same device only sees their own.

The volunteer suggests moving the login and the requests into stores with Pinia. The acceptance criteria:

1. The login and the requests each live in a store of their own.
2. The header, a thing's page and the guard read the login from the store.
3. After signing out, the store holds no request of the previous member.
:::

:::goals
After this chapter you can:

- Set up Pinia in an app
- Write a setup store with state, getters and actions
- Take a store apart with `storeToRefs` without losing the connection
- Use a store in another store and in a navigation guard
- Test stores and components that use stores
:::

## Setting up Pinia

[Pinia](https://pinia.vuejs.org/) is the store library [that Vue recommends](https://vuejs.org/guide/scaling-up/state-management.html#pinia). The Vue core team maintains it, and the older Vuex no longer gets new features. Unlike a hand-made module from the [last chapter](../where-state-belongs/), every Pinia store has the same shape, with an id, state, getters and actions. The Vue DevTools show each store along with its changes, and a test can create any store from scratch.

A create-vue project generated with the Pinia option brings everything along. Pinia is listed among the dependencies, an example store sits in `src/stores`, and `main.js` installs Pinia ahead of the router.

```js
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
```

## Setup stores

`defineStore` creates a store. Its first argument is an id that has to be unique within the app, and its second is a function written like `<script setup>`. Inside it, [refs become state](https://pinia.vuejs.org/core-concepts/#setup-stores), computed values become getters and functions become actions. By convention, a store's name is `use` plus a name plus `Store`.

::playground{dir="examples/07-state/first-store"}

Every component that calls `useFavoritesStore()` receives the same store. A setup store has to [return all of its state](https://pinia.vuejs.org/core-concepts/#setup-stores), because Pinia recognizes as state only what the function returns. The developer tools don't show a ref that's left out, and plugins skip it, so private state isn't possible. Next to setup stores, Pinia offers option stores with the fields `state`, `getters` and `actions`, modeled on the Options API. This course sticks to setup stores, since they read like `<script setup>` and can use composables.

## Taking stores apart with storeToRefs

A store is a reactive object, so destructuring it directly yields copies of its values, just as with `reactive` in [chapter 5.1](../../reactivity/in-detail/). `storeToRefs` turns the state and the getters into refs that stay connected to the store.

::playground{dir="examples/07-state/store-to-refs"}

Actions can be destructured directly, since they are [bound to the store](https://pinia.vuejs.org/core-concepts/#destructuring-from-a-store), and `storeToRefs` leaves them out.

## Stores that use other stores

One store may use another. The store for the requests asks the login store who is signed in, and its getter `mine` shows only that member's requests.

::playground{dir="examples/07-state/stores-together"}

Pinia hands out the same store for every call of `useAuthStore()`, inside another store as well. As soon as someone else signs in, `mine` recalculates.

## A store in a navigation guard

A guard runs outside of any component, so it calls the store [inside its function](https://pinia.vuejs.org/core-concepts/outside-component-usage.html) and not at the top of its module. At the top of the module, depending on the order of the imports, the call could run before Pinia is installed and stop with an error.

::playground{dir="examples/07-state/store-in-guard"}

A member without a team account lands on the login page, as in [chapter 6.4](../../routing/navigation-guards/), only now the information comes from the store.

## Stores in the developer tools

Pinia [connects to the Vue DevTools](https://vuejs.org/guide/scaling-up/state-management.html#pinia), with a timeline of the changes and a view of the stores a component uses. In the developer tools, each store appears under its id. A create-vue project includes the Vue DevTools as a Vite plugin, and its button shows up at the bottom of the page while `npm run dev` is running.

## Testing stores

A store can be tested without any component. `setActivePinia(createPinia())` [sets up a fresh Pinia](https://pinia.vuejs.org/cookbook/testing.html#unit-testing-a-store) before each test, and `useAuthStore()` then returns a fresh store.

::code{file="exercises/07-state/pinia/solution/{lang}/tests/level-2.test.js" lines="13-19"}

Components get `createTestingPinia` from the package `@pinia/testing`. It replaces every action with a spy from `vi.fn` that merely records its calls, and it accepts the state a test should start from. When the real actions should run, the test passes `stubActions: false`.

Without its `globals` setting, Vitest doesn't provide `describe`, `it` and `vi` globally, which is why the course's tests import them from `vitest`. `createTestingPinia` then can't find `vi.fn` by itself and receives it as `createSpy: vi.fn`.

::code{file="exercises/07-state/pinia/solution/{lang}/tests/level-2.test.js" lines="55-66"}

## In code

The questions check what a store shows to the outside and when it exists. Write down what you expect for each one before you try it.

1. In the first example, take `count` out of the `return` of the store. What does the header show now?
2. In the example with `storeToRefs`, click "Favorite" several times. Which number stays put, and why?
3. In the example with the two stores, sign in as M-117, request two things, then sign out and sign in as M-204. What does "My requests" show?
4. In the example with the guard, move the line `const auth = useAuthStore()` to the top of the module, before `createRouter`. What happens on start?

:::solution[Answers]
1. No number follows "Favorites" anymore, not even after a click. The store no longer returns `count`, so `favorites.count` is `undefined`.
2. "Destructured directly" stays at 0, while "With storeToRefs" keeps counting. Destructuring copied the number of that moment, whereas `storeToRefs` returns a ref that stays connected to the store.
3. An empty list. The requests of M-117 are still in the store, but the getter `mine` only shows those of whoever is signed in.
4. The app doesn't start, and the console reports that `getActivePinia()` finds no active Pinia. `main.js` imports the router before it installs Pinia, and the call at the top of the module already runs during that import.
:::

## Exercises

In the exercises you put the login and the requests into two stores that work together when someone signs out. You'll find the project in the course repo in the folder `exercises/07-state/pinia/en`. The login still lives there as a module in `src/auth.js`, as in part 6. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Turn `src/auth.js` into the store `useAuthStore` with the id `auth` in `src/stores/auth.js`. It has the state `member`, the getter `isTeam` and the actions `signIn(number)` and `signOut()`, and `signIn` returns `true` when it knows the number. The header, the login page, the guard and the page of a thing switch to the store, and then you delete `src/auth.js`.

:::solution[Solution]
::code{file="exercises/07-state/pinia/solution/{lang}/src/stores/auth.js" lines="6-19"}

::code{file="exercises/07-state/pinia/solution/{lang}/src/router/index.js" lines="19-25"}

`signIn` is followed by `signOut`, which sets `member.value` to `null`, and the store returns `{ member, isTeam, signIn, signOut }`. The header takes the store apart with `storeToRefs(auth)` and calls the action as `auth.signOut()`.
:::
::::

::::exercise[Going further]
Create the store `useRequestsStore` with the id `requests` in `src/stores/requests.js`. It has the state `list`, the getter `mine` with the requests of the signed-in member, and the action `add(itemId)`. Without a login, `add` accepts nothing, and each member can request a thing only once. The button "Request" on a thing's page calls `add`, and the header shows how many requests the signed-in member has made.

:::solution[Solution]
::code{file="exercises/07-state/pinia/solution/{lang}/src/stores/requests.js" lines="1-15"}

At the end, the store returns `{ list, mine, add }`. It asks for the login store inside its function. On a thing's page, a computed value based on `requests.mine` tells whether the thing has been requested already, and the button then reads "Requested".
:::
::::

::::exercise[Challenge]
At the counter, several members sign in one after another. Give the store of the requests an action `$reset` that empties the list, and call it when someone signs out.

:::solution[Solution]
::code{file="exercises/07-state/pinia/solution/{lang}/src/stores/requests.js" lines="17-20"}

::code{file="exercises/07-state/pinia/solution/{lang}/src/stores/auth.js" lines="21-25"}

An option store gets `$reset` from Pinia, while a setup store needs [an action of its own with that name](https://pinia.vuejs.org/core-concepts/state.html#resetting-the-state). The two stores import each other, which works because each calls the other only inside its functions.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The console reports that there is no active Pinia. | `main.js` lacks `app.use(createPinia())`, or a module calls the store while it loads. Call the store only inside a function. |
| A value from the store stays put in the component. | The store was destructured directly. Use `storeToRefs`, or read through the store, as in `auth.member`. |
| A value doesn't show up in the developer tools. | The setup store doesn't return it. Return all of the state. |
| `store.$reset()` throws an error. | Setup stores have no `$reset` of their own. Write an action with that name. |
| An AI assistant writes a store with `new Vuex.Store`. | That's Vuex, used by older apps. New apps use Pinia with `defineStore`. |

## Self-check

::::selfcheck
1. In a setup store, what becomes state, what a getter and what an action?
2. Why does a store that was destructured directly lose the connection, and what helps?
3. Where does a navigation guard call its store, and why?
4. What does `createTestingPinia` do with the actions of a store?

:::solution[Answers]
1. Refs become state, computed values become getters and functions become actions.
2. The store is a reactive object, and destructuring it creates copies of the values. `storeToRefs` creates refs that stay connected to the store.
3. Inside its function, where Pinia is certain to be installed, which the top of the module can't guarantee.
4. It replaces them with spies that only record their calls, unless the test passes `stubActions: false`.
:::
::::

:::assignment
For now, the requests only live in the memory of the app, and the login knows two members from the code. The team, however, wants to see the requests on the association's server, and the catalog should come from there as well.
:::
