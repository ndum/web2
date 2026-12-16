---
title: JavaScript entry test
description: Thirteen short programs whose output you predict. The test shows which units of the JS workshop to refresh before part 1.
sidebar:
  label: Entry test
  order: 3
---

:::assignment
Martina Hostettler wrote that the volunteers are exporting the catalog from the spreadsheet for you. "You'll have the data next week." From part 1 on you work with this data in JavaScript, and until then you find out which basics are solid and which ones need refreshing.
:::

:::goals
After this chapter you can

- predict the output of short JavaScript code without running it,
- judge which JavaScript basics you have mastered,
- pick the units of the JS workshop to work through before part 1.
:::

## The test

Vue expects modern JavaScript. Anyone who trips over `??`, an arrow function or destructuring while reading Vue code has little attention left for Vue itself. The test therefore checks the basics from WEB1, along with a few things that may have come up short there.

There are thirteen questions, and the test takes about 20 minutes. Each question comes with a short program. Read it without running it and type what it prints to the console. If it prints several values or lines, separate them with spaces, and mind upper and lower case. "Check" tells you right away whether you got it right, and a wrong answer opens the solution. Below the test, a list appears with the units of the JS workshop that match the questions you missed. Nobody grades the test, it is only for you.

:::::quiz
::::question{answer="object" unit="variables"}
Which type does `typeof` report for `null`?

::code{file="examples/js/entry-test/{lang}/q01.mjs" run="false"}

:::solution[Solution]
`typeof null` gives `object`. This bug goes back to the first version of JavaScript and was never fixed, because fixing it would break existing code. To find out whether a value is `null`, compare it directly with `value === null`. More in the unit [J1 Variables, types and operators](../../js/variables/).
:::
::::

::::question{answer="none 0|none, 0" unit="variables"}
None of the kids' things among the nine on the shelf behind the counter is in, so `kidsIn` is 0. What does the program print?

::code{file="examples/js/entry-test/{lang}/q02.mjs" run="false"}

:::solution[Solution]
`||` takes the value on the right as soon as the one on the left counts as false, and 0 counts as false. `??` takes the value on the right only when the one on the left is `null` or `undefined`. The output is `none 0`. For a count that can be 0, `??` is the right choice. More in the unit [J1 Variables, types and operators](../../js/variables/).
:::
::::

::::question{answer="50" unit="control-flow"}
What is the sum at the end?

::code{file="examples/js/entry-test/{lang}/q03.mjs" run="false"}

:::solution[Solution]
`continue` ends the current pass and moves on to the next value. 50 is greater than 40 and gets skipped, so 20 and 30 remain, and the sum is 50. More in the unit [J2 Control flow](../../js/control-flow/).
:::
::::

::::question{answer="3" unit="functions"}
What does the third call of `next` return?

::code{file="examples/js/entry-test/{lang}/q04.mjs" run="false"}

:::solution[Solution]
`createCounter` returns a function that keeps hold of the variable `count`, even after `createCounter` has finished. This is called a closure. All three calls increase the same variable, and the third one returns 3. More in the unit [J3 Functions and scope](../../js/functions/).
:::
::::

::::question{answer="unknown null|unknown, null" unit="functions"}
The parameter has a default value. What comes out for `undefined`, and what for `null`?

::code{file="examples/js/entry-test/{lang}/q05.mjs" run="false"}

:::solution[Solution]
A default value applies only when an argument is missing or `undefined`. `null` is a value someone passes on purpose, so it stays. The output is `unknown null`. More in the unit [J3 Functions and scope](../../js/functions/).
:::
::::

::::question{answer="50" unit="objects-and-arrays"}
Which deposit does `first` have at the end?

::code{file="examples/js/entry-test/{lang}/q06.mjs" run="false"}

:::solution[Solution]
`const second = first` copies the reference to the object, not the object itself. Both variables point to the same object, so a change made through `second` shows up through `first` as well. The answer is `50`. More in the unit [J4 Objects and arrays](../../js/objects-and-arrays/).
:::
::::

::::question{answer="Tent Projector|Tent, Projector" unit="objects-and-arrays"}
Which two names does the program print?

::code{file="examples/js/entry-test/{lang}/q07.mjs" run="false"}

:::solution[Solution]
When you destructure an array, the position decides. The empty slot between the two commas skips the second element, and `third` gets the third one. The output is `Tent Projector`. More in the unit [J4 Objects and arrays](../../js/objects-and-arrays/).
:::
::::

::::question{answer="RACL" unit="strings"}
What is left of the text?

::code{file="examples/js/entry-test/{lang}/q08.mjs" run="false"}

:::solution[Solution]
`toUpperCase` returns a new string in capital letters. `slice(0, 4)` takes the characters at positions 0 to 3, and position 4 is no longer part of it. What remains is `RACL`. More in the unit [J5 Strings and template literals](../../js/strings/).
:::
::::

::::question{answer="TypeError" unit="classes"}
The method is called without an object in front of it, and the program is a module. What does the program print?

::code{file="examples/js/entry-test/{lang}/q09.mjs" run="false"}

:::solution[Solution]
Here `getName` is a plain function that no longer knows anything about `shop`. When it is called without an object in front, `this` is `undefined`, because the program is a module, and `this.name` throws a `TypeError`. The `catch` block prints the name of the error. More in the unit [J6 Classes and this](../../js/classes/).
:::
::::

::::question{answer="a b c|a, b, c" unit="errors"}
In which order does the output appear?

::code{file="examples/js/entry-test/{lang}/q10.mjs" run="false"}

:::solution[Solution]
The `try` block prints `a` and then throws an error. The program jumps to the `catch` block, which prints the message `b`. The `finally` block runs in any case, with or without an error, and prints `c`. The answer is `a b c`. More in the unit [J7 Handling errors](../../js/errors/).
:::
::::

::::question{answer="Ladder" unit="dom-and-events"}
The listener sits on the list, and the click goes to the last entry. What does the page print to the console?

::code{file="examples/js/entry-test/{lang}/q11.html" run="false"}

:::solution[Solution]
A click on an element travels up through the DOM, past the list and on to the document, so the listener on the list receives it as well. `event.target` is the element that was clicked, the second entry "Ladder". More in the unit [J8 The DOM and events](../../js/dom-and-events/).
:::
::::

::::question{answer='{"name":"Tent"}' unit="json"}
Which text does `JSON.stringify` produce?

::code{file="examples/js/entry-test/{lang}/q12.mjs" run="false"}

:::solution[Solution]
JSON has no value `undefined`, so `JSON.stringify` leaves out the field `note`. Keys and strings stand in double quotes, and without further arguments there are no spaces. The output is `{"name":"Tent"}`. More in the unit [J9 JSON and data formats](../../js/json/).
:::
::::

::::question{answer="CHF 20.00" unit="formatting"}
How does `Intl.NumberFormat` show a deposit of 20 francs?

::code{file="examples/js/entry-test/{lang}/q13.mjs" run="false"}

:::solution[Solution]
With `style: 'currency'`, `Intl.NumberFormat` puts the currency code in front of the amount and shows two decimal places. Swiss amounts of money use a period, not a comma. The output is `CHF 20.00`. More in the unit [J10 Formatting numbers and dates](../../js/formatting/).
:::
::::
:::::

## Next steps

If you got every question right, you are ready for part 1. The JS workshop is still there for looking things up whenever a chapter takes a topic for granted.

Plan about half an hour for each unit the test names. Read the explanations, run the examples and solve at least the exercise "Getting started". Schedule the units before part 1 begins, since class time for them is short. If you are still unsure after a unit, ask in class.

:::assignment
Martina Hostettler will be in touch as soon as the data is there. Until then, use the [competence grid](../competences/) to check whether you are ready for part 1.
:::
