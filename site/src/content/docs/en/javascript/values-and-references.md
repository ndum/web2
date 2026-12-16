---
title: Values and references
description: How primitive values and objects differ when you assign them, copies with spread and structuredClone, comparisons and changes that leave the original as it was.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler reports a bug. The association bought two more tents for four people, and a volunteer added them to the catalog with a small function.

> Since the new tents are in the catalog, something strange happens. When someone borrows one of them, the other one shows up as on loan too. And we have two of them.

The acceptance criteria are:

1. Every tent is an entry of its own in the catalog, with an id of its own.
2. Borrowing a tent changes only that one tent.
3. The parts of a tent, such as the pegs, belong to that tent only.
:::

:::goals
After this chapter you can

- explain how primitive values and objects differ when you assign them,
- find bugs in which two variables point to the same object,
- copy objects and arrays shallowly with spread and deeply with `structuredClone`,
- compare objects and change data without changing the original.
:::

## Values and references

When you assign a number to a second variable, that variable gets a copy of the value. With an object, JavaScript only copies the reference to it, as the unit [J4 Objects and arrays](../../js/objects-and-arrays/#references-and-copies) shows with the drill. The example puts both cases side by side.

::code{file="examples/01-javascript/values-and-references/{lang}/references.mjs"}

`copy += 1` changes only `copy`, and `count` stays 3. `sameTent`, however, points to the same tent as `tent`, so the date shows up through both names, and `===` reports `true`. All objects behave this way, including arrays, dates and functions. Only primitive values such as strings, numbers, booleans, `null` and `undefined` are copied when you assign them.

## Objects in functions

When you call a function, it gets the same references as the variables you pass in. So it can change an object passed to it.

::code{file="examples/01-javascript/values-and-references/{lang}/params.mjs"}

`markAsLent` changes the object that `drill` points to as well. `shout`, on the other hand, assigns a new value to its parameter `name`. That changes only the variable inside the function, and the variable `name` outside stays as it was. A function that changes objects passed to it has a side effect that nobody sees at the call. Such functions easily lead to bugs like the one with the tents.

## The bug with the tents

The volunteer's function looks harmless. Read it and predict what the two lines at the end print.

::code{file="examples/01-javascript/values-and-references/{lang}/bug.mjs"}

The loop pushes the same object into the array twice. `items[0]` and `items[1]` are one single tent with two places in the list. That's why `items[1]` is on loan as well after `items[0]` was lent. The ids give the bug away too. The second pass overwrote the id of the one object, and both places show 2. Every tent needs an object of its own.

## Copies

You create a new object with the same fields with the spread operator `...`, which you know from [J4](../../js/objects-and-arrays/#references-and-copies). The figure shows the tent from the first example with a copy that `const tentCopy = { ...tent }` made before the tent was lent. `sameTent` points to the same object as `tent`, while `tentCopy` points to an object of its own, in which `availableFrom` is still `null`.

![Two variables, one object. On the left are the variables tent, sameTent and tentCopy, on the right two objects in memory. An arrow leads from tent and one from sameTent to the same object, in which availableFrom equals 2026-11-14. An arrow leads from tentCopy to a second object, which was made with the spread operator and in which availableFrom is still null.](../../../../assets/figures/en/p1c2-references.svg)

The next example copies a tent that has an array with its parts.

::code{file="examples/01-javascript/values-and-references/{lang}/copies.mjs"}

After `{ ...tent }`, the copy has its own field `availableFrom`, and lending the copy leaves the original unchanged. But spread didn't copy the array `parts`, only the reference to it. Original and copy share the parts, which is why the original has three afterwards. So spread copies shallowly, only the top level.

`structuredClone` from the unit [J9 JSON and data formats](../../js/json/#copies), on the other hand, copies deeply, with all objects and arrays inside. The copy `deepCopy` therefore has parts of its own, and `pop` takes none away from the original. `structuredClone` can't copy functions and reports an error instead, and objects of a class lose their class. For data like the catalog, which comes from the server as JSON, it fits.

## Comparing

When you compare objects, the references count too, as in [J4](../../js/objects-and-arrays/#references-and-copies). The example compares two tents with the same content.

::code{file="examples/01-javascript/values-and-references/{lang}/compare.mjs"}

For `===`, two objects with the same content are not equal, but two equal strings are. That's why you compare things in the catalog through a field that makes every thing unique, the `id`. Comparing through `JSON.stringify` works here, but it's unreliable, because it depends on the order of the fields and turns dates into text.

## Changing without side effects

Instead of changing a thing in the catalog, a function can return a new list in which only the changed thing is a new object. This takes the method `map`, which the next chapter covers in more detail. `map` calls a function for every element of an array and builds a new array from the return values, as long as the old one. The old array stays as it was.

::code{file="examples/01-javascript/values-and-references/{lang}/update.mjs"}

The arrow function in `map` returns a new object with the date for the thing with the matching `id`, and the old object for every other thing. The new list thus keeps every thing that didn't change as a reference, and only the lent tent is new. That costs little memory, and a single comparison with `===` shows whether a thing has changed. React, for example, detects changes to state this way. Vue does notice changes to existing objects too, as part 5 shows. A function without side effects is still easier to understand and to test, because it acts only through its return value.

## In code

Here you examine the two functions from `params.mjs`. Before each change, write down what you expect, then check it with "Edit" and "Run".

::code{file="examples/01-javascript/values-and-references/{lang}/params.mjs"}

1. In `markAsLent`, replace the line with `item = { ...item, availableFrom: '2026-11-14' }`. What does the program print now?
2. Restore the line. Let `shout` return the name with `return name.toUpperCase()` and add `console.log(shout(name), name)` at the end. What does the new line show?
3. Instead, add `console.log(drill === { ...drill }, drill.name === name)`. What appears, and why?
4. Why can `markAsLent` change the object even though `drill` was declared with `const`?

:::solution[Answers]
1. `null Drill`. The assignment gives only the parameter `item` a new object. `drill` still points to the old one, and nobody changed that.
2. `DRILL Drill`. `toUpperCase` returns a new string, which `shout` now returns. `name` keeps its value, because a string can't be changed.
3. `false true`. Spread creates a new object, and for objects `===` compares the references. Two strings, however, `===` compares by their content.
4. `const` only prevents `drill` from getting another value. The fields of the object the variable points to can still be changed, also through the parameter of a function.
:::

## Exercises

In the exercises you fix the volunteer's functions until the things in the catalog no longer share anything. They are in the course repo in the folder `exercises/01-javascript/references/en`. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Fix `addCopies` in `src/catalog.js`. Every copy should be an object of its own with the next free id, and the thing passed in should stay unchanged. The tests in `level-1.test.js` check this.

:::solution[Solution]
One line is enough, `items.push({ ...thing, id: items.length + 1 })`. Spread creates a new object in every pass and carries all fields over, and the `id` after it overwrites the id. Since the function no longer sets `thing.id`, the thing passed in stays unchanged.
:::
::::

::::exercise[Going further]
A volunteer adds a part to a thing, such as a tarp to a tent. `addPart` in `src/catalog.js` does this by changing the thing in the array passed in. Rewrite the function so that it returns a new list in which the thing has a new array `parts` with the additional part. The old list, its things and their parts stay unchanged, and all other things remain the same objects.

:::solution[Solution]
::code{file="exercises/01-javascript/references/solution/{lang}/src/catalog.js" lines="9-13"}

`map` builds the new list. For the thing it looks for, `{ ...item }` creates a new object, but spread copies only the top level, so the array `parts` would still be the one of the old thing. That's why the new object gets an array of its own with the additional part through `[...item.parts, part]`. `map` takes all other things over unchanged, and the third test checks that with `toBe`, that is with `===`. A `for...of` loop that fills a new list passes the tests as well.
:::
::::

::::exercise[Challenge]
Tents have parts, such as `parts: ['Pegs', 'Poles']`. Change `addCopies` so that every copy has parts of its own and the parts of the template stay unchanged when someone adds or removes a part of a copy.

:::solution[Solution]
::code{file="exercises/01-javascript/references/solution/{lang}/src/catalog.js" lines="1-7"}

With spread alone, all copies share the same array `parts`. `structuredClone` copies the thing with all arrays inside, and then spread sets the new id. The `id` has to come after the copied thing, otherwise an id of the template would overwrite the new one. If a thing has only its one array of parts, `{ ...thing, parts: [...thing.parts], id: items.length + 1 }` works too, as in the exercise "Going further". `structuredClone`, however, copies every level, including one that is added later.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `const copy = original` is meant as a copy. | Copy with `{ ...original }` or `[...original]`. |
| After a copy with spread, an array or object inside also changes in the original. | Spread copies shallowly. Use `structuredClone` for nested data. |
| `sort`, `push`, `splice` or `reverse` change an array that others use too. | Work on a copy or use methods such as `toSorted` and `toReversed`, which return a new array. |
| Two things are compared with `===` and are never equal. | Compare the ids, `a.id === b.id`. |
| `structuredClone` reports `DataCloneError`. | The object contains a function or another value it can't copy. Copy only the data. |
| An AI assistant copies deeply with `JSON.parse(JSON.stringify(...))`. | Use `structuredClone`, which also copies dates, `Map` and `Set` correctly. |

## Self-check

::::selfcheck
1. What does `const a = { n: 1 }; const b = a; b.n = 2; console.log(a.n)` print, and why?
2. When is a copy with spread enough, and when do you need `structuredClone`?
3. A function receives an array and calls `sort()` on it. What does the code that called it notice?
4. Why can `===` quickly tell whether a thing has changed when functions never change existing objects?

:::solution[Answers]
1. `2`. `b` points to the same object as `a`, the assignment only copied the reference.
2. Spread is enough when the object contains only primitive values or when the objects inside don't change. As soon as arrays or objects inside are changed, you need `structuredClone`.
3. Its array is sorted afterwards. `sort` changes the array itself, so the function has a side effect.
4. Every change creates a new object. If a thing is still the same object as before, it hasn't changed, and nobody has to compare its fields one by one.
:::
::::

:::assignment
The tents are fixed. For the next board meeting, Martina Hostettler would like a few reports on the whole catalog.
:::
