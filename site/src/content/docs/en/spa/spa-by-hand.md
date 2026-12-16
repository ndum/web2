---
title: An SPA by hand
description: Building an SPA without a framework, with a state, a render function, events and a router on the hash, and seeing where the handwork reaches its limits.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler wants to see what makes an SPA work before the volunteers choose a tool.

> As a member, I want to browse the catalog in the browser and open a page of its own for every thing, so that I can send a friend a link to exactly this thing.

The acceptance criteria are:

1. The catalog shows all things with name, category and availability.
2. A click on a thing opens its page with the deposit and the date from which it is back. The address changes, and a link to this address opens this page directly.
3. The browser's "Back" button leads back to the catalog.
4. While loading and when the server reports an error, a clear message appears.
:::

:::goals
After this chapter you can

- build an interface from a state and a render function,
- handle events so that they change the state and draw again,
- insert text into HTML safely,
- build a router on the hash of the address that supports links and the "Back" button,
- explain where updating the page by hand reaches its limits.

For this you need the DOM and events from the [JS workshop](../../js/dom-and-events/) and loading with `fetch` from the chapter [Asynchronous JavaScript](../../javascript/async/).
:::

## One state for the whole app

Everything the page shows lives in one object, the state. A function `render` reads the state and builds the page from it. When something happens, such as a click, some input or a response from the server, the code changes only the state and calls `render` again. Vue follows the same pattern, except that the framework calls `render` for you.

::code{file="examples/02-spa/spa-by-hand/{lang}/state.html"}

The click on the button changes only `state.reservations`, and then `render` draws the page again. The code attaches the listener to the container `#app` rather than to the button, because `render` replaces the button with a new one every time it draws, and a listener on the old button would be lost. A click bubbles up through the DOM to the container, where the attribute `data-action` says what to do. This pattern is called event delegation, and the unit [J8 The DOM and events](../../js/dom-and-events/) covers it in more detail.

![The cycle of an SPA without a framework. Four cards form a cycle. The state is an object with status, items and route. The function render reads the state and writes the page from it. On the page, clicks, input and hashchange fire events. The event handlers change the state, and the cycle starts again. The handlers never change the page directly.](../../../../assets/figures/en/p2c2-render-loop.svg)

What the page shows depends only on the state. If you want to know why something appears on the page, you look at the state, and you don't have to trace which handler changed which element when.

## The render function

The render function builds HTML as text with template literals and inserts it with `innerHTML`. For a list, `map` turns every thing into an entry, and `join('')` puts the entries together.

::code{file="examples/02-spa/spa-by-hand/{lang}/render.html"}

The third thing has a name that looks like HTML. `innerHTML` would turn it into an image that fails to load and then run the code in its `onerror` attribute. If a name like this gets into the data with bad intent, the injected code runs in the browser of every member who opens the catalog. This attack is called cross-site scripting, XSS for short.

That's why every piece of text that comes from data goes through `escapeHtml`. The function replaces the characters that have a meaning in HTML with entities that the browser only displays as characters, `<` with `&lt;`, `>` with `&gt;`, `"` with `&quot;` and `&` with `&amp;`. It replaces `&` first, otherwise it would turn the `&lt;` it has just inserted into `&amp;lt;`. The output shows that no image was created, because `<img` became `&lt;img`, and the browser displays the angle bracket as a character instead of starting an element. Fixed texts such as "Available" come from the code itself and don't need this.

## A router on the hash

An SPA shows different views under different addresses, and the router maps each address to its view. The simplest way to do this is the hash, the part of the address after the `#` sign. A router that works with the hash runs in hash mode. When only the hash changes, the browser doesn't load a new page. It adds the new address to the history and fires the event `hashchange`.

::code{file="examples/02-spa/spa-by-hand/{lang}/router.html"}

The function `parseRoute` translates the hash into a route, an object with a name and, where needed, the id of the thing. That way `render` never has to take addresses apart and picks the view by `route.name` alone. The regular expression recognizes addresses such as `#/items/6` and returns the id as a string. It goes through `Number` because the ids in the catalog are numbers, and `===` treats the number 6 and the string "6" as different. The links are ordinary links to a hash, `<a href="#/items/6">`, which is why the "Back" button works without any code of its own. A click changes the address, and `hashchange` calls `render`.

The browser never sends the hash to the server. For the server there is only one page, no matter which thing is being shown. That's why a link such as `http://localhost:3000/#/items/6` also works as the first address someone opens. Nicer addresses without `#` are possible with the History API, which part 6 uses with Vue Router.

## The SPA with data

In the exercise project, the parts come together. The function `start` sets up the state, draws a loading message, loads the catalog with `loadItems` from part 1 and then draws the catalog or an error message.

::code{file="exercises/02-spa/spa-by-hand/{lang}/app/app.js"}

Besides the things, the state holds `status` and `error` from the chapter [Asynchronous JavaScript](../../javascript/async/) and the current route. `render` decides what appears based on this object alone. The functions that build the HTML live in the module `render.js` and know neither the state nor the DOM. They receive data and return text, which makes them easy to test.

## The SPA in the browser

The SPA consists of ES modules, and the browser loads modules only over HTTP. That's why the small server from part 1 now delivers the files of the app as well. At `http://localhost:3000/` the page comes from the folder `app`, and at `/items` the catalog, as before. Page and data therefore come from the same origin, since scheme, host and port match. That avoids the hurdles of CORS, which part 7 explains.

```bash
npm run server
```

Then open `http://localhost:3000/` and the "Network" area in the browser's developer tools. On loading, the page, the modules and the request to `/items` appear. A click on a thing doesn't trigger a single request, as in the figure from the chapter [Web pages and web apps](../web-pages-and-web-apps/).

## The limits of handwork

The cycle of state and `render` is simple as long as `render` may draw everything anew. With input fields that goes wrong.

::code{file="examples/02-spa/spa-by-hand/{lang}/focus.html"}

After the first letter, `render` draws everything again, the search field included. The field someone is typing into disappears and is replaced by a new one that doesn't have the focus, so the next keystrokes go nowhere. As the app grows, you have to keep track of four things by hand:

1. Every field that should keep its focus, its selection or its scroll position must not be replaced by `render`. The render function has to know which parts it may draw again.
2. Every text from data has to go through `escapeHtml`, also in the value of attributes such as `value`. A forgotten call is a hole for XSS.
3. With many entries, rebuilding everything on every change takes time.
4. With every feature, the code grows that keeps track of which parts of the page depend on which parts of the state.

A framework such as Vue takes this work off your hands. Part 3 shows how it goes about it.

## In code

Read the router example again and predict what the page shows for the addresses in the questions before you try them.

::code{file="examples/02-spa/spa-by-hand/{lang}/router.html"}

1. What appears if you write `location.hash = '#/items/99'` at the end instead of the click? And with `'#/items/projector'`?
2. Add a link to `#/about` to the catalog and catch the route in `parseRoute`, so that a short page about the association appears.
3. What happens if you leave out the `Number(...)` in `parseRoute`? Why?
4. In the page below the code, click "To the catalog" and then "Drill". Which lines are added to the output?

:::solution[Answers]
1. With `'#/items/99'` the output says `item This thing does not exist.`, because the address matches the regular expression but no thing has the id 99. With `'#/items/projector'` it says `notFound This page does not exist.`, because the expression accepts only digits after `#/items/`.
2. `parseRoute` gets the line `if (hash === '#/about') return { name: 'about' }` before its last `return`, and `render` gets a branch `else if (route.name === 'about')` that sets a heading and some text. You add the link to the list in the catalog, for example with `+ ' <a href="#/about">About the association</a>'`.
3. Then `route.id` is the string `'6'`, and `entry.id === route.id` is true for no thing at all, because `===` also compares the type. After the click the output shows `item This thing does not exist.`
4. First `catalog Drill`, then `item Drill`. Every click changes the hash, `hashchange` calls `render`, and `render` logs the name of the route and the text of the first element of the view.
:::

## Exercises

In the exercises you build the SPA of the assignment in the project `exercises/02-spa/spa-by-hand/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

With `npm run server` and the address `http://localhost:3000/` you see the app in the browser. The tests check the functions and the app without a server, with a stand-in for `fetch`.

::::exercise[Getting started]
Write the function `renderList(items)` in `app/render.js`. It returns a list `<ul class="catalog">` with one entry per thing. Every entry contains a link with the name of the thing that points to its page, such as `#/items/6`, plus the category and "Available" or "On loan". Names and categories go through `escapeHtml` from `app/html.js`.

:::solution[Solution]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/render.js" lines="1-19"}

`map` turns every thing into an entry. `join('')` puts the entries together without a separator, because an array inside a template literal would show up with commas in between. The availability sits in a small function of its own, because the page of a thing needs it too in the next step. Without `escapeHtml` the last test fails, and the name with `<b>` would appear in bold instead of as text.
:::
::::

::::exercise[Going further]
Write the function `parseRoute(hash)` in `app/router.js`. It returns `{ name: 'catalog' }` for an empty address and for `#/`, `{ name: 'item', id: 6 }` for `#/items/6` and `{ name: 'notFound' }` for everything else. Then write `renderDetail(item)` for the page of a thing, with the name as heading, the category, the deposit, the availability or the date from which it is back, and a link back to the catalog.

:::solution[Solution]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/router.js"}

::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/render.js" lines="21-31"}

After `#/items/` the regular expression accepts digits only, so `#/items/six` ends up as `notFound`. For deposit and date, `renderDetail` uses the functions from `app/format.js`, the date in UTC as in the unit [J10 Formatting numbers and dates](../../js/formatting/). You don't have to change the app itself, since `render` in `app.js` already calls the functions. The last test opens the app directly with the address of the projector.
:::
::::

::::exercise[Challenge]
Add a search field with the id `search` above the catalog. While someone types, the list shows only things whose name contains the search text, regardless of upper and lower case. The search field should keep its focus and its text.

:::solution[Solution]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/app.js" lines="10-40"}

While someone types, the app draws only the list again. For the catalog, `render` puts the search field and an empty container `#results` on the page, and from then on the `input` listener calls only `renderResults`, which fills just the container. The search field stays the same element and keeps its focus and its text. The search text still lives in the state, so that it is back in the field after a visit to the page of a thing. From part 3 on, Vue decides for you which parts may be created again.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A listener sits on a button that `render` later replaces and stops reacting. | Attach the listener to a container that `render` doesn't replace and work with event delegation. |
| A handler changes the page directly, and the change is gone after the next `render`. | Change only the state in the handler and then call `render`. |
| Text from data ends up in `innerHTML` without `escapeHtml`. | Send every text from data through `escapeHtml`, in attributes too. |
| `route.id === item.id` is never true, because the id from the address is a string. | Convert the id with `Number(...)`. |
| A link without `#` reloads the whole page. | Write links to a hash for the views of the SPA, `href="#/items/6"`. |
| The page stays empty because it was opened directly as a file. | Open the app through the server, `http://localhost:3000/`. |
| An AI assistant writes `onclick="reserve()"` into the HTML of the render function. | In a module the function isn't global and isn't found. Use event delegation. |

## Self-check

::::selfcheck
1. What does an event handler do in an SPA that follows the pattern of this chapter, and what doesn't it do?
2. Why does the listener for the buttons sit on the container and not on the buttons?
3. What happens on a click on `<a href="#/items/6">`, and why doesn't the browser load a new page?
4. Why does the search field in the example lose its focus, and what helps?

:::solution[Answers]
1. It changes the state and calls `render`. It doesn't change the page directly.
2. `render` replaces the buttons every time it draws. A listener on an old button would sit on an element that is no longer on the page. The container stays, and the click rises up to it.
3. The hash of the address changes, the browser adds the address to the history and fires `hashchange`. A change to the hash alone loads no new page, and the browser doesn't send the hash to the server.
4. `render` replaces all the HTML, the search field included, and the new field doesn't have the focus. What helps is drawing only the list anew and leaving the field in place.
:::
::::

:::assignment
Martina Hostettler shows the first version to a volunteer who works as a software developer. He asks how all these separate files are going to be published and whether you reload the browser by hand after every change.
:::
