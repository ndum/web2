---
title: Lifecycle and template refs
description: The hooks in the life of a component, reaching elements with useTemplateRef, setting the focus, adding listeners and timers and cleaning them up again, and guiding the focus in a dialog.
sidebar:
  order: 3
---

:::assignment
The volunteers at the counter work mostly with the keyboard, and Martina Hostettler has written down what they need.

> As a volunteer at the counter, I want to use the catalog and the dialog with the keyboard alone, so that I don't have to reach for the mouse while lending things out.

The acceptance criteria:

1. When the catalog opens, the focus is in the search field.
2. Escape closes an open dialog.
3. When a dialog opens, the focus sits on its first button. When it closes, the focus goes back to where it was before.
:::

:::goals
After this chapter you can

- name the hooks in the life of a component in their order,
- reach an element in the DOM with `useTemplateRef`,
- set the focus as soon as a component appears,
- add listeners and timers in `onMounted` and clean them up in `onUnmounted`,
- guide the focus in a dialog by the rules for accessible dialogs.
:::

## The lifecycle

A component is created, appears in the DOM, changes and finally disappears. At each of these points Vue calls the functions you have registered with the lifecycle hooks. Read the example and guess in which order the messages will show up in the console.

::playground{dir="examples/05-reactivity/lifecycle-hooks"}

On load, the console shows `setup`, `onBeforeMount` and `onMounted`. A click on the counter changes the state, and Vue reports `onBeforeUpdate` and `onUpdated`. "Remove the card" takes the component away with `v-if`, followed by `onBeforeUnmount` and `onUnmounted`.

![The lifecycle of a component. A timeline from top to bottom in three bands. On mounting, setup runs first, then onBeforeMount, then onMounted, from here on the component is in the DOM. Every change of the state is followed by onBeforeUpdate and onUpdated, an arrow leads from onUpdated back to onBeforeUpdate. When the component disappears, onBeforeUnmount and onUnmounted follow. On the right, next to setup it says that the state is created there and there is no DOM yet, next to onMounted that focus, measuring sizes and listeners belong there, next to the two update hooks that they run on every change, and next to onUnmounted that listeners and timers are cleaned up there.](../../../../assets/figures/en/p5c3-lifecycle.svg)

Code placed directly in `<script setup>` runs before the component has any DOM, which makes it the place for state, computed values and watchers. Anything that needs the DOM, such as the focus or the size of an element, goes into `onMounted`. A component [counts as mounted](https://vuejs.org/api/composition-api-lifecycle.html#onmounted) once its DOM has been created and inserted and all of its child components are mounted. As a consequence, a parent's `onMounted` only runs after the `onMounted` of its children.

`onUnmounted` is where timers, DOM listeners and connections to servers get cleaned up. Leave the state alone in `onUpdated`, though. Every change there causes another update, which easily turns into an [endless series of updates](https://vuejs.org/api/composition-api-lifecycle.html#onupdated).

## Template refs with useTemplateRef

Sometimes the code needs one particular element, for instance to give it the focus. A template ref connects an element with a variable in the script, and since Vue 3.5 `useTemplateRef` creates it. You give the element the attribute `ref` with a name, and `useTemplateRef` with the same name returns a ref that points to the element once the component is mounted.

::playground{dir="examples/05-reactivity/template-ref-focus"}

As soon as the preview has loaded, the focus sits in the search field, and you can start typing. Before `onMounted`, `search.value` is still `null`, since the element doesn't exist yet, and it turns back into `null` when `v-if` removes the element later. Code that runs at other times should therefore check first that the element is there. A `ref` on a component instead of an element points the template ref at the component, and the parent then only sees what the child exposes with `defineExpose`.

Older examples write `const search = ref(null)` with the same name as in the attribute. That still works, but `useTemplateRef` makes the connection explicit.

## Listeners and timers

A listener on `window` or a timer started with `setInterval` doesn't belong to the component. It keeps running after the component is gone and holds the component's state in memory. Whatever you set up in `onMounted`, you therefore tear down again in `onUnmounted`.

::playground{dir="examples/05-reactivity/interval-cleanup"}

The clock logs a `tick` to the console every second. After "Remove the clock" the messages stop, because `onUnmounted` stops the timer with `clearInterval`. Without that line, the ticks would go on with no clock in sight, and every time the clock appears again it would start yet another timer.

To catch keys such as Escape, a component listens to `keydown` on `window`, so the key works wherever the focus happens to be. Click into the preview of the example first, so that your key presses arrive there.

::playground{dir="examples/05-reactivity/escape-key"}

`removeEventListener` needs the very same function that `addEventListener` received. For that reason `onKeydown` is a named function, not an arrow function created inside the call. A second arrow function with identical code would be a different function to JavaScript, and the listener would stay in place.

## Focus in a dialog

Dialogs follow the [dialog pattern of the WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). When a dialog opens, the focus moves into it, usually to the first element that can take the focus. Escape closes the dialog. When it closes, the focus returns to the element that opened it, and if that element is gone, the app picks another one that fits the task at hand.

To find the way back, the dialog has to remember where the focus was. `document.activeElement` names the element that currently has the focus, and in `onMounted` that's still the element outside the dialog, because the focus only moves inside once `focus` is called. A template ref works inside `Teleport` as well, even though the element ends up at the end of `body` in the DOM.

In the running case, the opening element can vanish. Once a request is confirmed, `ItemView` gives the form a new `key` so that it starts over empty. A new `key` makes Vue remove the old component and mount a new one, and the button "Send request" that opened the dialog disappears along with the old form.

`ItemView` therefore moves the focus to the heading of the form. The heading gets `tabindex="-1"`, which lets it take the focus without becoming a stop for the Tab key. The dialog and the old form only disappear with the next render, so `ItemView` waits with `await nextTick()` before it focuses the heading.

::code{file="case/05-reactivity/{lang}/src/views/ItemView.vue" lines="17-29"}

## In code

For each question, first write down at which moment of the lifecycle the changed code runs.

1. In the focus example, move `search.value.focus()` out of `onMounted` and directly into `<script setup>`. What does the console report?
2. In the lifecycle example, click the counter a few times, remove the card and show it again. What does the counter say, and which hooks run?
3. In the same example, add the hooks `onBeforeMount` and `onMounted` to `App.vue`, logging "App onBeforeMount" and "App onMounted". In which order do the messages of the app and of the card appear on load?
4. In the clock example, remove the line with `clearInterval`, remove the clock and show it again. What appears in the console now?
5. In the Escape example, add `console.log(event.key)` to `onKeydown` and remove the line with `onUnmounted`. What appears when you press keys after closing the notice, and what after opening it again?

:::solution[Answers]
1. `TypeError: Cannot read properties of null (reading 'focus')`. In `<script setup>` the element doesn't exist yet, so `search.value` is `null`.
2. Every click reports `onBeforeUpdate` and `onUpdated`. Removing the card runs `onBeforeUnmount` and `onUnmounted`, showing it runs `setup`, `onBeforeMount` and `onMounted`, and the counter starts at 0 again, because Vue creates a new card with fresh state.
3. "App onBeforeMount", then `setup`, `onBeforeMount` and `onMounted` of the card, and "App onMounted" last. The parent only counts as mounted once its children are.
4. The `tick` messages keep coming after the clock is gone. Once it's shown again, two arrive every second, because the old timer keeps running next to the new one.
5. After closing, every key still shows up in the console, because the listener is still attached to `window`. After opening the notice again, every key shows up twice, since a second listener has joined the first.
:::

## Exercises

In the exercises you make the practice version of the catalog usable with the keyboard, from the search field to the dialog. You'll find the project in the course repo in the folder `exercises/05-reactivity/lifecycle/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Put the focus into the search field as soon as the catalog appears. Get hold of the field in `src/components/SearchBar.vue` with `useTemplateRef` and call its method `focus` in `onMounted`.

:::solution[Solution]
::code{file="exercises/05-reactivity/lifecycle/solution/{lang}/src/components/SearchBar.vue"}

`input.value` only points to the field from `onMounted` on. Because `SearchBar` sets the focus itself, every page that shows the search field gets the focus without any code of its own.
:::
::::

::::exercise[Going further]
The dialog with the details of a thing should close with Escape. In `src/components/BaseDialog.vue`, add a listener for `keydown` on `window` that emits the event `close` when Escape is pressed. Remove the listener when the dialog disappears.

:::solution[Solution]
::code{file="exercises/05-reactivity/lifecycle/solution/{lang}/src/components/BaseDialog.vue" lines="13-15"}

`window.addEventListener('keydown', onKeydown)` in `onMounted` registers the function, and `window.removeEventListener('keydown', onKeydown)` in `onUnmounted` removes it. Calling `emit` from the script requires `const emit = defineEmits(['close'])`. The complete file appears in the solution of the challenge.
:::
::::

::::exercise[Challenge]
When the dialog opens, the focus should sit on its first button. When it closes, the focus goes back to the element that had it before, usually the button "Details". Build this into `BaseDialog`.

:::solution[Solution]
::code{file="exercises/05-reactivity/lifecycle/solution/{lang}/src/components/BaseDialog.vue" lines="1-30"}

The template ref `dialog` points to the element with `role="dialog"`, and `querySelector('button')` finds its first button, which is "Close" as long as the dialog has no actions of its own. `opener` remembers the element that had the focus before, and `onUnmounted` hands the focus back to it. A dialog with fields in front of its buttons should focus the first field instead, so its `querySelector` would look for fields and buttons together.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The console reports `Cannot read properties of null (reading 'focus')`. | Only access the element in `onMounted` or later. Until then, the template ref is `null`. |
| The template ref stays `null` even after mounting. | Spell the name the same way in `useTemplateRef` and in the attribute `ref`. |
| Timers or listeners keep running after you leave a page. | Tear down in `onUnmounted` whatever `onMounted` set up, with `clearInterval` or `removeEventListener`. |
| `removeEventListener` doesn't remove the listener. | Pass the same function that `addEventListener` got, never a new arrow function. |
| When a dialog closes, the focus jumps to the top of the page. | Remember the element that had the focus when the dialog opened, and give the focus back to it on close. |
| An AI assistant fetches an element of a component with `document.querySelector('#search')`. | Use `useTemplateRef`. It finds the element of its own component, even when the component appears several times on the page. |
| An AI assistant writes `this.$refs.search`. | That's the Options API. In `<script setup>`, `useTemplateRef` does the job. |

## Self-check

::::selfcheck
1. In which order do the hooks run when a component appears, changes and disappears?
2. Why is a template ref empty before `onMounted`?
3. Why does a listener on `window` need a counterpart in `onUnmounted`?
4. Where does the focus belong when a dialog appears, and where when it closes?

:::solution[Answers]
1. `setup`, `onBeforeMount` and `onMounted`, then `onBeforeUpdate` and `onUpdated` on every change, and `onBeforeUnmount` and `onUnmounted` at the end.
2. The DOM of the component only comes into being during mounting. Before that, there's no element for the ref to point to.
3. `window` outlives the component. Without `removeEventListener`, the listener keeps reacting and holds on to the component's state.
4. When the dialog opens, on an element inside it, usually the first one that can take the focus. When it closes, back on the element that opened it, or on another fitting element if that one is gone.
:::
::::

:::assignment
Of the wish from part 4, the favorites and the category after a reload are still missing. The volunteer doesn't want to copy the code from the [chapter on watchers](../watchers/) for them, and so the [next chapter](../composables/) builds the first composables.
:::
