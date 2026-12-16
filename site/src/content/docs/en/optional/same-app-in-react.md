---
title: The same app in React
description: The catalog with search and favorites in React, with useState, props, a function passed as a prop and a test that needs no extra library.
sidebar:
  order: 10
---

The chapter [Frameworks compared](../../vue/frameworks/) set Vue, React and Angular side by side. This page shows the catalog of Lorraine Commons with search and favorites in React, the same features that parts 3 to 5 built in Vue. In React, a component is a function that returns JSX, a syntax that looks like HTML but is really JavaScript.

## In your project

You pick the framework for your project yourself, as the [project assignment](../../project/assignment/) provides. React pays off if you need it at work or already know it. You know components, props, state, derived values and routing from the course, and mostly the names and a few rules change. The table in the section [Transfer](../../vue/frameworks/#transfer) maps the terms of one framework onto the other.

For new projects, [react.dev](https://react.dev/learn/creating-a-react-app) recommends a framework such as Next.js or React Router. You can still build an SPA without a server of its own with Vite, as the example does. A few rules work differently than in Vue. You never change state directly, you set a new value with the function from `useState`, and for an array that new value is a copy. You call Hooks such as `useState` only at the top level of a component and never inside a condition, and you only need `useEffect` to keep a component in sync with something outside React.

## A small example

The example is in `optional/react/en` and runs with Vite. `useState` returns the current value and a function that sets a new one. After such a change, React runs the whole function `App` again and draws whatever has changed. A derived value such as the search hits needs no `computed` for this reason, since React simply calculates it again on every run. The search field is controlled, meaning its value comes from the state and `onChange` reports every keystroke.

::code{file="optional/react/{lang}/src/App.jsx"}

The card receives its props as a single object. Instead of emitting an event, it calls the function that its parent passed in as a prop. `App` thus keeps the favorites in its own state, as in the chapter [State in the right place](../../state/where-state-belongs/).

::code{file="optional/react/{lang}/src/ItemCard.jsx"}

The test renders the app into a happy-dom element with `createRoot`. `act` makes sure that React has applied all changes before the test checks anything. Larger projects usually rely on React Testing Library, which makes finding elements and typing easier.

::code{file="optional/react/{lang}/tests/app.test.jsx" lines="1-25"}

## Official links

- [React documentation, Learn React](https://react.dev/learn)
- [React documentation, build a React app from scratch](https://react.dev/learn/build-a-react-app-from-scratch)
- [React documentation, act](https://react.dev/reference/react/act)
- [Vite, getting started](https://vite.dev/guide/)
