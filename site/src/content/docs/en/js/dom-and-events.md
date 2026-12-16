---
title: The DOM and events
description: The counter helper shows the nine things on a page, and a click reserves one. Finding and creating elements, reacting to events, event delegation and forms without reloading the page.
sidebar:
  order: 8
---

::::step{n="8"}
It knows the nine things from the counter, writes a line for each one and checks a reservation request before accepting it. So far everything ends up in the console. In this step the nine things move onto a page, where every thing that is in gets a button, and a click on the button reserves it.

:::details[Code up to step 7]
::code{file="examples/js/errors/{lang}/desk.mjs"}
:::
::::

The DOM, short for Document Object Model, is the page as the browser keeps it in memory, a tree of elements that JavaScript can read and change. In part 2 you use it to build a first SPA by hand, before Vue takes over that work. The examples of this step are small HTML pages. When you click "Run", the page appears in a frame below the code, with the console output underneath.

:::goals
After this step you can

- find elements with `querySelector` and create new ones with `createElement`,
- set text safely with `textContent` and explain why `innerHTML` can be dangerous,
- react to clicks with `addEventListener` and serve many buttons with a single listener,
- handle a form without the browser reloading the page.
:::

## Finding and creating elements

`document.querySelector` takes a CSS selector and returns the first matching element or `null`, while `querySelectorAll` returns every matching element. `document.createElement` creates a new element, which becomes visible only once you insert it into the tree with `append`.

::code{file="examples/js/dom-and-events/{lang}/list.html"}

The loop creates an `<li>` for every name, sets its text and appends it to the list. The list then has three children, and `querySelector('li')` finds the first of them, the drill. No element on this page has the id `count`, so `querySelector('#count')` returns `null`.

`textContent` sets plain text. `innerHTML` could insert HTML as well, but that turns dangerous as soon as the text comes from members. Someone who puts HTML with an attribute such as `onerror` into a note would smuggle foreign code into the page, a hole called cross-site scripting, or XSS for short. The exercise "Going further" shows the difference.

## Reacting to events

Clicks, input and similar occurrences are called events. `addEventListener` attaches a function to an element, and the browser calls the function for every matching event. At the counter, a button counts the visits of the day.

::code{file="examples/js/dom-and-events/{lang}/events.html"}

`countVisit` appears without parentheses in the call to `addEventListener`, because you hand over the function itself and the browser calls it on every click. On each call it receives an event object. `event.type` says what happened, and `event.target` is the element that was clicked, so each line of the output shows `click`, the text of the button and the number of visits. At the end the script clicks the button twice with `click()`, so that the output shows something. Click the button yourself afterwards, and the number on the page goes up.

## Event delegation

In the counter helper, every thing that is in gets a "Reserve" button. Instead of a listener for each button, a single listener sits on the list. That works because an event rises from the clicked element up through the tree, past the entry to the list and on to the document. The figure follows a click on the projector's button.

![Event delegation in the list. On the left the path of a click through the DOM. It hits the Reserve button of the projector with data-id 6, rises to its entry li, then to the list ul with the id items and on up to the document. The only listener sits on the list. At the top right is the call list.addEventListener that registers it, below it what the listener does with the click in three steps. event.target is the clicked element, closest returns the button or null, and Number turns dataset.id into the number 6 of the projector. This way one listener serves every button in the list.](../../../../assets/figures/en/j8-event-delegation.svg)

The counter helper builds the list from the nine things of [step 4](../objects-and-arrays/). A thing that is in gets a button with its `id` in the attribute `data-id`, a thing on loan just the note "on loan". `showCount` writes the line above the list.

::code{file="examples/js/dom-and-events/{lang}/desk.html"}

The listener asks `event.target.closest('button')` for the button the click came from. A click inside the list but next to a button makes `closest` return `null`, and `return` ends the listener. `button.dataset.id` reads the attribute `data-id`, though only as a string, and `Number` turns it into a number that `===` can compare with the `id` in the array. `find` returns the first thing for which the arrow function returns `true`, just like `byId` from the exercises of [step 4](../objects-and-arrays/).

The button then reads "reserved", `disabled` blocks further clicks, and `showCount` rewrites the line. At the end the script clicks the projector's button itself, so the output shows `Reserved: Projector` and `6 of 9 things are in, 1 reserved`. A reserved thing stays on the shelf until it is picked up, and the count therefore remains 6 of 9.

One listener serving many elements is called event delegation. It also serves buttons that join the list later, for example when a thing on loan comes back. Part 2 builds its SPA by hand on this pattern.

## Forms

A form normally sends its data to a server and then loads a new page. An SPA stops that with `event.preventDefault()` and handles the data itself. At the counter, a form takes a reservation request with the member number, the pickup day and the return day.

::code{file="examples/js/dom-and-events/{lang}/form.html"}

The listener sits on the `submit` event of the form, not on the click on the button, so pressing Enter submits the form too. `FormData` reads every field that has a `name` in one go, and `data.get('from')` returns the value as a string such as `2026-11-07`, which `loanDays` from [step 3](../functions/) understands directly. The browser checks the attribute `required` itself before it fires the event. At the end the script fills in the member number M-117 and submits the form with `requestSubmit`, as a click on the button would, so the output shows `M-117, 4 days`.

## Exercises

::::exercise[Getting started]
A member marks favorites in a list with the raclette oven, the projector and the sleeping bag. A click on an entry makes it a favorite, and a second click removes the mark. Use a single listener on the list and the class `favorite`. After every click, print the name and whether the entry is a favorite at the moment.

:::solution[Solution]
::code{file="examples/js/dom-and-events/{lang}/solution-1.html"}

`classList.toggle` adds the class when it is missing and removes it when it is there, and `classList.contains` reads the current state. The `return` at the start of the listener catches clicks that land inside the list but not on an entry. The rule in `<style>` shows favorites in bold, so you can see your own clicks in the frame.
:::
::::

::::exercise[Going further]
A reservation request has a field for a note, and a member types `<img src=x onerror=alert(1)> Tent` into it. Handle the form in a listener for `submit` without the browser reloading the page. Read the note with `FormData` and show it in a paragraph below the form exactly as the member typed it. If the field is empty, the paragraph says "no note". How many child elements does the paragraph have after submitting?

:::solution[Solution]
::code{file="examples/js/dom-and-events/{lang}/solution-2.html"}

`event.preventDefault()` keeps the browser from sending the form and loading a new page. `FormData` reads the field by its `name`, and `trim` removes the spaces, so a note made only of spaces counts as empty too. An empty string counts as false, and `||` then puts in "no note". `textContent` shows the characters of the note exactly as they were typed, angle brackets included, and the paragraph has 0 child elements. With `innerHTML` an `<img>` element would appear whose image doesn't load, and `onerror` would run the member's code.
:::
::::

::::exercise[Challenge]
Bring the search from [step 5](../strings/) onto the page. On every input in the search field, the list should show only the things whose name contains the search text, regardless of upper and lower case. Write a function `render(query)` that rebuilds the list each time.

:::solution[Solution]
::code{file="examples/js/dom-and-events/{lang}/solution-3.html"}

`replaceChildren()` without arguments empties the list, and the loop then inserts the matching entries. As in [step 5](../strings/), `render` removes the spaces around the search text and compares in lowercase. The `input` event fires on every change in the field, before you even leave it. At the end the script sets the search text "saw" and fires the event itself, so the output shows 9 first and then 1. In part 3, Vue keeps the list in step with the search text by itself.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `querySelector` returns `null` because the script runs before the HTML. | Put the script at the end of the page or use `type="module"`, since modules run only after the HTML has been read. |
| Text from members is inserted with `innerHTML`. | Use `textContent`. |
| `addEventListener('click', countVisit())` calls the function right away. | Pass the function itself, without parentheses. |
| Every button gets a listener of its own, and new buttons don't react. | Put one listener on the list and find the button with `event.target.closest('button')`. |
| `button.dataset.id === 6` is never true. | Values from `dataset` are strings. Convert them with `Number(button.dataset.id)`. |
| The form reloads the page, and the output vanishes at once. | Call `event.preventDefault()` in the `submit` listener. |

## Self-check

::::selfcheck
1. Why does the listener on the list also receive the clicks on the buttons?
2. What does `event.target.closest('button')` return when someone clicks inside the list next to a button?
3. Why does the listener of the form call `event.preventDefault()`?

:::solution[Answers]
1. An event rises from the clicked element up through the tree, so a click on a button reaches its entry, then the list and the document.
2. `null`, because neither the clicked element nor any element above it is a button, and the listener then ends with `return`.
3. Otherwise the browser sends the form away and loads a new page, and the data would be gone before the script could handle it.
:::
::::

:::next
Whatever the counter helper shows on the page is gone after a reload. In step 9 it learns a format for storing and sending data. Continue with [J9 JSON and data formats](../json/).
:::
