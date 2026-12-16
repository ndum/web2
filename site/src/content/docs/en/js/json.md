---
title: JSON and data formats
description: The counter helper writes the nine things as JSON, reads them back and stores the favorites as text. JSON.stringify and JSON.parse, what JSON doesn't know, dates and copies with structuredClone.
sidebar:
  order: 9
---

::::step{n="9"}
It shows the nine things on a page, and a click on "Reserve" reserves one. In this step it writes the nine things as JSON, reads them back and keeps a member's favorites as text.

:::details[Code up to step 8]
::code{file="examples/js/dom-and-events/{lang}/desk.html"}
:::
::::

Servers and browsers exchange data as JSON, and what an app stores in the browser, such as the favorites, usually ends up as JSON text too. JSON looks like JavaScript but knows fewer types, and these differences are where the common mistakes come from. The volunteers of Lorraine Commons exported their spreadsheet with 60 things as JSON, and you work with that export from part 1 on. The counter helper does the same on a small scale with its nine things.

:::goals
After this step you can

- turn data into text with `JSON.stringify` and get it back with `JSON.parse`,
- say which values JSON doesn't know and what happens to them,
- keep dates intact on their way through JSON,
- copy objects with all inner objects using `structuredClone`.
:::

## Turning data into text and back

`JSON.stringify` turns a value into text, and `JSON.parse` reads the text back in. The text follows strict rules. Keys and strings stand in double quotes, and the only values are objects, arrays, strings, numbers, `true`, `false` and `null`.

::code{file="examples/js/json/{lang}/stringify.mjs"}

The tent becomes a single string without spaces between the fields, as `typeof` confirms. `JSON.parse` turns it back into an object in which the deposit is the number 50 again. It is a new object, though, so `back === tent` is false. With the third argument, here 2, `JSON.stringify` indents the text so people can read it.

Single quotes or a trailing comma make `JSON.parse` throw a `SyntaxError`. Data your program stores or sends as JSON should therefore come from `JSON.stringify`. When you write JSON by hand, as in `package.json`, put keys and strings in double quotes and leave out the comma after the last entry.

## The catalog as an export

The counter helper writes its nine things into a text with `JSON.stringify`, the way the volunteers did with the whole spreadsheet, then reads the text back and counts what is in.

::code{file="examples/js/json/{lang}/desk.mjs"}

The first line of the output is the export, one long string that could go into a file, to a server or into the browser's storage. `JSON.parse` returns a new array with new objects, and the loop from [step 4](../objects-and-arrays/) counts 6 of 9 things in it, as before. The favorites of M-117 become the text `[3,6,8]`, the way the browser stores them. After `JSON.parse` they are numbers again, and `includes` finds the things with these ids.

## Dates and missing fields

A reservation has a date, and its note is often missing. JSON has no type for either, neither `Date` nor `undefined`.

::code{file="examples/js/json/{lang}/dates.mjs"}

`JSON.stringify` writes the date as text in the ISO 8601 format. The field `note` disappears from the text altogether, because JSON has no `undefined`, so the object read back has only four keys. After `JSON.parse`, `from` is a string. `new Date(back.from)` turns it into a date again, and `getUTCDay` returns 6, a Saturday. The figure follows the reservation on its way.

![A reservation through JSON and back. At the top the reservation as an object with the fields itemId 6, member M-117, from as a Date for November 7, 2026, days 4 and note with the value undefined. JSON.stringify turns it into a single string, in which from is text in ISO 8601 format and note is missing. JSON.parse reads the string into a new object. There from is a string and no longer a Date, and the field note does not exist.](../../../../assets/figures/en/j9-json-round-trip.svg)

The table lists what JSON makes of values it doesn't know. Two of them, `Map` and `Set`, are built-in collections of JavaScript. A `Map` maps keys of any type to values, and a `Set` holds values of which each occurs only once.

| Value in JavaScript | What it becomes in JSON |
|---|---|
| `undefined` and functions in an object | the field is missing |
| `undefined` and functions in an array | `null` |
| `Date` | a string such as `"2026-11-07T00:00:00.000Z"` |
| `NaN` and `Infinity` | `null` |
| `Map` and `Set` | an empty object `{}` |

## Copies

Because `JSON.parse` always creates new objects, some programs copy data with `JSON.parse(JSON.stringify(original))`. That copies nested objects too, but it loses everything JSON doesn't know. `structuredClone` also copies every level, and it keeps dates, `Map` and `Set` intact. All major browsers have supported it since 2022.

::code{file="examples/js/json/{lang}/copy.mjs"}

The spread operator from [step 4](../objects-and-arrays/) copies only the top level. `spread.parts` is the very array of `tent.parts`, so after the `push` the tent has three parts as well. The copies made with `structuredClone` and through JSON each get an array of their own with two parts. Only with `structuredClone` does `availableFrom` remain a `Date`, while the copy made through JSON holds a string there.

`structuredClone` can't copy functions and throws an error when it meets one. For data from a server that doesn't matter, since such data contains no functions.

## Exercises

::::exercise[Getting started]
Read the JSON text `'{"id": 6, "name": "Projector", "deposit": 80, "availableFrom": null}'` with `JSON.parse`. Print the name, "in" or "on loan", and the deposit a member pays when borrowing the projector together with the ladder, whose deposit is CHF 20.

:::solution[Solution]
::code{file="examples/js/json/{lang}/solution-1.mjs"}

The output is `Projector in 100`. After `JSON.parse`, `deposit` is the number 80 and `availableFrom` is `null`, so `isIn` from [step 3](../functions/) and the addition work right away. With `"80"` in quotes in the text, the result would be `8020`, because `+` would then join the string and the number.
:::
::::

::::exercise[Going further]
The browser stores a member's favorites as JSON text, and an entry can be broken, for example `[3,6,`. Write a function `readFavorites(text)` that reads the text and returns an empty list for a broken one instead of stopping the program.

:::solution[Solution]
::code{file="examples/js/json/{lang}/solution-2.mjs"}

`JSON.parse` throws a `SyntaxError` for the broken text. `catch` catches it as in [J7 Handling errors](../errors/), reports it and returns `[]`. The app then still starts with a broken entry, only without favorites.
:::
::::

::::exercise[Challenge]
The favorites of M-117 are kept in a `Set`, `{ member: 'M-117', favorites: new Set([3, 6, 8]) }`. What does `JSON.stringify` make of these settings? Store them so that the numbers of the favorites survive, and turn them back into a `Set` when reading.

:::solution[Solution]
::code{file="examples/js/json/{lang}/solution-3.mjs"}

A `Set` has no fields that JSON could see, so it turns into `{}` and the favorites are lost. `[...settings.favorites]` turns the `Set` into an array before storing. When reading, `new Set(back.favorites)` makes a `Set` of it again, and `has(6)` finds the projector.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The export is treated like an array, and `text.length` counts characters instead of things. | `JSON.stringify` returns a string, and only `JSON.parse` turns it back into an array. |
| After `JSON.parse` a date is a string, and `back.from.getUTCDay()` throws a `TypeError`. | Turn the text back into a date with `new Date(...)` after reading it. |
| JSON is written by hand with single quotes or a trailing comma. | Create data with `JSON.stringify`. By hand, as in `package.json`, put keys and strings in double quotes and leave out the comma after the last entry. |
| A `Set` is stored and comes back as `{}`. | Turn it into an array before storing it, `[...set]`. |
| `JSON.parse` runs without `try`, and one broken entry in storage brings the app down. | Wrap data you read in `try` and `catch`, as in the exercise "Going further". |
| An AI assistant copies data with `JSON.parse(JSON.stringify(...))`. | Use `structuredClone`, which keeps dates as well. |

## Self-check

::::selfcheck
1. What does `typeof JSON.stringify(items)` return, and what does `JSON.parse` make of this text?
2. Why is `from` no longer a `Date` after `JSON.parse`?
3. How does a copy made with `{ ...tent }` differ from one made with `structuredClone(tent)`?

:::solution[Answers]
1. `'string'`. From this text `JSON.parse` makes a new array of new objects with the same content.
2. JSON has no type for dates. `JSON.stringify` writes the date as text, and `JSON.parse` has no way of knowing that this text was a date.
3. Spread copies only the top level, so original and copy share inner arrays and objects. `structuredClone` copies every level and keeps `Date`, `Map` and `Set` as well.
:::
::::

:::next
Finally, the counter helper learns to write amounts and dates the way people read them. Continue with [J10 Formatting numbers and dates](../formatting/).
:::
