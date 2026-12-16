---
title: JS workshop
description: The JavaScript basics the course takes for granted, in ten steps with the counter helper, with runnable examples and solutions.
sidebar:
  label: Overview
  order: 0
---

The JS workshop refreshes the JavaScript the course takes for granted. Over ten steps you build a small program for the counter of Lorraine Commons, the counter helper. It starts out with a single thing in a few variables, and by [step 8](dom-and-events/) it shows the nine things from the counter on a page where a click reserves one. In the last step it writes deposits in francs and return dates the way people read them.

You can work through the steps in order or pick only the ones the [entry test](../start/entry-test/) recommends. The top of every step shows what the counter helper can already do, along with its code so far, so you can also start in the middle. Whenever a chapter takes a topic for granted, it points you to the matching step.

## Running the examples

Each example has a "Run" button below it. The program then runs right in the browser, and its output appears under the code. "Edit" lets you change the code and run it again, and "Reset" restores the original. Predict what a program prints first, and only then check.

The examples of the step "The DOM and events" are small HTML pages. They appear in a frame below the code, with the console output underneath.

The course repo also holds every example under `examples/js`, one folder per step. There you run them with Node.js, and `desk.mjs` holds the counter helper of a step.

```bash
cd examples/js/objects-and-arrays/en
node desk.mjs
```

## The ten steps

Each step teaches the counter helper something new and practices one topic of JavaScript along the way. The examples use things 1 to 9 of the catalog with the fields the course needs from part 1 on, such as `deposit` and `availableFrom`.

| Step | The counter helper learns | Content | Needed in the course |
|---|---|---|---|
| [J1 Variables, types and operators](variables/) | one thing in variables, form text as a number | `let` and `const`, primitive types, comparisons, what counts as true and false, `??` | everywhere |
| [J2 Control flow](control-flow/) | in or on loan, open on Wednesday and Saturday | `if` and `else`, the conditional operator, `switch`, loops, `break` and `continue` | everywhere |
| [J3 Functions and scope](functions/) | `isIn` and `loanDays`, numbers for reservations | functions and arrow functions, default values, scope, closures | from part 1, composables in part 5 |
| [J4 Objects and arrays](objects-and-arrays/) | the nine things as objects in an array | objects, arrays, references, spread, destructuring, optional chaining | from part 1 |
| [J5 Strings and template literals](strings/) | one line per thing, a search by name | template literals, string methods, case-insensitive search, sorting | search and filters from part 3 |
| [J6 Classes and this](classes/) | a reservation with member number and days | classes, private fields, getters, static methods, `this` and `bind` | custom error classes, reading code with `this` |
| [J7 Handling errors](errors/) | checking a reservation request and declining it with a reason | `throw`, `try`, `catch` and `finally`, error types, custom error classes | data from the server in part 1 and part 7 |
| [J8 The DOM and events](dom-and-events/) | the things on a page, reserving with a click | finding and creating elements, events, event delegation, forms | the SPA by hand in part 2 |
| [J9 JSON and data formats](json/) | the catalog as an export, saving favorites | `JSON.stringify` and `JSON.parse`, dates, copies with `structuredClone` | data from the server, storage in the browser |
| [J10 Formatting numbers and dates](formatting/) | deposits in francs, return dates in English | amounts in francs, date and time, time zones with `Intl` | wherever the app shows amounts and dates |

Part 1 picks up where these basics end, with modules, values and references in detail, `map`, `filter` and `reduce`, and asynchronous JavaScript with `fetch`.

## The structure of a step

The top of a step shows what the counter helper can already do and what the step adds, with the code up to the step before. The learning goals follow, then the sections with examples and a figure, the exercises at three levels with their solutions, the common mistakes and a self-check with three questions. At the end the step points you to the next one. Unlike the chapters of the parts, a step has no assignment, no section "In code" and no tests.
