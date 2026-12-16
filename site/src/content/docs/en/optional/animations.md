---
title: Animations and transitions
description: Transition and TransitionGroup in Vue, transitions between pages, and consideration for people who prefer less motion.
sidebar:
  order: 7
---

When an element appears, disappears or moves without any animation, the page jumps straight from one state to the next. A short transition shows what changed. Vue comes with two components for this, `<Transition>` for a single element and `<TransitionGroup>` for lists. Both add CSS classes at the right moments, and you write the animation itself in CSS.

## In your project

Transitions help wherever a change might otherwise go unnoticed, such as a message that appears, an entry that leaves a list or a dialog that opens. Keep them short, since a few tenths of a second are enough. Some people get dizzy or nauseous from motion on screen and set their operating system to reduce it. CSS reads that setting through the media query `prefers-reduced-motion`, and every animation in your project should respect it.

## A small example

`<Transition>` wraps an element that appears and disappears through `v-if` or `v-show`. As the element appears, Vue applies the classes `fade-enter-from`, `fade-enter-active` and `fade-enter-to` in turn, and as it disappears, the matching classes with `leave` in their names. The `fade` part comes from the attribute `name`. Vue waits until the CSS transition has finished before it removes the element.

::playground{dir="examples/optional/transition-fade"}

For lists, `<TransitionGroup>` animates each entry separately. Every entry needs a key, so Vue can tell which one arrives, leaves or moves. The class `list-move` animates the entries that change places. `position: absolute` takes a leaving entry out of the page flow, which lets the other entries move up while it fades out.

::playground{dir="examples/optional/transition-list"}

Between pages, `<Transition>` animates the component that `RouterView` passes out through its slot. With `mode="out-in"`, the old page leaves before the new one comes in.

::playground{dir="examples/optional/route-transition"}

In all three examples, a media query turns the transitions off when the system asks for less motion. The change still happens, only without the animation.

Browsers now offer an interface of their own for transitions like these. `document.startViewTransition()` captures an image of the page, lets you change the state and then cross-fades from the old image to the new one. The method is available in Chrome and Edge from version 111, in Safari from version 18 and in Firefox from version 144. Check whether it exists anyway, and fall back to changing the state directly.

## Official links

- [Vue documentation, Transition](https://vuejs.org/guide/built-ins/transition.html)
- [Vue documentation, TransitionGroup](https://vuejs.org/guide/built-ins/transition-group.html)
- [Vue Router, transitions between pages](https://router.vuejs.org/guide/advanced/transitions.html)
- [MDN, prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)
- [MDN, View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- [WCAG 2.2, Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
