---
title: Values and references
description: How primitive values and objects differ when you assign them, copies with spread and structuredClone, comparisons, and changes that leave the original as it was.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler reports a bug. The association bought two more tents for four, and a volunteer entered them in the catalog with a small function.

> Since the new tents went into the catalog, something odd has been happening. When someone borrows one of them, the other one shows up as on loan too. But we have two.

The acceptance criteria are:

1. Each tent is an entry of its own in the catalog, with an id of its own.
2. Borrowing a tent changes only that one tent.
3. The parts of a tent, such as the pegs, belong to that tent alone.
:::

:::goals
After this chapter you can

- explain how primitive values and objects differ when you assign them,
- find bugs in which two variables point to the same object,
- copy objects and arrays shallowly with spread and deeply with `structuredClone`,
- compare objects and change data without changing the original.
:::

## Values and references

When you assign a number to a second variable, that variable gets a copy of the value. For an object, JavaScript copies only the reference to it, as the unit [J4 Objects and arrays](../../js/objects-and-arrays/#references-and-copies) shows with the drill. The example puts the two cases side by side.

::code{file="examples/01-javascript/values-and-references/{lang}/references.mjs"}

`copy += 1` changes only `copy`, and `count` stays 3. `sameTent`, however, points to the same tent as `tent`, so the date shows up under both names and `===` reports `true`. Every object behaves like this, arrays, dates and functions included. Only primitive values such as strings, numbers, booleans, `null` and `undefined` are copied when you assign them.

## Objects in functions

A function receives the same references as the variables you pass to it, so it can change an object that is passed in.

::code{file="examples/01-javascript/values-and-references/{lang}/params.mjs"}

`markAsLent` changes the object that `drill` points to as well. `shout`, in contrast, assigns a new value to its parameter `name`, which changes only the variable inside the function, while the variable `name` outside keeps its value. A function that changes the objects passed to it has a side effect that the call doesn't reveal. Functions like that easily cause bugs such as the one with the tents.

## The bug with the tents

The volunteer's function looks harmless. Read it and predict what the two lines at the end print.

::code{file="examples/01-javascript/values-and-references/{lang}/bug.mjs"}

The loop pushes the same object into the array twice, so `items[0]` and `items[1]` are one tent with two places in the list. Lending `items[0]` therefore lends `items[1]` as well. The ids give the bug away too. The second pass overwrote the id of the single object, and both places show 2. Each tent needs an object of its own.

## Copies

You create a new object with the same fields with the spread operator `...`, which you know from [J4](../../js/objects-and-arrays/#references-and-copies). The figure shows the tent from the first example with a copy that `const tentCopy = { ...tent }` made before the tent was lent. `sameTent` points to the same object as `tent`, while `tentCopy` points to an object of its own in which `availableFrom` is still `null`.

![Two variables, one object. On the left are the variables tent, sameTent and tentCopy, on the right two objects in memory. An arrow leads from tent and one from sameTent to the same object, in which availableFrom equals 2026-11-14. An arrow leads from tentCopy to a second object, which was made with the spread operator and in which availableFrom is still null.](../../../../assets/figures/en/p1c2-references.svg)

The next example copies a tent that keeps its parts in an array.

::code{file="examples/01-javascript/values-and-references/{lang}/copies.mjs"}

After `{ ...tent }` the copy has a field `availableFrom` of its own, and lending the copy leaves the original alone. The array `parts`, however, wasn't copied, only the reference to it. Original and copy share their parts, so the original has three afterwards. Spread copies shallowly, only the top level.

`structuredClone` from the unit [J9 JSON and data formats](../../js/json/#copies) copies deeply, with every object and array inside. The copy `deepCopy` therefore has parts of its own, and `pop` takes none away from the original. `structuredClone` can't copy functions and reports an error when it meets one, and objects of a class lose their class. For data such as the catalog, which comes from the server as JSON, it is a good fit.

## Comparing

When you compare objects, the references count as well, as in [J4](../../js/objects-and-arrays/#references-and-copies). The example compares two tents with the same content.

::code{file="examples/01-javascript/values-and-references/{lang}/compare.mjs"}

To `===`, two objects with the same content are different, but two equal strings are the same. Things in the catalog are therefore compared through the field that makes each of them unique, the `id`. Comparing through `JSON.stringify` happens to work here but isn't reliable, because it depends on the order of the fields and turns dates into text.

## Changing without side effects

Instead of changing a thing in the catalog, a function can return a new list in which only the changed thing is a new object. This takes the method `map`, which the [next chapter](../functions-and-arrays/) covers in detail. `map` calls a function for every element of an array and builds a new array of the same length from the return values. The old array stays as it was.

::code{file="examples/01-javascript/values-and-references/{lang}/update.mjs"}

For the thing with the matching `id`, the arrow function in `map` returns a new object with the date, and for every other thing it returns the old object. The new list thus keeps the unchanged things as references, and only the lent tent is new. That takes little memory, and a single comparison with `===` tells you whether a thing has changed. React, for example, detects changes to state this way. Vue also notices changes to existing objects, as part 5 shows, but a function without side effects is still easier to understand and to test, because it acts only through its return value.

## In code

Here you examine the two functions from `params.mjs`. Before each change, write down what you expect, then check it with "Edit" and "Run".

::code{file="examples/01-javascript/values-and-references/{lang}/params.mjs"}

1. In `markAsLent`, replace the line with `item = { ...item, availableFrom: '2026-11-14' }`. What does the program print now?
2. Restore the line. Let `shout` return the name with `return name.toUpperCase()` and add `console.log(shout(name), name)` at the end. What does the new line show?
3. Add `console.log(drill === { ...drill }, drill.name === name)` instead. What appears, and why?
4. Why can `markAsLent` change the object even though `drill` was declared with `const`?

:::solution[Answers]
1. `null Drill`. The assignment gives only the parameter `item` a new object. `drill` still points to the old one, which nobody changed.
2. `DRILL Drill`. `toUpperCase` returns a new string, which `shout` now hands back. `name` keeps its value, because a string can't be changed.
3. `false true`. Spread creates a new object, and for objects `===` compares the references. Strings, on the other hand, `===` compares by their content.
4. `const` only keeps `drill` from getting another value. The fields of the object the variable points to can still change, also through the parameter of a function.
:::

## Exercises

In the exercises you fix the volunteer's functions until the things in the catalog no longer share anything. They are in the course repo in the folder `exercises/01-javascript/references/en`. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Fix `addCopies` in `src/catalog.js`. Each copy should be an object of its own with the next free id, and the thing passed in should stay unchanged. The tests in `level-1.test.js` check this.

:::solution[Solution]
One line does it, `items.push({ ...thing, id: items.length + 1 })`. Spread creates a new object in every pass and carries all fields over, and the `id` after it replaces the id. Since the function no longer sets `thing.id`, the thing passed in stays unchanged.
:::
::::

::::exercise[Going further]
A volunteer adds a part to a thing, such as a tarp to a tent. `addPart` in `src/catalog.js` does this by changing the thing in the array passed in. Rewrite the function so that it returns a new list in which the thing has a new array `parts` with the additional part. The old list, its things and their parts stay unchanged, and all other things remain the same objects.

:::solution[Solution]
::code{file="exercises/01-javascript/references/solution/{lang}/src/catalog.js" lines="9-13"}

`map` builds the new list. For the thing it looks for, `{ ...item }` creates a new object, but spread copies only the top level, so the array `parts` would still be the one of the old thing. The new object therefore gets an array of its own with the additional part through `[...item.parts, part]`. `map` takes all other things over unchanged, and the third test checks that with `toBe`, which compares with `===`. A `for...of` loop that fills a new list passes the tests as well.
:::
::::

::::exercise[Challenge]
Tents have parts, such as `parts: ['Pegs', 'Poles']`. Change `addCopies` so that every copy has parts of its own and the parts of the template stay unchanged when someone adds a part to a copy or removes one.

:::solution[Solution]
::code{file="exercises/01-javascript/references/solution/{lang}/src/catalog.js" lines="1-7"}

With spread alone, all copies share the same array `parts`. `structuredClone` copies the thing with every array inside, and spread then sets the new id. The `id` has to come after the copied thing, or an id of the template would overwrite the new one. If a thing has only its one array of parts, `{ ...thing, parts: [...thing.parts], id: items.length + 1 }` works too, as in the exercise "Going further". `structuredClone`, however, copies every level, including one that gets added later.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `const copy = original` is meant to make a copy. | Copy with `{ ...original }` or `[...original]`. |
| After a copy with spread, an array or object inside changes in the original as well. | Spread copies shallowly. Use `structuredClone` for nested data. |
| `sort`, `push`, `splice` or `reverse` change an array that other code uses too. | Work on a copy, or use methods such as `toSorted` and `toReversed`, which return a new array. |
| Two things are compared with `===` and are never equal. | Compare the ids, `a.id === b.id`. |
| `structuredClone` reports `DataCloneError`. | The object holds a function or another value that can't be copied. Copy only the data. |
| An AI assistant copies deeply with `JSON.parse(JSON.stringify(...))`. | Use `structuredClone`, which also copies dates, `Map` and `Set` correctly. |

## Self-check

::::selfcheck
1. What does `const a = { n: 1 }; const b = a; b.n = 2; console.log(a.n)` print, and why?
2. When is a copy with spread enough, and when do you need `structuredClone`?
3. A function receives an array and calls `sort()` on it. What does the code that called it notice?
4. Why can `===` tell quickly whether a thing has changed when functions never change existing objects?

:::solution[Answers]
1. `2`. `b` points to the same object as `a`, because the assignment copied only the reference.
2. Spread is enough when the object holds only primitive values or when the objects inside never change. Once arrays or objects inside are changed, you need `structuredClone`.
3. Its array is sorted afterwards. `sort` changes the array itself, so the function has a side effect.
4. Every change creates a new object. If a thing is still the same object as before, it hasn't changed, and nobody has to compare its fields one by one.
:::
::::

:::assignment
The tents are fixed. For the next board meeting, Martina Hostettler would like a few reports on the whole catalog.
:::
