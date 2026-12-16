---
title: Functions and arrays
description: Functions as arguments, the methods map, filter, find, some, every and reduce, sorting with toSorted and localeCompare, and functions that build functions.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler is preparing the next board meeting and has written down two wishes.

> As a board member, I want to know how much deposit money for things on loan sits in the cash box for each category, so that we can discuss the amount of the deposits at the meeting.

> As a volunteer at the counter, I want to see before a pickup whether all things of a reservation are in, so that I can call a member in time if something is missing.

The acceptance criteria are:

1. For every category with things on loan, the overview shows the deposits held in the cash box for them.
2. A function says, for the ids of a reservation, whether all of its things are in, even if an id isn't in the catalog.
3. The catalog itself stays unchanged.
:::

:::goals
After this chapter you can

- pass functions as arguments and read callbacks,
- analyze lists with `map`, `filter`, `find`, `some` and `every`,
- compute sums and counts with `reduce`,
- sort lists with `toSorted` and `localeCompare` without changing the original,
- write functions that build other functions.

You know arrow functions and closures from the unit [J3 Functions and scope](../../js/functions/) of the JS workshop.
:::

## Functions as arguments

A function you hand to another function, so that the other one can call it, is a callback. You know the idea from `addEventListener`. Arrays, too, have methods that call a callback for each element.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/callbacks.mjs"}

`forEachItem` shows what happens inside such a method. The loop lives in the function, and the callback says what to do with each element. `forEach` is the built-in version, and it passes the callback the position of the element along with the element. The methods below all follow this pattern and differ in what they do with the results of the callback.

## map and filter

`map` calls the callback for every element and builds a new list of the same length from the return values. `filter` keeps the elements for which the callback returns `true`.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/map-filter.mjs"}

Neither method changes the old list, both return a new one, and so they can be chained. The last statement first filters the tools that are in and then turns the remaining things into a list of names. `filter` has to come first, because after `map` only names are left and neither the category nor the availability can be checked anymore.

## find, some and every

Four more methods return a single element or a yes or no answer instead of a new list.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/find-some.mjs"}

| Method | Returns | Stops as soon as |
|---|---|---|
| `find` | the first element for which the callback returns `true`, otherwise `undefined` | an element matches |
| `findIndex` | the position of that element, otherwise -1 | an element matches |
| `some` | `true` if at least one element matches | an element matches |
| `every` | `true` if all elements match | an element doesn't match |

The tent with the id 2 sits at position 1, which is what `findIndex` returns. For the id 99, `find` finds no thing and returns `undefined`. The last line reports `true` twice, because the tent has a deposit above 40 francs and no thing has one below 20.

An access such as `items.find((item) => item.id === 99).name` therefore throws a `TypeError`, since `undefined` has no fields. Optional chaining with `?.` from the unit [J4 Objects and arrays](../../js/objects-and-arrays/#destructuring-and-missing-values) guards against this case, and `items.find(...)?.name` returns `undefined` when `find` came back empty.

## reduce

`reduce` boils a list down to a single value. The callback receives the result so far and the next element and returns the new result. The second argument of `reduce` is the starting value.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/reduce.mjs"}

The first sum starts at the starting value 0, and each call of the callback adds one deposit. The second starts with an empty object and counts, for each category, how often it occurs. `counts[item.category] ?? 0` gives 0 as long as a category is still missing. The callback returns `counts` at the end, because its return value becomes the result so far for the next round. Since 2024, JavaScript also has `Object.groupBy` for grouping, which collects the things of each category in a list. For a count, `reduce` is all you need.

## Sorting without side effects

`sort` sorts an array in place, which changes the original. `toSorted` returns a sorted copy instead. A compare function decides the order. It returns a negative number if `a` comes before `b`, a positive one if `b` comes before `a`, and 0 if both are equal.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/sort.mjs"}

`localeCompare` compares text by the rules of a language, so lowercase letters and accented letters land where readers expect them, and the four names here come out in alphabetical order. For numbers a subtraction is enough, and `b.deposit - a.deposit` sorts in descending order. The last line shows that the original kept its order.

## Functions that build functions

A function can return a function that remembers its arguments, which gives you a callback for `filter` made to measure.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/closure.mjs"}

`byCategory('Tools')` returns a new function that only needs a thing and knows the category from its closure. Functions like this make code readable, since `items.filter(isTool)` says what it does. In the challenge you build such a filter from several criteria.

## In code

`reduce` lets a few mistakes slip through without JavaScript complaining right away. Try them on the example and predict the result each time.

::code{file="examples/01-javascript/functions-and-arrays/{lang}/reduce.mjs"}

1. What does the first count print if you leave out the starting value 0? And the second one without `{}`?
2. Add `console.log(items.reduce((max, item) => Math.max(max, item.deposit), 0))`. What appears?
3. What does the second count look like if you write it with a `for...of` loop? Which is easier to read?
4. What does `[].reduce((sum, item) => sum + item.deposit)` print, without a starting value and with an empty list?

:::solution[Answers]
1. The first count prints `[object Object]502020`. Without a starting value, `reduce` starts with the first element, the drill, and an object plus a number turns into text. The second count counts into the drill. The object gets the fields `Camping: 1` and `Tools: 2`, and since the drill itself isn't counted, one tool is missing.
2. `50`. In every round, `Math.max` returns the larger of the two values, the largest deposit so far or the one of the next thing. At the end the deposit of the tent remains.
3. For example `const counts = {}` followed by `for (const item of items) counts[item.category] = (counts[item.category] ?? 0) + 1`. The loop changes a variable outside of it, while `reduce` delivers the result as one expression. Both produce the same object, and many people find the loop easier to read.
4. Nothing, because the program stops with the `TypeError` `Reduce of empty array with no initial value`. Without a starting value and without an element, `reduce` has nothing to start with. Always give the starting value.
:::

## Exercises

In the exercises you write the reports for the board meeting and for the counter. The project is in the course repo in the folder `exercises/01-javascript/arrays/en`, with the whole catalog in `data/items.json`. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

`npm run overview` shows the overview that uses your functions. At first it shows no amounts, and both reservations count as incomplete.

::::exercise[Getting started]
Write the function `allBack(items, ids)` in `src/catalog.js`. It receives the ids of the things of a reservation and returns `true` if all these things are in. An id that isn't in the catalog counts as not in, and the function must not fail on it. For the drill and the raclette oven, `[1, 3]`, it returns `true`, but together with the tent, `[1, 2, 3]`, it returns `false`.

:::solution[Solution]
::code{file="exercises/01-javascript/arrays/solution/{lang}/src/catalog.js" lines="1-5"}

`every` returns `true` if the callback returns `true` for every id, and it stops at the first id for which that isn't the case. For each id, `find` looks for the matching thing. If there is no thing with that id, `find` returns `undefined`, and `?.` then returns `undefined` too instead of throwing a `TypeError`. `undefined === null` is false, so a missing id counts as not in.
:::
::::

::::exercise[Going further]
Write the function `depositByCategory(items)`. It returns an object that adds up, for every category with things on loan, the deposits of those things. For the whole catalog that gives, for example, 50 francs for the tools and 170 francs for the parties, and 520 francs across all categories.

:::solution[Solution]
::code{file="exercises/01-javascript/arrays/solution/{lang}/src/catalog.js" lines="7-15"}

`filter` keeps only the things on loan. `reduce` starts with an empty object and adds the deposit of each thing to its category, like the count per category in the section on `reduce`, only with `item.deposit` instead of 1. A category without anything on loan therefore doesn't show up in the object at all.
:::
::::

::::exercise[Challenge]
Write the function `createFilter(criteria)`. It receives an object with the criteria `category`, `query` and `onlyAvailable`, each of them optional, and returns a function that `filter` can use. The search text should occur in the name regardless of upper and lower case.

:::solution[Solution]
::code{file="exercises/01-javascript/arrays/solution/{lang}/src/catalog.js" lines="17-24"}

The function takes the criteria object apart right in its parameter list, and `= {}` allows a call without any argument. It prepares the search text once rather than for every thing. The returned function checks a criterion only when it is given, so `!category ||` lets every thing through as long as no category is set. You will need a filter like this again in part 3, when the catalog in Vue gets a search field.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `map` with curly braces returns a list full of `undefined`. | Write `return` in the block or leave out the braces. |
| The result of `forEach` is used further and is `undefined`. | `forEach` returns nothing. Use `map` or `filter` for a new list. |
| `find` finds nothing, and accessing `.name` throws a `TypeError`. | Check the result or write `?.name`. |
| `reduce` without a starting value throws a `TypeError` for an empty list. | Always give the starting value. |
| `sort` changes the catalog for everyone who uses it. | Use `toSorted`. |
| `sort()` sorts numbers as text, and 10 comes before 9. | Pass a compare function such as `(a, b) => a - b`. |
| An AI assistant installs a library such as Lodash for `groupBy` or `sortBy`. | `reduce`, `Object.groupBy` and `toSorted` do this without a package. |

## Self-check

::::selfcheck
1. What is the difference between `map` and `forEach`?
2. What does `find` return when no element matches, and what does `filter` return?
3. What is the second argument of `reduce` for?
4. Why does the course use `toSorted` instead of `sort`?

:::solution[Answers]
1. `map` returns a new list with the return values of the callback. `forEach` only calls the callback and returns `undefined`.
2. `find` returns `undefined`, `filter` an empty list.
3. It is the starting value. Without it, `reduce` starts with the first element and throws an error for an empty list.
4. `toSorted` returns a sorted copy and leaves the original alone. `sort` changes the array itself, a side effect that catches other parts of the code by surprise.
:::
::::

:::assignment
The reports convinced the board. Next, the catalog moves to the association's server, and the overview is supposed to fetch it from there.
:::
