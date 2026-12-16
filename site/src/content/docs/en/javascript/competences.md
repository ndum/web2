---
title: Competence grid for part 1
description: What you can do after part 1 and how to check it yourself, plus review exercises and the state of the app after part 1.
sidebar:
  label: Competence grid
  order: 6
---

This grid helps you decide whether you're ready for part 2. Go through the rows and solve each check task without looking anything up. If a task comes easily, you have reached that goal, and if it doesn't, the link in the last column leads you to the place to review.

| I can … | Check task | Look it up |
|---|---|---|
| split code into modules with `export` and `import` | Explain why `node main.mjs` stops before printing anything when an `export` is missing in `catalog.mjs`. | [Modules and packages](../modules/) |
| set up a project with `package.json` and run scripts | Add a script to a project and run it with `npm run`. | [Modules and packages](../modules/#npm-and-packagejson) |
| read version ranges and explain what the lock file is for | Explain the difference between `5.1.2` and `^5.1.2`, and say whether `package-lock.json` belongs in the repo. | [Modules and packages](../modules/#versions-and-the-lock-file) |
| explain why two variables can change the same object | Explain the bug with the tents with the help of the figure with the two variables. | [Values and references](../values-and-references/) |
| copy objects shallowly and deeply | Say when `{ ...item }` is enough and when you need `structuredClone`. | [Values and references](../values-and-references/#copies) |
| change data without changing the original | Write a function that marks a thing as on loan in a new list. | [Values and references](../values-and-references/#changing-without-side-effects) |
| analyze lists with `map`, `filter`, `find` and `some` | List the names of the things that are in and have a deposit higher than CHF 40. | [Functions and arrays](../functions-and-arrays/) |
| count with `reduce` and sort lists without side effects | Count the things on loan per category and sort their names with `localeCompare`. | [Functions and arrays](../functions-and-arrays/#reduce) |
| predict the order of code with promises and timers | Predict the output of the example on the event loop and explain it. | [Asynchronous JavaScript](../async/#the-event-loop) |
| load data with `fetch` and report errors clearly | Explain why `fetch` doesn't reject for status 404, and show how you notice the error anyway. | [Asynchronous JavaScript](../async/#fetch) |
| abort a request after a time limit | Load the catalog from the server with a time limit of one second, while `?delay=3000` makes the server answer only after three seconds. | [Asynchronous JavaScript](../async/#aborting-requests) |
| explain how a proxy notices changes (deep dive) | Explain what `track` and `trigger` do in the small reactive system. | [Proxies and getters](../proxies/) |

Part 2 builds mostly on modules, arrays and `fetch`. The last row belongs to the deep dive and is optional.

## Review exercises

These exercises take you through part 1 once more. Solve them without an editor and without looking anything up before you open the solution.

::::exercise[Predict]
Three modules share the numbers of the reservations. What does `node numbers-main.mjs` print?

::code{file="examples/01-javascript/review/{lang}/numbers.mjs" run="false"}

::code{file="examples/01-javascript/review/{lang}/numbers-desk.mjs" run="false"}

::code{file="examples/01-javascript/review/{lang}/numbers-main.mjs" run="false"}

:::solution[Solution]
The output is `Counter R-1`, followed by `Overview R-2`. Before JavaScript runs the code of `numbers-main.mjs`, it runs the modules it imports. `numbers-desk.mjs` goes first and prints its line with R-1. `numbers.mjs` runs only once along the way, so both imports share the same variable `count`, and the overview gets R-2 afterwards.
:::
::::

::::exercise[Predict]
`package.json` lists three ranges, `"a": "~1.4.2"`, `"b": "^1.4.2"` and `"c": "^0.4.2"`. Versions 1.4.2, 1.4.9, 1.5.0, 1.9.3 and 2.0.0 exist for `a` and `b`, and versions 0.4.2, 0.4.7, 0.5.0 and 1.0.0 for `c`. Which version does `npm install` install for each, as long as there is no lock file yet?

:::solution[Solution]
Here npm installs the highest version each range allows. For `a` with `~1.4.2` only bug fixes are allowed, that is `1.4.x` from `1.4.2`, so npm installs 1.4.9. For `b` with `^1.4.2`, new features below `2.0.0` are allowed as well, which gives 1.9.3. For `c` with `^0.4.2`, the same limit as with `~` applies before version 1.0.0, that is versions below `0.5.0`, so npm installs 0.4.7.
:::
::::

::::exercise[Predict]
A tent is copied once with spread and once with `structuredClone`. What does the program print?

::code{file="examples/01-javascript/review/{lang}/copies.mjs" run="false"}

:::solution[Solution]
The output is `2 3 true Tent`. Spread copies shallowly, so `copy` and `tent` share the same array `parts`, and the tarp ends up with the original too. For the same reason `copy.parts === tent.parts` is true. `structuredClone` copies the tent with its parts, two by then, into an array of its own, and the poles are added only there. `copy` overwrote the name with a field of its own, so the original is still called `Tent`.
:::
::::

::::exercise[Find the error]
The program should print the names of all things and the deposits of the things on loan, that is `[ 'Drill', 'Tent' ] 50`. Find the two mistakes and fix them.

::code{file="examples/01-javascript/review/{lang}/names-and-deposits.mjs" run="false"}

:::solution[Solution]
The program prints `[ undefined, undefined ]` and the whole object of the tent. The arrow function in `map` has curly braces but no `return`, so it returns `undefined`. The correct form is `items.map((item) => item.name)`. `reduce` lacks a starting value. For a list with a single element it returns that element without calling the callback, and for an empty list it throws a `TypeError`. With the starting value, `reduce((sum, item) => sum + item.deposit, 0)`, the result is 50.
:::
::::

::::exercise[Complete]
The chain should return the names of the tools that are in, sorted alphabetically by the rules of the language. Fill in the two gaps.

```js
const toolsIn = items
  .filter((item) => ___)
  .map((item) => item.name)
  .toSorted((a, b) => ___)
```

:::solution[Solution]
The first gap takes `item.category === 'Tools' && item.availableFrom === null`, because a thing is in as long as `availableFrom` is `null`. The second takes `a.localeCompare(b, 'en-US')`. `localeCompare` compares by the rules of the language, so a name in lowercase lands in its alphabetical place. Without a compare function, `toSorted` compares the character codes, and every lowercase letter comes after every capital letter.
:::
::::

::::exercise[Predict]
In which order do the six numbers appear?

::code{file="examples/01-javascript/review/{lang}/order.mjs" run="false"}

:::solution[Solution]
The order is 1, 4, 6, 3, 5, 2. The ordinary code runs first. It prints 1 and calls `load`, which runs up to the `await` and prints 4, and then 6 follows. Next, the event loop takes the microtasks in the order they were created, first the callback of `then` with 3, then the continuation after the `await` with 5. The timer is a task and only gets its turn after that, even with 0 milliseconds.
:::
::::

::::exercise[Find the error]
`countItems` should return the number of things in the catalog, 2 here, but the program prints `undefined`. Find the mistake that causes this output, and a second one that only shows when the server reports an error.

::code{file="examples/01-javascript/review/{lang}/count-items.mjs" run="false"}

:::solution[Solution]
`response.json()` returns a promise, and without `await`, `items` is that promise instead of the array. A promise has no field `length`, so the result is `undefined`. With `const items = await response.json()` the program prints 2. The second mistake is the missing check of `response.ok`. `fetch` fulfills its promise for status 404 or 503 as well, and `response.json()` then fails on an error page. So before reading the content, a check with `if (!response.ok)` belongs there, which throws an error of its own when the server reports one.
:::
::::

::::exercise[Justify]
In the overview, `loadItems` catches the `TypeError` from `fetch` and throws a `LoadError` instead, with the message "The server cannot be reached." and the original error in `cause`. Explain why the function doesn't simply pass the `TypeError` on.

:::solution[Solution]
The message of the `TypeError` comes from the runtime, in Node for example `fetch failed`, and means nothing to members. The `LoadError` carries a message that the overview can show as it is. Its class also tells the calling code that loading failed rather than that there is a bug in the program. Thanks to `cause`, the original error isn't lost and stays available for debugging.
:::
::::

## The app after part 1

The course repo holds the result of Martina Hostettler's assignments in this part in the folder `case/01-javascript/en`. There is no interface yet, only the helper functions for the catalog, the overview for the counter and the small server. The tests in the folder `tests` check the wishes of all four chapters.

```bash
npm install
npm test
```

If you didn't get through all of part 1, start part 2 from this state.
