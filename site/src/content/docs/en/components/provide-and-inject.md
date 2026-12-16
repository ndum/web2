---
title: Provide and inject
description: Passing values deep into the tree of components with provide and inject, applying rules for the design of components, and moving content to the end of the page with Teleport.
sidebar:
  order: 5
---

:::assignment
Until part 6 adds a login, Martina Hostettler with the member number M-117 counts as the signed-in test member, and the app should already put this to use.

> As a signed-in member, I want my member number to be filled in on the form already, so that I don't have to type it every time.

The acceptance criteria are:

1. The header shows who is signed in.
2. The form fills in the member number of the signed-in member, and the field stays editable.
3. The components between `App` and the form know nothing about the member.
4. In the DOM the dialog sits at the end of the page, and it covers everything.
:::

:::goals
After this chapter you can

- explain when passing props down becomes tedious,
- provide values with `provide` and receive them with `inject`,
- define keys for `provide` and `inject` in a file of their own,
- apply the rules for the design of components,
- move content to another place on the page with `Teleport`.
:::

## Passing props down

`App` knows the signed-in member, and the form needs the member number. The page of the thing sits in between. With props, every component along the way has to accept the member and pass it on, even if it does nothing with it. Look at how the member reaches the form in the example.

::playground{dir="examples/04-components/prop-drilling"}

`ItemView` declares the prop `member` only to pass it on. With two levels this is still manageable. With five levels, five components depend on a value that only the last one needs, and every change to the member runs through all the files. Passing values down like this is called prop drilling.

![Prop drilling or provide and inject. On the left, App passes the member as a prop to ItemView, and ItemView passes it on to ReservationForm, although ItemView does not need it itself. On the right, App provides the member with provide, and ReservationForm gets it with inject, without ItemView knowing about it.](../../../../assets/figures/en/p4c5-provide-inject.svg)

## provide and inject

With `provide`, a component makes a value available to all components below it, and each of them receives it with `inject`, however deep it sits. The components in between don't notice anything.

::playground{dir="examples/04-components/provide-inject"}

The key is a `Symbol` from the file `keys.js`. Two symbols are never equal, even if they have the same description, so no other `provide` can overwrite the value by accident. Every component that needs the value imports the key from that same file. The second argument of `inject` is the default value, for the case that no component above provides the value.

`App` provides a ref, so the value stays reactive. If the member changes, for example after the login in part 6, every component sees the new value. `readonly` ensures that only `App` can change it. If a component further down should be able to change something, `App` provides a function as well, for signing out for example, and so keeps control over the value.

## Rules for components

Part 4 covers props, events, slots and `provide` as the ways for components to work together. To choose between them, it helps to tell presentational components from container components. A presentational component such as `ItemCard` shows only what it gets through props and slots and reports with events what happened. A container component such as `App` owns data of the app or computes them, the way `CatalogView` computes the filtered list, and decides what happens on an event. Presentational components are easy to reuse and to test, because they depend on their props alone.

A presentational component may still hold state for its own controls. `ReservationForm` owns the fields of the request, because no other component needs them. What happens with the finished request, however, isn't up to the form. It reports the request with an event, and `ItemView` holds it until someone confirms it in the dialog. Three more rules help with the design.

1. Props go down, events go up. Every value has one component that owns it and changes it.
2. Interfaces stay small. A component gets only the values it needs and knows only the events it actually emits.
3. `provide` and `inject` suit values that components deep in the tree need, such as the signed-in member, the language or a color scheme. If only a child needs a value, a prop is clearer. For state that many parts of the app change, part 7 introduces Pinia.

## Teleport

The dialog sits in the template of a component, so in the DOM it ends up in the middle of the page. If an ancestor has `transform`, even an element with `position: fixed` is placed relative to that ancestor rather than to the window. If the same ancestor has `overflow: hidden`, it clips the dialog. `<Teleport to="body">` renders the content at the end of `body` instead. For Vue the content remains part of the component, and props, events and `inject` work as before.

::playground{dir="examples/04-components/teleport"}

Without Teleport the dialog stays inside the card and gets clipped, while with Teleport it covers the whole page. The target has to exist at render time. `body` is always there, whereas an element of your own such as `<div id="modals">` has to be in `index.html`.

:::deepdive[Dynamic components and KeepAlive]
`<component :is="current">` renders the component stored in `current`, and changing the value swaps the component. `<KeepAlive>` around it keeps the component that isn't visible, with its state, instead of destroying it.

::playground{dir="examples/04-components/dynamic-keepalive"}

Type a note, switch to the rules and back, and the note is still there. Without `KeepAlive` it's gone. `shallowRef` holds the component without making the component itself reactive. In part 6 Vue Router renders the pages the same way, and `KeepAlive` works there too. The running case app keeps the search text in `App` instead, so the code shows plainly where the text lives.
:::

## In code

With the example on `provide` and `inject` you predict what the form shows when no component provides the member. The last question belongs to the example with Teleport.

1. What does the form show, and where do the name and the number come from?
2. Comment out `provide` in `App`. What does the form show now, and why is there no warning?
3. Also remove the default value `null` in `inject`. What does the console report?
4. Switch to the example with Teleport, uncheck "With Teleport" and open the dialog. Where does it sit in the DOM now?

:::solution[Answers]
1. "Signed in as Martina Hostettler", and below it the field with M-117. Both come from the member that `App` makes available with `provide`, and `ItemView` in between knows nothing about it.
2. Only the empty field. The line with the name is gone. `inject` returns the default value `null`, and Vue takes a default as intended, so it doesn't warn.
3. Vue warns `injection "Symbol(member)" not found.`, because without a default a missing provider counts as a mistake. The form shows the same as in question 2, since `member?.value.number ?? ''` also gives an empty string for `undefined`.
4. In the `div` with the class `card`, in the middle of the page. The card has `transform`, so the backdrop with `position: fixed` is placed relative to the card instead of the window, and `overflow: hidden` clips the dialog.
:::

## Exercises

In the exercises you pass the test member through the tree and move the dialog, in the project `exercises/04-components/provide-inject/en` of the course repo. Copy the folder, install the packages and run the tests. The key `memberKey` is already in `src/keys.js`.

```bash
npm install
npm test
```

::::exercise[Getting started]
In `App.vue`, provide the member with `provide` and the key `memberKey`, read-only through `readonly`. `ReservationForm` receives it with `inject` and the default value `null` and uses it to fill in the field for the member number. Without a member the field stays empty. `ItemView` sits between `App` and the form and gets no prop for the member.

:::solution[Solution]
::code{file="exercises/04-components/provide-inject/solution/{lang}/src/App.vue" lines="10-13"}

In `ReservationForm`, `inject` receives the member, and the ref for the field starts with its number.

```js
const member = inject(memberKey, null)
// The field starts with the number of the signed-in member and stays editable
const memberNumber = ref(member?.value.number ?? '')
```

`member?.value.number` reads the number if there is a member, and otherwise `?? ''` steps in. The field only gets its initial value from it. After that its content belongs to the form, and a member who reserves for someone else can change the number. `inject` pays off here because `ItemView` sits between `App` and the form and doesn't need the member itself.
:::
::::

::::exercise[Going further]
The dialog that appears after sending should sit at the end of the page in the DOM, not inside the form. Change `BaseDialog` so that it moves its content to the end of `body` with `Teleport`. The dialog still shows the thing and the member number and can be closed.

:::solution[Solution]
::code{file="exercises/04-components/provide-inject/solution/{lang}/src/components/BaseDialog.vue" lines="10-27"}

`Teleport` sits in `BaseDialog`, so every dialog of the app ends up at the end of the page without the forms knowing about it. Slots, props and the event `close` work as before, because for Vue the content remains part of the component.
:::
::::

::::exercise[Challenge]
At the counter, several members sometimes reserve one after another on the same device. Above the field for the member number, the form therefore shows "Signed in as Martina Hostettler" in an element with the class `member`, together with a button "Sign out" with the class `logout`. For this, `App` provides the function `logout` next to the member, with the key `logoutKey` that you add to `src/keys.js`, and the function sets the member to `null`. After the click the line disappears, and the field for the member number is empty.

:::solution[Solution]
::code{file="exercises/04-components/provide-inject/solution/{lang}/src/App.vue" lines="15-18"}

::code{file="exercises/04-components/provide-inject/solution/{lang}/src/components/ReservationForm.vue"}

The form can't set the member to `null` itself, because `readonly` blocks every change and Vue only warns. It calls the function of `App` instead, and `App` changes the ref. The form holds the reactive value, so the line disappears by itself. The form empties the field itself in `signOut`, because the field's content belongs to it. In the template Vue unwraps the ref `member`, so `v-if="member"` and `member.name` are enough.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `inject` sits in an event handler, and Vue warns that it only works during setup. | Call `inject` at the top level of `<script setup>` and keep the value in a constant. |
| Two parts of the app use the same text as a key and overwrite each other. | Define keys as a `Symbol` in a file of their own. |
| A change of the provided value doesn't reach the components further down. | Provide a ref or a reactive object, not a plain value. |
| A component far down changes the provided value, and nobody knows where the change comes from. | Provide the value with `readonly` and add a function for changing it. |
| Vue reports `Failed to locate Teleport target with selector "#modals"`. | The target has to exist at render time. Use `body` or add the element to `index.html`. |
| An AI assistant stores the member on `window` or reaches it through `$root`. | Provide values for the whole tree with `provide`, and later use Pinia for state that many parts share. |

## Self-check

::::selfcheck
1. When are `provide` and `inject` worth using instead of props?
2. Why does a `Symbol` make a good key?
3. How do you make sure that only `App` changes the member?
4. What does `Teleport` do, and what stays the same?

:::solution[Answers]
1. When a value is needed deep in the tree and the components in between would only pass it on.
2. Two symbols are never equal, so no other `provide` can use the same key by accident.
3. `App` provides the member with `readonly`. A component further down that should change it gets a function from `App`.
4. It puts the content in another place in the DOM, such as the end of `body`. For Vue the content remains part of the component, with its props, events, slots and `inject`.
:::
::::

:::assignment
At the counter, a member complains that after a reload the favorites are gone and the search starts over. Part 5 takes this on, and before that you use the [competence grid](../competences/) to check whether you're ready for it.
:::
