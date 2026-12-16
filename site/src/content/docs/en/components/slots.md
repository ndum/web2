---
title: Slots
description: Passing content to a component with slots, setting fallback content, using named and scoped slots, and building a page frame and a dialog that screen readers recognize.
sidebar:
  order: 4
---

:::assignment
Martina Hostettler has written her wish down as an assignment.

> As a member, I want to see my request once more and confirm it before it goes out, so that I don't send wrong details.

The volunteer has added a second wish. The catalog and the page of a thing should share one frame with a header and a footer, without every page assembling it on its own. The acceptance criteria are:

1. After "Send request", a dialog appears with the thing, the days and the member number.
2. The dialog has the buttons "Confirm" and "Back", and the request is recorded only after "Confirm".
3. The catalog and the page of a thing sit in the same frame with a header and a footer.
:::

:::goals
After this chapter you can

- pass content to a component with a default slot,
- set fallback content for an empty slot,
- use named slots for several places in a component,
- hand data of a component to the content of a slot with scoped slots,
- build a page frame and a dialog as components that a screen reader recognizes as a dialog with a title.
:::

## Passing content

With props you give a component values such as a name or a number. Sometimes, though, a component should take whole pieces of content, a paragraph with emphasis, a button or another component, and slots handle this. `<slot />` in the template marks the spot where the content appears that the parent writes between the component's tags.

::playground{dir="examples/04-components/default-slot"}

The first `InfoBox` shows the text with the name in bold. The second one gets nothing and shows the fallback content between `<slot>` and `</slot>`. The content of a slot belongs to the parent, so it can use the parent's data but not the data of the component it goes into.

## Named slots

A page frame needs several places, one for the header, one for the content and one for the footer. For this, slots get a name, as in `<slot name="header">`. The parent fills them with `<template #header>`, the short form of `v-slot:header`. Everything outside such a `<template>` ends up in the default slot, which has no name.

::playground{dir="examples/04-components/named-slots"}

`PageLayout` decides how header, content and footer are arranged, and the pages decide only what goes into them. If the association changes the frame later, one file changes instead of every page.

![Content fills the slots of a component. On the left the template of the parent component with BaseDialog. It fills the slot title with the title, the default slot with the text of the request and the slot actions with a button. On the right the template of BaseDialog with the three places slot name title, slot and slot name actions. Arrows connect each piece of content with its slot.](../../../../assets/figures/en/p4c4-slots.svg)

## A dialog with slots

The dialog for the request is a general building block, hence the name `BaseDialog`, and it knows nothing about reservations. Its slots take the title, the content and the buttons. Without buttons, it shows a close button that emits the event `close`.

::playground{dir="examples/04-components/dialog"}

For a screen reader to recognize the dialog, it carries `role="dialog"` and `aria-modal="true"`. `aria-labelledby` points to the id of the title, which a screen reader reads out as soon as the focus is inside the dialog. The id comes from `useId()`, a function added in Vue 3.5 that returns a unique id in every component, so two dialogs never get in each other's way.

This doesn't make the dialog fully accessible yet. The focus doesn't move into it when it opens, and the Escape key doesn't close it. Both need access to elements of the DOM, which part 5 provides with template refs. The HTML element `<dialog>` with its method `showModal()` handles both on its own and is an alternative, though it also needs a template ref.

## Scoped slots

Sometimes the component knows the data, but the parent should decide how they look. `ItemList` knows the things and builds the list. In the catalog the list should show cards, in a short overview only the names. For this, the component hands data to the slot, as in `<slot name="item" :item="item">`. These data are available in the content that the parent writes for the slot. The parent receives them with `<template #item="{ item }">`, and `item` exists only inside that `<template>`.

::playground{dir="examples/04-components/scoped-slot"}

In the first list `App` shapes the entries, while the second one shows the fallback content with the name. The content of the slot receives data from the scope of the component, which is where the name scoped slot comes from.

## In code

With the example on the dialog you predict which content ends up in which slot and when the fallback content appears.

1. What does the dialog show if `App` leaves out the `<template #actions>`? And what if `#title` is missing as well?
2. Open the dialog and inspect it with the browser's developer tools. Which element does `aria-labelledby` point to?
3. Put two `BaseDialog` components next to each other in `App`. Do their titles have the same id?
4. Move the paragraph about the drill into a `<template #default>`. Does anything change, and why?

:::solution[Answers]
1. Without `#actions` the dialog shows the fallback content, the button "Close", which emits the event `close` and closes the dialog. If `#title` is missing too, the title reads "Notice".
2. The heading `h2` of the dialog. Its id comes from `useId()` and looks something like `v-0`.
3. No. `useId()` returns a different id in every component, such as `v-0` and `v-1`, and every dialog points to its own title.
4. Nothing changes. Content outside a named `<template>` ends up in the default slot anyway, and `#default` only states explicitly what Vue would do on its own.
:::

## Exercises

In the exercises you build the frame of the page, the dialog for the request and a list with a scoped slot, in the project `exercises/04-components/slots/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Create `src/components/PageLayout.vue`. The component has a slot `header` in a `header` element, the default slot in a `main` element and a slot `footer` in a `footer` element. If the header gets no content, it shows "Lorraine Commons". Frame the page in `App.vue` with this component, so that `App.vue` itself no longer contains a `header` element.

:::solution[Solution]
::code{file="exercises/04-components/slots/solution/{lang}/src/components/PageLayout.vue"}

In `App.vue` the content of the page sits between `<PageLayout>` and `</PageLayout>`, with header and footer in `<template #header>` and `<template #footer>`. The import `import PageLayout from '@/components/PageLayout.vue'` goes with it.

```vue
<template>
  <PageLayout>
    <template #header>
      <a href="#/">Lorraine Commons</a>
    </template>

    <h1>{{ drill.name }}</h1>
    <button type="button" class="send" @click="open = true">Send request</button>
    <h2>More things</h2>
    <ul class="catalog">
      <li v-for="item in items.slice(0, 6)" :key="item.id">{{ item.name }}</li>
    </ul>

    <template #footer>
      Wednesday 5 to 7 p.m., Saturday 10 a.m. to 1 p.m.
    </template>
  </PageLayout>
</template>
```

Everything outside a named `<template>` goes into the default slot and so into the element `main`.
:::
::::

::::exercise[Going further]
Create `src/components/BaseDialog.vue`. The slot `title` sits in an `h2`, the default slot below it and the slot `actions` at the end. Without buttons, the dialog shows a button "Close" that emits the event `close`. The outer element of the dialog carries `role="dialog"`, `aria-modal="true"` and `aria-labelledby` with the id of the title. In `App`, the button "Send request" opens the dialog with the title "Check the request" and the buttons "Confirm" and "Back".

:::solution[Solution]
::code{file="exercises/04-components/slots/solution/{lang}/src/components/BaseDialog.vue" lines="1-24"}

`App` shows the dialog with `v-if` and fills its slots.

::code{file="exercises/04-components/slots/solution/{lang}/src/App.vue" lines="41-48"}

`$emit('close')` in the template emits the event, so the script doesn't need the function that `defineEmits` returns. Declaring the event with `defineEmits(['close'])` still documents it.
:::
::::

::::exercise[Challenge]
Create `src/components/ItemList.vue`. It gets the prop `items` and shows an entry for every thing. Every entry is a slot `item` that passes the thing as `item` and shows the name when it gets no content. Use the list in `App` for the other things and show the deposit of each thing, for example "Drill, deposit CHF 20.00".

:::solution[Solution]
::code{file="exercises/04-components/slots/solution/{lang}/src/components/ItemList.vue"}

::code{file="exercises/04-components/slots/solution/{lang}/src/App.vue" lines="30-34"}

`ItemList` handles the list and the keys, and `App` only decides what an entry contains. The same list can show cards on the favorites page and a short line here.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The content of a slot accesses data of the component and gets nothing. | A slot sees only the parent's data. The component passes data on through a scoped slot. |
| Vue reports `v-slot can only be used on components or <template> tags.` | Put `#header` on a `<template>` or directly on the component, not on a `div`. |
| Content meant for a named slot shows up in the default slot. | Put the content into a `<template #name>`. |
| A dialog has no `role` and no label, and a screen reader doesn't recognize it. | Set `role="dialog"`, `aria-modal="true"` and `aria-labelledby`. |
| Every dialog uses the fixed id `dialog-title`, so two dialogs share it. | Create the id with `useId()`. |
| An AI assistant writes `slot="header"` on an element. | That syntax comes from Vue 2, and in Vue 3 the content ends up in the default slot. Use `<template #header>`. |

## Self-check

::::selfcheck
1. How do props and slots differ?
2. When does the fallback content of a slot appear?
3. How does content get into a named slot?
4. What do you need a scoped slot for?

:::solution[Answers]
1. Props pass values, while slots pass whole pieces of content made of HTML and components.
2. When the parent passes nothing for that slot.
3. The parent puts it into a `<template #name>`, and the component shows it where `<slot name="name">` sits.
4. For cases where the component knows the data but the parent should decide how they look, such as the entries of a list.
:::
::::

:::assignment
Martina Hostettler types in her member number for every request, although the app knows who is signed in. The volunteer would also like the dialog to sit at the end of the page rather than in the middle of the form.
:::
