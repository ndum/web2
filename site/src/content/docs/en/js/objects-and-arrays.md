---
title: Objects and arrays
description: The counter helper keeps the nine things from the counter as objects in an array. Creating and reading objects and arrays, references and copies, destructuring and optional chaining.
sidebar:
  order: 4
---

::::step{n="4"}
It knows the drill, can tell whether a thing is in and counts the days of a loan. In this step it takes the nine things from the counter into an array as objects and counts what is in.

:::details[Code up to step 3]
::code{file="examples/js/functions/{lang}/desk.mjs"}
:::
::::

An app's data almost always consists of objects and arrays. Each thing in the catalog is an object, and the catalog is an array of such objects. Vue later makes this data reactive, which means the page follows every change to it by itself, but the basics stay the same.

:::goals
After this step you can

- create objects and arrays and read and change their values,
- loop over an array of objects,
- explain why two variables can point to the same object,
- pull values out with destructuring and guard against missing values with `?.`.
:::

## A thing as an object

In [step 1](../variables/) the details of the drill sat in separate variables, and `isIn` from [step 3](../functions/) already received a small object. An object bundles such values under names, its keys. You read a value with a dot, as in `item.deposit`, or with square brackets when the key is stored in a variable.

::code{file="examples/js/objects-and-arrays/{lang}/item.mjs"}

`item[field]` reads the key named by `field`, here `availableFrom`. An object can grow after it was created, and `item.category = 'Kitchen'` adds a new key even though `item` was declared with `const`. `Object.keys` returns all keys as an array, `Object.values` all values and `Object.entries` both as pairs.

## The catalog as an array

An array is an ordered list. Its positions count from 0, `items[0]` is the first thing, and `items.length` tells you how many there are. The figure shows where the raclette oven ends up in the array of the nine things from the counter.

![The raclette oven as an object in the array. On the left an object for the raclette oven with the keys id, name, deposit and availableFrom and their values 3, Raclette oven, 30 and null. An arrow leads into an array with the nine things from the counter. There the object stands in third place, at items\[2\], after the drill at items\[0\] and the tent for four at items\[1\]. The other six things stand at items\[3\] to items\[8\].](../../../../assets/figures/en/j4-object-in-array.svg)

The counter helper keeps the nine things from the counter in an array, one per line. A loop from [step 2](../control-flow/) goes through them in order, and `isIn` from [step 3](../functions/) says whether a thing is in. `inStock` counts the things that are in, and `depositOut` adds up the deposits of the things on loan.

::code{file="examples/js/objects-and-arrays/{lang}/desk.mjs"}

`for...of` hands you the next object in every round, which is why the variable is called `item` and not `i`.

Arrays come with methods that change an array or search it.

| Method | What it does | Changes the array |
|---|---|---|
| `push(value)` | adds a value at the end | yes |
| `includes(value)` | checks whether a value is there | no |
| `indexOf(value)` | returns the position of a value, or -1 when it is missing | no |
| `splice(start, count)` | removes as many elements as `count` says, starting at the position `start` | yes |

The next example keeps a list with the ids of all things on loan.

::code{file="examples/js/objects-and-arrays/{lang}/methods.mjs"}

When the bike trailer goes out, `push` adds its `id` 9 at the end of the list. Whether the projector is on loan, `lent.includes(6)` answers with `false`, because 6 isn't in the list. When the beer bench set comes back, `splice` needs the position of its `id`, which `indexOf` provides. Since `push` and `splice` change the array itself, every part of the code that uses `lent` sees the updated list.

## References and copies

A variable holds a reference to an object rather than the object itself. When you assign a thing to a second variable, both point to the same object.

::code{file="examples/js/objects-and-arrays/{lang}/references.mjs"}

`sameDrill` is a second name for the drill, not a second drill. Change the deposit through `sameDrill`, and the drill in the catalog has a deposit of 25 francs as well. The spread operator `...` makes a copy by moving all fields into a new object. Fields written after it overwrite the copied ones, so `copy` is back at 20 francs. Spread works the same way for arrays, and `[...favorites]` is a new array with the same values.

For objects, `===` compares the references, not the content, so the copy differs from the original while the second name equals it. Spread copies only the top level. The unit [JSON and data formats](../json/) shows how `structuredClone` copies inner objects as well, and part 1 goes deeper in the chapter [Values and references](../../javascript/values-and-references/).

## Destructuring and missing values

Destructuring pulls several values out of an array or an object at once. For arrays the position counts, for objects the name.

::code{file="examples/js/objects-and-arrays/{lang}/destructure.mjs"}

`const [first, ...rest] = items` takes the first thing and collects the others in a new array. `const { name, availableFrom, category = 'no category' } = items[1]` pulls out two fields and sets a default, because the tent has no category in this array. The last line asks for the name of an owner who doesn't exist. Unprotected, `items[1].owner.name` would throw a `TypeError`, since `owner` is `undefined`. Optional chaining with `?.` stops at that point and returns `undefined`, and `??` puts "association" in its place.

Destructuring also works for parameters, so `function describe({ name, deposit })` takes the fields straight from the object it receives. In Vue you will see this with composables that return several values in one object, such as `const { favorites, toggle } = useFavorites()`.

## Exercises

::::exercise[Getting started]
Create the lawn mower as the tenth thing, with the `id` 10 and a deposit of CHF 40. It is in at the moment. Add it to the catalog of nine things with `push`, then print the new length and the name of the last thing.

:::solution[Solution]
::code{file="examples/js/objects-and-arrays/{lang}/solution-1.mjs"}

`push` changes the array itself, so `const` is fine. The last thing sits at position `items.length - 1`, here 9.
:::
::::

::::exercise[Going further]
Write a function `byId(items, id)` that returns the thing with that `id`, or `undefined` if there is none. Try it with the projector and with the `id` 12, which the counter helper doesn't know.

:::solution[Solution]
::code{file="examples/js/objects-and-arrays/{lang}/solution-2.mjs"}

The loop returns the thing as soon as the `id` matches, which also ends the function. When it finds none, the last line returns `undefined`. `items.find((item) => item.id === id)` does the same more briefly, and part 1 introduces these array methods.
:::
::::

::::exercise[Challenge]
A member keeps their favorites as an array of ids, `[3, 6, 8]`, and wants to take the projector with the `id` 6 off the list. Copy the list before you remove the `id`, and show with your output that the old list stays the same.

:::solution[Solution]
::code{file="examples/js/objects-and-arrays/{lang}/solution-3.mjs"}

`[...favorites]` creates a new array. `splice` removes one element at the position that `indexOf` returns, and it changes only the copy. Without the copy, `splice` would change the member's list as well.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| After `sameDrill.deposit = 25`, the drill in the catalog has a deposit of 25 francs too. | `sameDrill` points to the same object. Copy with `{ ...drill }` when the original should stay as it is. |
| `items[9]` returns `undefined`. | Arrays count from 0, so the ninth thing is `items[8]` and the last one `items[items.length - 1]`. |
| `item.owner.name` stops with a `TypeError`. | Write `item.owner?.name` when a value can be missing. |
| Two objects with the same content aren't equal under `===`. | Compare a unique field such as the `id`. |
| `const` is expected to protect an object from changes. | `const` only prevents a new assignment to the variable, and the fields can still change. |

## Self-check

::::selfcheck
1. Why does `sameDrill.deposit = 25` change `items[0]` as well?
2. When do you need `item[key]` instead of `item.key`?
3. What does `items.length` return after a `push`, and at which position is the new thing?

:::solution[Answers]
1. `sameDrill` and `items[0]` are two names for the same object. The assignment changes the object itself, not one of the variables.
2. When the key is stored in a variable or isn't a valid name, as with `item[field]`.
3. The old length plus one. The new thing sits at the end, at position `items.length - 1`.
:::
::::

:::next
The volunteers would like to read the things as a list and search it, which is what step 5 is about. Continue with [J5 Strings and template literals](../strings/).
:::
