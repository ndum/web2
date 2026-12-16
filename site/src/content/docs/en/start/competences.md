---
title: Competence grid for part 0
description: What you can do after part 0 and how to check it yourself, with review exercises on the basics of JavaScript and the setup.
sidebar:
  label: Competence grid
  order: 5
---

This grid helps you decide whether you're ready for part 1. Go through the rows and solve each check task without looking anything up. If a task comes easily, you have reached that goal, and if it doesn't, the link in the last column leads you to the place to review.

| I can … | Check task | Look it up |
|---|---|---|
| explain how a chapter is laid out and where to find exercises, tests and solutions | List the parts of a chapter in the right order. | [Course overview](../overview/#working-with-the-course) |
| describe what the app should do for the members of Lorraine Commons | Write a user story in the form "As a member, I want …, so that …". | [Course overview](../overview/#lorraine-commons) |
| set up Node.js, npm, Git and an editor for Vue | Print the versions of Node.js, npm and Git in the terminal. | [Setup](../setup/) |
| install, test and start an exercise project | Run `npm install`, `npm test` and `npm run dev` in the setup project and open the app in the browser. | [Setup](../setup/#the-setup-project) |
| read the message of a failing test | Change the name in `App.vue` of the setup project and explain what the message of the test says. | [Setup](../setup/#exercises-and-tests) |
| run JavaScript in the DevTools console and read error messages | Open the console on this page and type `typeof null`. | [Setup](../setup/#the-browser-devtools) |
| name the tools of the course and say when I need them | Name the chapter that introduces Vite, create-vue and the course API. | [Tools and AI](../tools-and-ai/#tools-across-the-course) |
| tell chat, inline suggestions and agents apart | Explain why you have to check more with an agent than with a chat. | [Tools and AI](../tools-and-ai/#three-kinds-of-assistants) |
| use AI tools in a way that keeps me learning | Write a request that asks for a hint instead of a solution, and explain how you show in the screencast of your project that you understand your code. | [Tools and AI](../tools-and-ai/#learning-with-ai) |
| explain vibe coding and check a suggested package | Explain Simon Willison's test. Then use `npm view` to show who maintains the package `pinia`. | [Tools and AI](../tools-and-ai/#vibe-coding) |
| decide which data never go into an AI tool | Name three kinds of data that never belong in a request. Where do you get test data instead? | [Tools and AI](../tools-and-ai/#protecting-data) |
| use an `AGENTS.md` to set how an agent works in a project | Write two commands and two rules for an exercise project into an `AGENTS.md`. | [Tools and AI](../tools-and-ai/#an-agentsmd-for-a-project) |
| predict the output of short JavaScript code | Take the entry test and work through the units it names. | [Entry test](../entry-test/) |
| use values, functions, objects and arrays in JavaScript with confidence | Solve the exercise "Challenge" of the unit [J3 Functions and scope](../../js/functions/) without help. | [JS workshop](../../js/) |

What part 1 needs most is a setup that works and the basics from the entry test. Gaps from the JS workshop can be filled along the way, because the chapters point to the units they rely on.

## Review exercises

These exercises take you once more through the basics of JavaScript from the JS workshop, the setup and the use of AI tools. Solve them without an editor and without looking anything up before you open the solution.

::::exercise[Predict]
The counter helper is supposed to print the opening hours for two days. What does the program print?

::code{file="examples/js/review/{lang}/fall-through.mjs" run="false"}

:::solution[Solution]
The program prints three lines, `Wednesday 5 to 7 p.m.`, `Wednesday 10 a.m. to 1 p.m.` and `Friday closed`. The case `'Wednesday'` has no `break`, so execution falls through into the case `'Saturday'` and stops only at the `break` there. No case matches Friday, and `default` takes over. With a `break` after the first output, Wednesday shows only its own hours.
:::
::::

::::exercise[Predict]
`makeShelf` returns an object with two functions that share one array. What does the program print?

::code{file="examples/js/review/{lang}/shelf.mjs" run="false"}

:::solution[Solution]
The output is `3 Tent, Ladder, Projector`, followed by `1`. `add` and `list` are closures that keep the array `names` from their call of `makeShelf`. `list` hands out a reference to that array rather than a copy, so `list.push` puts the ladder into the very same array, and the third call of `add` counts three names. `other` comes from a second call of `makeShelf` and gets an empty array of its own.
:::
::::

::::exercise[Predict]
A reservation request goes to the server as JSON. What does the program print?

::code{file="examples/js/review/{lang}/json.mjs" run="false"}

:::solution[Solution]
The first line is `{"itemId":6,"from":"2026-11-07T00:00:00.000Z","days":null}`, the second `3 string`. JSON has no type for dates, so `JSON.stringify` writes the date as text in the ISO 8601 format. It drops the field `note`, since JSON has no `undefined`, and turns `NaN` into `null`. After `JSON.parse` the object therefore has three keys, and `from` is a string.
:::
::::

::::exercise[Find the error]
The program should add up the days from two form fields and print 6, but it prints `001`. Find the two mistakes and fix them.

::code{file="examples/js/review/{lang}/form-fields.mjs" run="false"}

:::solution[Solution]
On an array, `for...in` yields the positions as strings, `'0'` and `'1'`, and not the values, so the loop calls for `for...of`. The second mistake is in `+=`. Form fields deliver strings, and `+` appends a string instead of adding numbers, which turns `0 + '0' + '1'` into `'001'`. With `for (const field of fields)` and `total += Number(field)` the program prints 6.
:::
::::

::::exercise[Find the error]
After `desk.lend()`, 5 things should be left, but the program prints `TypeError`. Find the mistake and fix it.

::code{file="examples/js/review/{lang}/arrow-method.mjs" run="false"}

:::solution[Solution]
`lend` is written as an arrow function. Arrow functions have no `this` of their own and take the `this` of the code around them. Outside of any function, `this` is `undefined` in a module, so `this.inStock` throws a `TypeError`. In the short form `lend() { this.inStock -= 1 }`, `this` points to `desk` when you call `desk.lend()`, and the program prints 5.
:::
::::

::::exercise[Complete]
A single listener on the list should handle every "Reserve" button. Each button carries the `id` of its thing in the attribute `data-id`. Fill in the two gaps.

```js
list.addEventListener('click', (event) => {
  const button = event.target.___('button')
  if (button === null) return
  const id = ___(button.dataset.id)
  const item = items.find((item) => item.id === id)
  console.log('Reserved:', item.name)
})
```

:::solution[Solution]
The first gap takes `closest`. Starting from the clicked element, it searches upward for the nearest button and returns `null` when someone clicks in the list next to a button. The second gap takes `Number`, because values from `dataset` are strings, and `===` never treats the string `'6'` as equal to the number 6.
:::
::::

::::exercise[Justify]
`checkRequest` from the unit [J7 Handling errors](../../js/errors/) throws an error with the reason when a request breaks a rule. Explain why that is better than returning `false`.

:::solution[Solution]
An error carries the reason in `message`, for example that the loan is too long, while `false` only tells the caller that something is wrong, not what. `throw` also ends the check at once, so the remaining rules don't run. Above all, nobody can overlook an error, because without a `catch` the program stops. A forgotten `false`, in contrast, slips through silently.
:::
::::

::::exercise[Justify]
A classmate suggests solving the exercises right in the folder `exercises/01-javascript/modules/en` of the course repo, since that saves copying. Explain why you make a copy next to the course repo instead.

:::solution[Solution]
With a copy, the course repo stays unchanged. `git pull` then fetches fixes of the course without clashing with your changes, and the original is still there if you want to start over. If you work inside the course repo, Git counts your solutions as changes, and `git pull` aborts as soon as a fix of the course touches a file you changed.
:::
::::

::::exercise[Justify]
A classmate has an agent solve every exercise of part 3. The tests are green and he was done quickly. Explain why this does little for him in the exam.

:::solution[Solution]
The exam allows no AI tools. It asks what he can explain and write himself, which is exactly what he skipped when the agent solved the exercises. The study by Bastani et al. from [chapter 0.3](../tools-and-ai/) measured this. Students who practiced with a plain chat did worse afterwards in the exam without AI. Had he asked only for hints, he would have solved the exercises himself and learned from them.
:::
::::
