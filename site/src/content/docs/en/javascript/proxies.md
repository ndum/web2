---
title: Proxies and getters
description: A deep dive into getters, setters and Proxy, with a small reactive system that shows how Vue notices that data change.
sidebar:
  order: 5
  badge:
    text: Deep dive
---

This chapter is a deep dive. The exam doesn't cover it, and Vue works whether or not you have read it. It shows, though, how Vue notices that data have changed and why some bugs in Vue look the way they do. Part 5 comes back to it.

:::goals
After this chapter you can

- write getters and setters and explain when their code runs,
- intercept reading and writing an object with a `Proxy`,
- explain how a reactive system notices changes with `track` and `trigger`,
- describe how the example differs from Vue.
:::

## Getters and setters

From the outside, a getter looks like a field, but it is a function that runs on every read, and a setter runs on every write. You know both from the classes in the unit [J6 Classes and this](../../js/classes/), and they work the same way in plain objects.

::code{file="examples/01-javascript/proxies/{lang}/getter.mjs"}

`days` computes its value afresh on every read, so it is right even after the end of the reservation has changed. The setter of `deposit` checks every new value before storing it. Reactivity means that a system notices changes to data by itself and responds to them. Getters and setters show what it rests on, since merely reading or writing a field runs code. They only cover fields that are known when the code is written, however, and a field added later goes unnoticed.

## Proxy

A `Proxy` wraps a whole object. Every access first goes to functions you define, which are called traps. `get` runs when a field is read and `set` when it is written, even for fields that don't exist yet.

::code{file="examples/01-javascript/proxies/{lang}/proxy.mjs"}

The proxy reports every access and then passes it on to the actual object, which is how the new date ends up in `item` as well. A `set` has to return `true`, or the write counts as failed. In a module, JavaScript then throws a `TypeError`, because strict mode applies there.

## A small reactive system

A proxy can tell which code reads which fields. When one of those fields changes later, exactly that code can run again, and Vue's reactivity rests on this principle. Vue calls the code that should run again an effect, a function that reads data and runs again whenever those data change.

::code{file="examples/01-javascript/proxies/{lang}/reactive.mjs"}

`watchEffect` records the function as the active effect and runs it once. While it runs, it reads `counts.available` and `counts.total`, and the `get` trap notes for both fields that this effect depends on them. Vue calls this step `track`. When someone writes one of the fields later, the `set` trap runs every noted effect again, a step Vue calls `trigger`. A new line therefore appears after every change without anyone calling the output by hand.

## The difference from Vue

The example shows only the idea. This is how Vue puts it into practice.

1. Vue notes the effects per object and per field, in a `WeakMap` with the objects as keys. A `WeakMap` maps objects to values without holding on to the objects. Once nobody needs an object anymore, JavaScript may remove it from memory along with its entry. The example notes the effects per field only, so two objects with the same fields get in each other's way, as the challenge shows.
2. `reactive()` returns a proxy like the one in the example. For single values such as a number there is `ref()`. A number can't be wrapped in a proxy, so Vue puts it into an object with a getter and a setter for `value`.
3. Vue doesn't run effects right after each change. It collects them and updates the interface once, before the browser redraws the page.
4. Vue makes nested objects reactive only when someone reads them.

These details explain a bug that part 5 looks at more closely. When you destructure a reactive object into single variables, you read the values from the proxy once. From then on the variables hold ordinary values, and changes to the object no longer trigger any effect.

## Exercises

This deep dive has no exercise project with tests. You solve the exercises in a file of your own, start the solutions here with "Run" and change them with "Edit".

::::exercise[Getting started]
A member borrows several things for a trip. The object `trip` has a list `items` with these things and their deposits. Give it a getter `total` that returns the sum of the deposits, and check that `total` is still right after another thing has been added.

:::solution[Solution]
::code{file="examples/01-javascript/proxies/{lang}/solution-1.mjs"}

The getter computes the sum with `reduce` on every read, so it is right after `push` without any further step. A field `total` computed once when the object is created would be out of date afterwards.
:::
::::

::::exercise[Going further]
Write a function `checked(item)` that wraps a thing in a proxy. The proxy allows only deposits between 10 and 80 francs and throws a `RangeError` for anything else. All other fields can be changed freely.

:::solution[Solution]
::code{file="examples/01-javascript/proxies/{lang}/solution-2.mjs"}

The `set` trap checks only the field `deposit` and lets every other field through. Unlike a setter, a proxy covers the whole object, so the check applies even when the field didn't exist yet when the thing was created.
:::
::::

::::exercise[Challenge]
In the reactive system of the example, two objects get in each other's way. When the field `available` of a tent changes, the effect of a drill runs too, although it reads only the drill. Rebuild the system so that it notes the effects per object and per field, as Vue does.

:::solution[Solution]
::code{file="examples/01-javascript/proxies/{lang}/solution-3.mjs"}

The `WeakMap` gives each object a `Map` of its own from fields to effects. The change to the tent finds no effect in the tent's map, so the output shows only the two lines of the drill. Because the `WeakMap` doesn't hold on to its keys, an object nobody needs anymore doesn't stay in memory on its account. Vue uses the same structure.
:::
::::

## Self-check

::::selfcheck
1. When does the code of a getter run?
2. What can a proxy do that a setter can't?
3. What does a reactive system note when a field is read, and what does it do when a field is written?
4. Why does a variable taken from a destructured reactive object lose its reactivity?

:::solution[Answers]
1. Every time the field is read.
2. A proxy intercepts access to every field of an object, including fields that are added later. A setter covers only the one field it was written for.
3. On a read, it notes which effect needs which field. On a write, it runs the effects that need the changed field.
4. Destructuring reads the value from the proxy once. The variable then holds an ordinary value, and access to it no longer goes through the proxy.
:::
::::
