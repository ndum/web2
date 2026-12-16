---
title: Control flow
description: The counter helper decides whether the drill is in and whether the counter is open, and goes through the days of a week. if and else, the conditional operator, switch, loops with for...of, for and while, break and continue.
sidebar:
  order: 2
---

::::step{n="2"}
It knows the drill with its name, deposit and `availableFrom` and turns the text of a form field into a number. In this step it decides whether the drill is in and whether the counter is open, and it goes through the days of a week.

:::details[Code up to step 1]
::code{file="examples/js/variables/{lang}/desk.mjs"}
:::
::::

Control flow decides which code runs and how often. Vue templates later express it with `v-if` and `v-for`, while scripts keep using the statements of this step.

:::goals
After this step you can

- tell cases apart with `if`, `else if` and `else` and combine conditions with `&&`, `||` and `!`,
- use the conditional operator `? :` for short decisions,
- check a value against several fixed cases with `switch`,
- repeat code with `for...of`, `for` and `while` and steer loops with `break` and `continue`.
:::

## Decisions with if and else

`if` runs a block when a condition is true. `else if` checks further cases one after the other, and `else` catches whatever is left. A condition doesn't have to be a boolean, because JavaScript converts any value, as [Variables, types and operators](../variables/) describes.

::code{file="examples/js/control-flow/{lang}/pickup.mjs"}

The beer bench set is on loan, so `availableFrom` isn't `null` and the first case doesn't apply. The second case compares two dates. Strings in the format YYYY-MM-DD can be compared with `<` and `<=`, because the year comes first, then the month and finally the day, and JavaScript compares strings character by character. November 3 comes before November 7, so the beer bench set is back in time for the pickup. Once a case applies, JavaScript skips all the others, the `else` block included.

Conditions combine with `&&` for "and", `||` for "or" and `!` for "not". `availableFrom !== null && availableFrom > pickup` is true when a thing is on loan and comes back only after the pickup. `!` flips a boolean, so `!(availableFrom === null)` means the same as `availableFrom !== null`.

## Cases with switch

To check one value against several fixed cases, `switch` reads more easily than a long chain of `else if`. The counter helper uses it to name the opening hours of a day.

::code{file="examples/js/control-flow/{lang}/hours.mjs"}

`switch` compares `day` with each `case` in turn, using `===`. Once a case matches, the code runs from there until it reaches a `break`. If the `break` is missing, the code runs on into the next case, which is called fall-through and is a common source of bugs. `default` applies when no case matches. Click "Edit", put in another day such as `'Thursday'` and run the program again. `hours` is declared with `let`, because the variable gets its value only in the matching case.

## Loops

A loop repeats code. For a list of values, `for...of` is the simplest one, since it hands you the values in order and spares you the positions. The counter helper uses it to go through the days of the week, after saying whether the counter is open today and whether the drill is in.

::code{file="examples/js/control-flow/{lang}/desk.mjs"}

`today` is the Saturday on which the counter helper works, October 31, 2026. The first condition joins two comparisons with `||` and is true as soon as one of them holds. For the drill, the conditional operator `condition ? ifTrue : ifFalse` does the job. It is an expression and produces a value, so it fits right into `console.log`. Vue templates use it a lot, for example as `{{ available ? 'in' : 'on loan' }}`.

`week` holds the seven days in an array, a list of values in square brackets that [step 4](../objects-and-arrays/) covers in detail. `for (const day of week)` creates the constant `day` with the next day in every pass. The figure shows the seven passes.

![The loop over the week. On the left are the seven days of the week from Monday to Sunday, numbered 1 to 7 in the order in which the loop goes through them. On the right is what the counter helper prints. An arrow leads from Wednesday to "Open on Wednesday" and one from Saturday to "Open on Saturday". For the other five days a dashed frame says "no output".](../../../../assets/figures/en/j2-loop-over-week.svg)

The condition `day === 'Wednesday' || day === 'Saturday'` now appears twice in the counter helper, and [step 3](../functions/) moves it into a function. `for...in` looks like `for...of`, but it loops over the keys of an object and isn't meant for arrays.

## for and while

Two more loops complement `for...of`. The classic counting loop `for` counts a counter up and suits cases where you need the position of a value. A `while` loop runs as long as its condition holds and suits cases where you can't tell beforehand how many passes it will take. The example shows both with the deposits of four things a member wants to pick up on Saturday, the drill, the raclette oven, the projector and the ladder.

::code{file="examples/js/control-flow/{lang}/loops.mjs"}

The parentheses of `for` hold three parts. `let index = 0` creates the counter, `index < deposits.length` is the condition checked before each pass, and `index++` adds one after each pass, just like `index += 1`. The counting loop adds up the deposits of all four things this way, 150 francs. The counter starts at 0 because an array starts at position 0, and it stops before `deposits.length` because the last position is one less than the length.

`while` checks its condition before each pass. The member brought 100 francs and takes the things in order as long as the money covers the next deposit. After the drill and the raclette oven, 50 francs are left, too little for the projector's 80 francs, and the loop ends. The first part of the condition, `taken < deposits.length`, keeps the loop from reading past the end of the array. The block changes `cash` and `taken`, the very values the condition looks at. Without such a change the condition would stay true forever, and the loop would never end.

| Loop | Repeats | Suits cases where |
|---|---|---|
| `for...of` | once for every value of a list | you need every value but not its position |
| `for` | as long as the counter meets the condition | you need the position or know the number of passes |
| `while` | as long as a condition holds | you don't know beforehand how many passes it takes |

## break and continue

Sometimes a loop should stop early or skip a value. The counter helper relies on both to find the next day the counter is open.

::code{file="examples/js/control-flow/{lang}/next-open.mjs"}

`days` holds the eight days from today to the next Saturday. The search has to know how many days away the open day is, so it uses the counting loop from the previous section. Its counter `ahead` starts at 1 rather than 0, because today doesn't count.

The condition before `continue` is the opposite of the condition in the counter helper. When a day is neither Wednesday nor Saturday, `continue` skips the rest of the pass, and the loop moves on to the next day. On Wednesday it prints the day, and `break` ends the whole loop. Without `break` it would keep going and print the Saturday 7 days away as well.

The same search can be written with `while`, which you practice in the exercise "Going further". Part 1 introduces the methods `map`, `filter` and `find`, which shorten many loops over arrays. The loops of this step remain useful, for example when you want to stop early.

## Exercises

::::exercise[Getting started]
Print the opening hours for every day of the week. Take the loop from the counter helper and put the `switch` with the opening hours inside it.

:::solution[Solution]
::code{file="examples/js/control-flow/{lang}/solution-1.mjs"}

The `switch` sits inside the loop, so it runs once for every day. Here `break` ends only the `switch`, not the loop. `default` covers the five days that have no case of their own.
:::
::::

::::exercise[Going further]
Someone who picks a thing up on a Wednesday wants to know when the counter is open next. Rewrite the search from the section "break and continue" with `while` instead of `for`, for the days from one Wednesday to the next. Print the day and the number of days until then.

:::solution[Solution]
::code{file="examples/js/control-flow/{lang}/solution-2.mjs"}

The loop runs as long as the day is neither Wednesday nor Saturday. On Saturday the condition is false, the loop ends, and `ahead` is 3. Since `days` ends with the next Wednesday, the loop always finds an open day and never reads past the end of the array.
:::
::::

::::exercise[Challenge]
The counter helper checks the number of days from the form. For the entries `'4'`, `'11'` and `'four'`, print whether the loan is allowed, too long or not a number at all. A loan lasts seven days at most. Watch what a comparison with `NaN` gives.

:::solution[Solution]
::code{file="examples/js/control-flow/{lang}/solution-3.mjs"}

The check for `NaN` comes first. Every comparison with `NaN` gives `false`, `NaN > 7` included. If the check for more than seven days came first, `'four'` would end up in the `else` and pass as allowed.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `if (today = 'Saturday')` assigns instead of comparing and is always true. | Compare with `===`. |
| `if (day === 'Wednesday' \|\| 'Saturday')` always counts as true. | Write out both comparisons, `day === 'Wednesday' \|\| day === 'Saturday'`. |
| A `case` without `break` runs on into the next case. | End every case with `break`. |
| `for (const day in week)` yields the positions as strings, not the days. | Use `for...of` for arrays. |
| A `while` loop never changes its condition and runs forever. | Make sure each pass brings the loop closer to its end. The "Stop" button stops such a program. |
| `for (let i = 0; i <= week.length; i++)` reads one element too many. | Compare with `<`, since the last position is `length - 1`. |

## Self-check

::::selfcheck
1. When do you use `switch` instead of a chain of `else if`?
2. What is the difference between `break` and `continue`?
3. Why does the conditional operator fit right into a `console.log` while an `if` doesn't?

:::solution[Answers]
1. When you check one value against several fixed cases, such as a weekday. `switch` compares with `===`, so ranges like "more than seven days" stay with `if`.
2. `break` ends the whole loop. `continue` ends only the current pass, and the loop goes on with the next value.
3. The conditional operator is an expression and produces a value. `if` is a statement that only decides which block runs.
:::
::::

:::next
The condition for the opening days now appears twice in the counter helper. In step 3 it moves into a function. Continue with [J3 Functions and scope](../functions/).
:::
