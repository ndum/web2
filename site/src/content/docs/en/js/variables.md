---
title: Variables, types and operators
description: The counter helper starts with the drill in a few variables and turns the text of a form field into a number. Variables with let and const, the primitive types, comparing with ===, what counts as true and false, and defaults with ??.
sidebar:
  order: 1
---

::::step{n="1"}
The counter helper is a small program for the volunteers at the counter of Lorraine Commons, and this step gets it started. You store the drill in a few variables and turn the text of a form field into a number.
::::

Programs keep values in variables, and every value has a type. You rely on both throughout the course, since most Vue code is plain JavaScript.

:::goals
After this step you can

- declare variables with `const` and `let` and explain your choice,
- name the primitive types of JavaScript and check them with `typeof`,
- turn the text of a form field into a number and compare values with `===`,
- say which values count as false and set defaults with `??`.
:::

## Variables with const and let

A variable gives a value a name, and modern JavaScript declares it with `const` or `let`. A `const` variable can't be assigned a new value, while a `let` variable can. Reach for `const` wherever possible and for `let` only when the value has to change later, as with a running total.

::code{file="examples/js/variables/{lang}/declare.mjs"}

`maxDays` is a `const`, because a loan never lasts longer than seven days. `depositOut` adds up the deposits of the things on loan. The cash box holds 50, 40 and 60 francs for the tent, the beer bench set and the bike trailer, 150 in all. `depositOut += 40` is shorthand for `depositOut = depositOut + 40`. Click "Edit", delete the two slashes in front of the last line and run the program again. It now stops with a `TypeError`, because `maxDays` can't be reassigned.

`const` protects the variable, not its content. When a constant points to an object, the object's fields can still change, as [Objects and arrays](../objects-and-arrays/) explains.

Old tutorials still use `var`. A `var` is valid in the whole function rather than only in its block, which invites bugs, and the course never uses it.

## Primitive types

JavaScript has seven primitive types, five of which you meet every day.

| Type | Example | Meaning |
|---|---|---|
| `string` | `'Raclette oven'` | text |
| `number` | `30`, `12.5` | number, whole or with decimal places |
| `boolean` | `true`, `false` | truth value |
| `undefined` | `undefined` | no value assigned yet |
| `null` | `null` | deliberately no value |

The other two are `bigint` for very large whole numbers and `symbol` for unique keys, and the course needs neither of them. Everything else is an object, arrays and functions included. `typeof` tells you the type of a value.

::code{file="examples/js/variables/{lang}/types.mjs"}

`typeof` returns the type as a string. `available` is a boolean, since a comparison always produces `true` or `false`. For `null`, `typeof` reports `object`, an old bug in the language that was never fixed so that existing code keeps working. To test for `null`, compare with `value === null`.

Both `undefined` and `null` mean that a value is missing, but for different reasons. `pickup` hasn't been given a value yet, so it is `undefined`. `null`, on the other hand, is set on purpose, and in the catalog `availableFrom: null` means that a thing is in.

## Turning text into a number

The counter helper starts with the drill. Its name, its deposit and the date it is back each go into a variable of their own, together with the number of days someone types into a form field for a loan.

::code{file="examples/js/variables/{lang}/desk.mjs"}

The drill is in, so `availableFrom` is `null` and `availableFrom === null` gives `true`. A form field always delivers text, even when it holds a 4, and JavaScript treats text differently from numbers. `'4' + 1` joins the two into `'41'`. `Number(daysField)` turns the string into the number 4, and `typeof` in the last line confirms that `days` is a number. The figure shows the variables of the counter helper with their values and types.

![Variables with value and type. On the left are the variables name, deposit, availableFrom, daysField and days, on the right their values with the type. name holds the string 'Drill', deposit the number 20 and availableFrom the value null. daysField holds the string '4' from a form field. An arrow with Number(daysField) leads from this string to days, which holds the number 4.](../../../../assets/figures/en/j1-variables-and-types.svg)

`Number` reads numbers with a decimal point, such as `'12.5'`. With a comma, as in `'12,5'`, it returns `NaN`, as it does for any text that isn't a number, and the next section shows how to check for that. How to read the text of a real form in the browser is the subject of [The DOM and events](../dom-and-events/).

## Comparing values

`===` compares value and type. `==` converts the values first when their types differ, with results that surprise almost everyone, so stick to `===` and `!==`.

::code{file="examples/js/variables/{lang}/equality.mjs"}

The first line shows the difference. `daysField === days` is false, because a string and a number have different types, while `daysField == days` converts the string to a number first and comes out true. Convert it yourself with `Number`, and the strict comparison holds as well.

When a string can't be read as a number, `Number` returns `NaN`, short for "Not a Number". `NaN` isn't even equal to itself, so you test for it with `Number.isNaN`.

The third line shows which values count as true or false. A condition converts any value to a boolean, and `Boolean(...)` does the same explicitly. `false`, the number 0, the empty string `''`, `null`, `undefined` and `NaN` count as false and are called falsy. Every other value counts as true, the string `'0'` included.

## Defaults with `??` and `||`

When a value is missing, you often want a default in its place. Two operators provide one, and they differ in which values they treat as missing.

::code{file="examples/js/variables/{lang}/fallback.mjs"}

`a || b` returns `b` as soon as `a` counts as false, which is wrong for a count. Of the nine things from the counter, only the bike trailer is for kids, and it is on loan. `kidsIn` is therefore 0, and `kidsIn || 'unknown'` turns that valid 0 into "unknown". `a ?? b` returns `b` only if `a` is `null` or `undefined`. The note shows the difference from the other side, since `||` treats the empty string as missing and `??` treats it as a value, which is why the last line prints an empty line.

Use `??` when 0 or an empty string are valid values, and `||` only when every falsy value should be replaced.

## Exercises

::::exercise[Getting started]
Store the tent for four in three variables, the way the counter helper stores the drill. Its deposit is CHF 50, and it is back from November 12. Print its name and deposit, whether it is in, and the type of `availableFrom`.

:::solution[Solution]
::code{file="examples/js/variables/{lang}/solution-1.mjs"}

The date is a string in the format YYYY-MM-DD, so `typeof` reports `string` for `availableFrom`. The value isn't `null`, so the comparison gives `false` and the tent is on loan.
:::
::::

::::exercise[Going further]
The form field for the days can hold `'4'`, `'four'` or nothing at all. Convert the three strings with `Number` and check with `Number.isNaN` whether you get a number. What do you notice about the empty field?

:::solution[Solution]
::code{file="examples/js/variables/{lang}/solution-2.mjs"}

`'4'` becomes the number 4 and `'four'` becomes `NaN`. The empty field gives 0 rather than `NaN`, so `Number.isNaN` accepts it as a number. Check for an empty field first, with a comparison such as `empty === ''`. [Step 2](../control-flow/) shows how to react to such cases with `if`.
:::
::::

::::exercise[Challenge]
The form field holds `'4'`. Predict the results of `daysField + 1`, `daysField - 1`, `daysField * 2`, `daysField == 4` and `daysField === 4`. Check your answers with a program and explain why `+` behaves differently from `-` and `*`.

:::solution[Solution]
::code{file="examples/js/variables/{lang}/solution-3.mjs"}

The output is `41 3 8` followed by `true false`. When one side of `+` is a string, JavaScript joins both values as text. `-` and `*` only exist for numbers, so JavaScript converts `'4'` to 4 first. `==` converts as well, `===` doesn't. Convert text from a form once with `Number` and you no longer depend on these conversions.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The content of a form field goes into a calculation, and `'4' + 1` gives `'41'`. | Convert the string with `Number(...)` first and check the result with `Number.isNaN`. |
| `==` instead of `===`, and suddenly `0 == ''` is true. | Always use `===` and `!==`. |
| `kidsIn \|\| 'unknown'` replaces the number 0 as well. | Use `kidsIn ?? 'unknown'` when 0 is a valid value. |
| `typeof value === 'object'` is meant to check for an object and is true for `null` as well. | Also check `value !== null`. |
| `x === NaN` is never true. | Use `Number.isNaN(x)`. |
| An AI assistant writes `var`. | Use `const`, and `let` only when the value changes. |

## Self-check

::::selfcheck
1. When do you declare a variable with `let` instead of `const`?
2. What type does the value of a form field holding 4 have, and what do you do before calculating with it?
3. Why does `kidsIn || 'unknown'` print "unknown" for 0, while `kidsIn ?? 'unknown'` prints 0?

:::solution[Answers]
1. When the value has to change later, as with a running total such as `depositOut`. Otherwise `const` keeps anyone from reassigning the variable by accident.
2. The type `string`, because a form field always delivers text. Convert it with `Number(...)` and use `Number.isNaN` to check that this worked.
3. `||` takes the value on the right as soon as the one on the left counts as false, and 0 counts as false. `??` takes it only for `null` or `undefined`.
:::
::::

:::next
Next, the counter helper learns to make decisions of its own and to repeat work. Continue with [J2 Control flow](../control-flow/).
:::
