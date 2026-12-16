---
title: Component libraries and CSS
description: Scoped CSS, CSS modules and v-bind in single file components, and what a component library or Tailwind CSS adds to a project.
sidebar:
  order: 9
---

So far, every component in the course has come with its own CSS. Vue offers several ways to keep the styles in a single file component limited to that component. If you'd rather not design forms, tables, menus and dialogs yourself, you can turn to a library of ready-made components or to a CSS framework.

## In your project

A library saves time on elements that are hard to build well, such as a date picker, a sortable table or an accessible menu. In return, it brings its own look, extra weight in the build and a dependency that's hard to get rid of later. Before you pick one, check that it supports your version of Vue, that it's actively maintained and that it documents how it handles the keyboard and screen readers. For a small project, your own CSS with `scoped` is often all you need.

## A small example

With `<style scoped>`, Vue gives every element of the component a unique attribute and adds that attribute to the selectors, so the rules only apply inside this component. The root element of a child component carries its parent's attribute as well, which lets `.card .price` reach the price. An element further down inside the child can only be reached with `:deep()`. The paragraph below the card has the same class `price` but keeps its plain look, because it isn't inside the card.

::playground{dir="examples/optional/scoped-styles"}

`v-bind()` inside CSS ties a value to the component's state. Vue sets it as a CSS variable and updates it whenever the state changes.

::playground{dir="examples/optional/css-binding"}

`<style module>` turns every class into a unique name, which the template gets from `$style`. The playground doesn't support CSS modules, but in a Vite project the component works as shown.

::code{file="examples/optional/css-module/{lang}/StatusBadge.vue"}

The well-known libraries for Vue 3 differ mostly in how they look and how they're licensed.

| Library | What stands out | License |
|---|---|---|
| Vuetify | components in Material Design | MIT |
| Quasar | more than 120 components and its own build tools | MIT |
| Element Plus | components with a design of their own | MIT |
| Naive UI | components with a design of their own | MIT |
| Reka UI, formerly Radix Vue | unstyled components that only bring behavior and accessibility | MIT |
| PrimeVue | needs a license key from version 5 on | a license of its own, PrimeVue 4 under MIT |

Read the license and the page on accessibility before you decide, and keep in mind that not every library has such a page.

Tailwind CSS takes another approach. Instead of using ready-made components, you write small classes such as `flex` or `p-4` straight into the template. With Vite, you add it through the plugin `@tailwindcss/vite` and the line `@import "tailwindcss";` in your CSS. Tailwind scans your files for class names as plain text, so a class name that your code assembles at run time gets no CSS. Tailwind also removes the bullets from lists, and VoiceOver then stops announcing those lists as lists unless they carry `role="list"`.

## Official links

- [Vue documentation, CSS in single file components](https://vuejs.org/api/sfc-css-features.html)
- [Vuetify](https://vuetifyjs.com/), [Quasar](https://quasar.dev/), [Element Plus](https://element-plus.org/), [Naive UI](https://www.naiveui.com/), [Reka UI](https://reka-ui.com/) and [PrimeVue](https://primevue.dev/)
- [Tailwind CSS with Vite](https://tailwindcss.com/docs/installation/using-vite)
