---
title: An SPA by hand
description: Building an SPA without a framework, with one state, a render function, events and a router based on the hash, and seeing where building by hand reaches its limits.
sidebar:
  order: 2
---

:::assignment
Before the volunteers pick a tool, Martina Hostettler wants to understand how an SPA works.

> As a member, I want to browse the catalog in the browser and open a page for every thing, so that I can send a friend a link to that particular thing.

The acceptance criteria are:

1. The catalog shows every thing with its name, category and availability.
2. A click on a thing opens its page with the deposit and the date from which it is back. The address changes, and a link to that address opens the page directly.
3. The browser's "Back" button leads back to the catalog.
4. While the catalog loads and when the server reports an error, a clear message appears.
:::

:::goals
After this chapter you can

- build an interface from a state and a render function,
- handle events so that they change the state and draw the page again,
- insert text into HTML safely,
- build a router based on the hash of the address that supports links and the "Back" button,
- explain where updating the page by hand reaches its limits.

You need the DOM and events from the [JS workshop](../../js/dom-and-events/) and loading with `fetch` from the chapter [Asynchronous JavaScript](../../javascript/async/).
:::

## One state for the whole app

Everything the page shows lives in one object, the state. A function `render` reads the state and builds the page from it. When something happens, such as a click, some input or a response from the server, the code changes the state and nothing else, then calls `render` again. Vue works on the same principle, except that the framework calls `render` for you.

::code{file="examples/02-spa/spa-by-hand/{lang}/state.html"}

A click on the button changes only `state.reservations`, and then `render` draws the page again. The code attaches the listener to the container `#app` rather than to the button. `render` replaces the button with a new one every time it draws, and a listener on the old button would be lost along with it. A click bubbles up through the DOM to the container, where the attribute `data-action` says what to do. This pattern is called event delegation, and the unit [J8 The DOM and events](../../js/dom-and-events/) covers it in more detail.

![The cycle of an SPA without a framework. Four cards form a cycle. The state is an object with status, items and route. The function render reads the state and writes the page from it. On the page, clicks, input and hashchange fire events. The event handlers change the state, and the cycle starts again. The handlers never change the page directly.](../../../../assets/figures/en/p2c2-render-loop.svg)

What the page shows depends on the state alone. To find out why something appears on the page, you look at the state, and you don't have to trace which handler changed which element when.

## The render function

The render function builds HTML as a string with template literals and inserts it with `innerHTML`. For a list, `map` turns every thing into an entry, and `join('')` puts the entries together.

::code{file="examples/02-spa/spa-by-hand/{lang}/render.html"}

The third thing has a name that looks like HTML. `innerHTML` would turn it into an image that fails to load and then run the code in its `onerror` attribute. If a name like this gets into the data with bad intent, the injected code runs in the browser of every member who opens the catalog. This attack is called cross-site scripting, or XSS.

So every piece of text that comes from data goes through `escapeHtml`. The function replaces the characters that mean something in HTML with entities, which the browser only displays as characters, so `<` becomes `&lt;`, `>` becomes `&gt;`, `"` becomes `&quot;` and `&` becomes `&amp;`. It replaces `&` first, otherwise it would turn the `&lt;` it has just inserted into `&amp;lt;`. The output shows that no image was created, because `<img` became `&lt;img` and the browser displays the angle bracket instead of starting an element. Fixed texts such as "Available" come from the code itself and don't need this.

## A router based on the hash

An SPA shows different views at different addresses, and the router maps each address to its view. The hash, the part of the address after the `#` sign, is the simplest way to do this. A router that works with the hash runs in hash mode. When only the hash changes, the browser doesn't load a new page. It adds the new address to the history and fires the event `hashchange`.

::code{file="examples/02-spa/spa-by-hand/{lang}/router.html"}

The function `parseRoute` turns the hash into a route, an object with a name and, where needed, the id of the thing. This keeps `render` simple, because it never takes addresses apart and only picks the view by `route.name`. The regular expression recognizes addresses such as `#/items/6` and returns the id as a string. The id then goes through `Number`, because the ids in the catalog are numbers and `===` treats the number 6 and the string "6" as different values. The links are ordinary links to a hash, `<a href="#/items/6">`, so the "Back" button works without any code of its own. A click changes the address, and `hashchange` calls `render`.

The browser never sends the hash to the server. As far as the server knows, there is only one page, whichever thing is on display. A link such as `http://localhost:3000/#/items/6` therefore also works as the first address someone opens. Nicer addresses without `#` need the History API, which Vue Router uses in part 6.

## The SPA with data

The exercise project puts these parts together. The function `start` sets up the state, draws a loading message, loads the catalog with `loadItems` from part 1 and then draws either the catalog or an error message.

::code{file="exercises/02-spa/spa-by-hand/{lang}/app/app.js"}

Besides the things, the state holds `status` and `error` from the chapter [Asynchronous JavaScript](../../javascript/async/) and the current route. `render` decides what appears from this object alone. The functions that build the HTML live in the module `render.js` and know neither the state nor the DOM. They take data and return strings, which makes them easy to test.

## The SPA in the browser

The SPA consists of ES modules, and browsers load modules only over HTTP. For this reason the small server from part 1 now serves the files of the app as well. At `http://localhost:3000/` you get the page from the folder `app`, and at `/items` the catalog, as before. Page and data come from the same origin, since scheme, host and port match, which spares you the hurdles of CORS that part 7 explains.

```bash
npm run server
```

Then open `http://localhost:3000/` and the "Network" tab of the browser's developer tools. While the page loads, the tab lists the page, the modules and the request to `/items`. A click on a thing doesn't trigger a single request, as the figure in the chapter [Web pages and web apps](../web-pages-and-web-apps/) showed.

## The limits of building by hand

The cycle of state and `render` stays simple as long as `render` may redraw everything, and input fields don't allow that.

::code{file="examples/02-spa/spa-by-hand/{lang}/focus.html"}

After the first letter, `render` redraws everything, the search field included. The field someone is typing into disappears and gets replaced by a new one without the focus, so the next keystrokes go nowhere. As the app grows, you have to keep track of four things by hand:

1. A field that should keep its focus, its selection or its scroll position must not be replaced by `render`. The render function has to know which parts it may redraw.
2. Every piece of text from data has to go through `escapeHtml`, attribute values such as `value` included. A single forgotten call is a hole for XSS.
3. With many entries, rebuilding everything on every change takes time.
4. With every feature, more code has to record which parts of the page depend on which parts of the state.

A framework such as Vue takes this work off your hands, and part 3 shows how it goes about it.

## In code

Read the router example again and predict what the page shows for the addresses in the questions before you try them.

::code{file="examples/02-spa/spa-by-hand/{lang}/router.html"}

1. What appears if you replace the click at the end with `location.hash = '#/items/99'`? And with `'#/items/projector'`?
2. Add a link to `#/about` to the catalog and handle the route in `parseRoute`, so that a short page about the association appears.
3. What happens if you leave out the `Number(...)` in `parseRoute`, and why?
4. In the page below the code, click "To the catalog" and then "Drill". Which lines are added to the output?

:::solution[Answers]
1. With `'#/items/99'` the output says `item This thing does not exist.`, because the address matches the regular expression but no thing has the id 99. With `'#/items/projector'` it says `notFound This page does not exist.`, because the expression accepts only digits after `#/items/`.
2. `parseRoute` gets the line `if (hash === '#/about') return { name: 'about' }` before its last `return`, and `render` gets a branch `else if (route.name === 'about')` that sets a heading and some text. You add the link to the list in the catalog, for example with `+ ' <a href="#/about">About the association</a>'`.
3. Then `route.id` is the string `'6'`, and `entry.id === route.id` is true for no thing at all, because `===` compares the type as well. After the click the output shows `item This thing does not exist.`
4. First `catalog Drill`, then `item Drill`. Every click changes the hash, `hashchange` calls `render`, and `render` logs the name of the route and the text of the first element in the view.
:::

## Exercises

In the exercises you build the SPA of the assignment in the project `exercises/02-spa/spa-by-hand/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

With `npm run server` and the address `http://localhost:3000/` you see the app in the browser. The tests check the functions and the app without a server, using a stand-in for `fetch`.

::::exercise[Getting started]
Write the function `renderList(items)` in `app/render.js`. It returns a list `<ul class="catalog">` with one entry per thing. Each entry contains a link with the name of the thing that points to its page, such as `#/items/6`, plus the category and "Available" or "On loan". Names and categories go through `escapeHtml` from `app/html.js`.

:::solution[Solution]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/render.js" lines="1-19"}

`map` turns every thing into an entry. `join('')` joins the entries without a separator, because an array inside a template literal would show up with commas between its items. The availability lives in a small function of its own, since the page of a thing needs it in the next step too. Without `escapeHtml` the last test fails, because the name with `<b>` would appear in bold instead of as text.
:::
::::

::::exercise[Going further]
Write the function `parseRoute(hash)` in `app/router.js`. It returns `{ name: 'catalog' }` for an empty address and for `#/`, `{ name: 'item', id: 6 }` for `#/items/6` and `{ name: 'notFound' }` for everything else. Then write `renderDetail(item)` for the page of a thing, with the name as its heading, the category, the deposit, the availability or the date from which it is back, and a link back to the catalog.

:::solution[Solution]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/router.js"}

::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/render.js" lines="21-31"}

After `#/items/`, the regular expression accepts digits only, so `#/items/six` ends up as `notFound`. For the deposit and the date, `renderDetail` uses the functions from `app/format.js`, with the date in UTC as in the unit [J10 Formatting numbers and dates](../../js/formatting/). You don't have to change the app itself, because `render` in `app.js` already calls these functions. The last test opens the app directly at the address of the projector.
:::
::::

::::exercise[Challenge]
Add a search field with the id `search` above the catalog. While someone types, the list shows only the things whose name contains the search text, regardless of upper and lower case. The search field keeps its focus and its text.

:::solution[Solution]
::code{file="exercises/02-spa/spa-by-hand/solution/{lang}/app/app.js" lines="10-40"}

While someone types, the app redraws only the list. For the catalog, `render` puts the search field and an empty container `#results` on the page, and from then on the `input` listener calls only `renderResults`, which fills nothing but the container. The search field stays the same element and keeps its focus and its text. The search text still lives in the state, so it is back in the field after a visit to the page of a thing. From part 3 on, Vue decides for you which parts may be created again.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A listener sits on a button that `render` replaces later, and it stops reacting. | Attach the listener to a container that `render` doesn't replace and use event delegation. |
| A handler changes the page directly, and the change is gone after the next `render`. | Change only the state in the handler and then call `render`. |
| Text from data ends up in `innerHTML` without `escapeHtml`. | Send every piece of text from data through `escapeHtml`, in attributes too. |
| `route.id === item.id` is never true, because the id from the address is a string. | Convert the id with `Number(...)`. |
| A link without `#` reloads the whole page. | Link the views of the SPA with a hash, `href="#/items/6"`. |
| The page stays empty because it was opened directly as a file. | Open the app through the server, `http://localhost:3000/`. |
| An AI assistant writes `onclick="reserve()"` into the HTML of the render function. | In a module the function isn't global, so the browser can't find it. Use event delegation. |

## Self-check

::::selfcheck
1. What does an event handler do in an SPA built on the pattern of this chapter, and what doesn't it do?
2. Why does the listener for the buttons sit on the container and not on the buttons?
3. What happens on a click on `<a href="#/items/6">`, and why doesn't the browser load a new page?
4. Why does the search field in the example lose its focus, and what helps?

:::solution[Answers]
1. It changes the state and calls `render`. It never changes the page directly.
2. `render` replaces the buttons every time it draws. A listener on an old button would hang on an element that is no longer on the page. The container stays, and the click bubbles up to it.
3. The hash of the address changes, the browser adds the address to the history and fires `hashchange`. A change of the hash alone loads no new page, and the browser doesn't send the hash to the server.
4. `render` replaces all the HTML, the search field included, and the new field doesn't have the focus. Redrawing only the list and leaving the field in place solves it.
:::
::::

:::assignment
Martina Hostettler shows the first version to a volunteer who works as a software developer. He asks how all these separate files are going to be published and whether you reload the browser by hand after every change.
:::
