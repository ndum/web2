---
title: Functions and scope
description: The counter helper checks with isIn whether a thing is in, counts the days of a loan with loanDays and hands out numbers for reservations. Functions and arrow functions, default values for parameters, where a variable is valid and how closures remember values.
sidebar:
  order: 3
---

::::step{n="3"}
It knows whether the drill is in and on which days the counter is open. In this step it puts its questions into functions, counts the days of a loan and hands out numbers for reservations.

:::details[Code up to step 2]
::code{file="examples/js/control-flow/{lang}/desk.mjs"}
:::
::::

Functions are values in JavaScript. You can store one in a variable, pass it to another function and return it from a function. Vue makes use of this everywhere. You hand over the function that should run on a click as a value, and a composable from part 5 is a function that remembers values.

:::goals
After this step you can

- write functions as declarations and as arrow functions and call them,
- give parameters default values,
- explain where a variable is valid,
- recognize a closure and use it to remember values between calls.
:::

## Writing functions

A function bundles code under a name, and you can call it as often as you like. The course uses two ways of writing one all the time. A function declaration starts with `function` and a name. An arrow function is an expression, usually assigned to a constant.

::code{file="examples/js/functions/{lang}/open.mjs"}

`isOpen` is a declaration with the parameter `day` and a block in curly braces. In the call `isOpen('Saturday')`, `day` receives the argument `'Saturday'`. `return` hands back the result of the comparison and ends the function. The condition that the counter helper used to repeat now lives in this one place.

`isClosed` is an arrow function whose body is a single expression. Then you need neither curly braces nor `return`, because the value of the expression is the result. It calls `isOpen` and flips the answer with `!`. An arrow function with exactly one parameter may leave out the parentheses around it, but the course writes them anyway so that all arrow functions look alike.

Arrow functions are short and suit small jobs, for example as an argument to another function that calls them later. A function passed on like this is called a callback. Arrow functions also have no `this` of their own, which [Classes and this](../classes/) explains.

## Default values for parameters

If a function is called with fewer arguments than it has parameters, the missing ones are `undefined`. A default value steps in for that case.

::code{file="examples/js/functions/{lang}/defaults.mjs"}

When the member number is missing, `member = 'M-117'` fills in the number of the test member. The default applies as well when someone passes `undefined` explicitly, as for the projector. It doesn't apply for `null`, because `null` is a value someone passes on purpose, and so the last line shows `null`. If `null` should get the number of the test member too, write `member ?? 'M-117'` in the body of the function.

A default value may refer to parameters that come before it. `function loanDays(from, to = from)` sets the end to the start when the end is missing.

## Scope

A variable declared with `const` or `let` is valid in the block it stands in, between the nearest curly braces, and doesn't exist outside of it. This area is called the scope of the variable.

::code{file="examples/js/functions/{lang}/scope.mjs"}

`maxDays` stands outside every function and block, so it is valid in the whole file, though not in other files. The function `allowed` can read it, because code sees from the inside out. `tooLong`, in contrast, exists only in the body of `allowed`, and nothing outside can see in. Click "Edit" and remove the two slashes in front of the last line, and the program stops with a `ReferenceError`.

The loop creates its own `days` in every pass, while the parameter `days` of `allowed` is a second variable with the same name. Each is valid only in its own block, so the two never clash.

## isIn and loanDays

After this step the counter helper has three functions. The first two answer one question about a thing and one about a loan.

::code{file="examples/js/functions/{lang}/desk.mjs" lines="2-3"}

`isIn` receives a thing and checks whether its `availableFrom` is `null`. The drill therefore sits in an object that bundles `name` and `availableFrom`, and [step 4](../objects-and-arrays/) covers objects in detail. This way `isIn` needs a single parameter, however many details a thing has.

`loanDays` counts the days between pickup and return. Strings such as `'2026-11-11'` can't be subtracted from one another, so `Date.parse` turns each date into the milliseconds since January 1, 1970. Divided by the 86,400,000 milliseconds of a day, the difference gives the days, 4 from Saturday, November 7, to Wednesday, November 11. The underscores in `86_400_000` only make the number easier to read, and JavaScript ignores them.

## Closures

A function remembers the variables that existed where it was created, even long after the outer function has finished. This is called a closure. The counter helper uses one in its third function to hand out the numbers for reservations.

::code{file="examples/js/functions/{lang}/desk.mjs"}

The first two lines of the output come from `isIn` and `loanDays`, the third from `nextNumber`. `makeNumbering('R')` creates the variable `count` and returns an arrow function that counts it up. That function ends up in `nextNumber`, and it joins the prefix, a hyphen and the value of `count` with `+`. `makeNumbering` is done after the call, but `nextNumber` keeps `count` alive. Each call of `nextNumber` increases the same `count` and returns the next number, first R-1 and then R-2. The figure shows what the closure remembers after each call.

![The closure of nextNumber. On the left are three calls in order. The first, makeNumbering('R'), creates prefix and count and returns the function nextNumber. The second and the third call nextNumber and return 'R-1' and 'R-2'. On the right is what the closure remembers, prefix equal to 'R' and count equal to 0 after the first call, count equal to 1 after the second and count equal to 2 after the third. An arrow leads from each call to the matching line.](../../../../assets/figures/en/j3-closure.svg)

No code outside can reach `count`, and only the returned function can change it. A second call such as `makeNumbering('L')` creates a `count` of its own, so two number series count independently. Composables in part 5 rest on the same principle, a function that creates state and returns functions working with it.

## Exercises

::::exercise[Getting started]
Write an arrow function `tooLong(from, to)` that uses `loanDays` from the counter helper to check whether a loan lasts longer than seven days. Try Saturday, November 7, to Saturday, November 14, and Saturday, November 7, to Wednesday, November 18.

:::solution[Solution]
::code{file="examples/js/functions/{lang}/solution-1.mjs"}

The output is `7 false` followed by `11 true`. Saturday to Saturday makes exactly seven days, the longest loan allowed, while November 7 to November 18 makes 11 days, which is too long. `tooLong` calls `loanDays` and compares the result, because a function may build on other functions.
:::
::::

::::exercise[Going further]
Give the parameter `prefix` of `makeNumbering` the default value `'R'`, so that `makeNumbering()` hands out numbers for reservations. Next to it, create a second counter for loans with `'L'` and show that the two count independently.

:::solution[Solution]
::code{file="examples/js/functions/{lang}/solution-2.mjs"}

The output is `R-1 R-2` followed by `L-1 R-3`. Each call of `makeNumbering` creates its own `count`, so `nextLoan` starts at 1 while `nextNumber` carries on at 3.
:::
::::

::::exercise[Challenge]
The volunteers want to know how many numbers the counter helper has handed out so far. Rewrite `makeNumbering` so that it returns an object with two functions. `next` returns the next number, and `issued` returns how many numbers have gone out. `count` itself must stay out of reach from outside.

:::solution[Solution]
::code{file="examples/js/functions/{lang}/solution-3.mjs"}

`{ next: ..., issued: ... }` creates an object with two keys, and [step 4](../objects-and-arrays/) covers objects in detail. Both functions come from the same call of `makeNumbering`, so they share the same `count`. The object has only the keys `next` and `issued`, and `numbers.count` is `undefined`, so the count can change only through `next`. A composable in part 5 returns an object with values and functions in the same way.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| An arrow function with curly braces returns `undefined`, for example `(day) => { isOpen(day) }`. | Write `return` in the block or drop the braces, `(day) => isOpen(day)`. |
| An arrow function should return an object, and `() => { count: 1 }` returns `undefined`. | Wrap the object in parentheses, `() => ({ count: 1 })`. |
| A function gets called by mistake while being passed on, as in `addEventListener('click', reserve())`. | Pass the function itself, `addEventListener('click', reserve)`. |
| A default value is supposed to apply for `null` too. | Use `??` in the function body, because defaults apply only for `undefined`. |
| `makeNumbering('R')` runs before every reservation, and each one gets the number R-1. | Call `makeNumbering` once and keep the function it returns. |

## Self-check

::::selfcheck
1. What does an arrow function without curly braces return, and what does one with braces but without `return` return?
2. Why does `requestLabel('Jigsaw', null)` give the text "Jigsaw for null" and not "Jigsaw for M-117"?
3. Why does `nextNumber` keep counting even though `makeNumbering` finished long ago?

:::solution[Answers]
1. Without braces, the value of the expression is the result. With braces, the body is a block, and without `return` the function returns `undefined`.
2. A default value applies only when the argument is missing or `undefined`, and `null` is a value someone passes on purpose.
3. `nextNumber` is a closure. It remembers the `count` from the call of `makeNumbering` that created it, and every call changes that `count`.
:::
::::

:::next
So far the counter helper only knows the drill. In step 4 all the things on the shelf join it. Continue with [J4 Objects and arrays](../objects-and-arrays/).
:::
