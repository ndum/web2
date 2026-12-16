---
title: Competence grid for part 2
description: What you can do after part 2 and how to check it yourself, plus the state of the app after part 2.
sidebar:
  label: Competence grid
  order: 4
---

This grid helps you judge whether you are ready for part 3. Go through it row by row and solve each check task without looking anything up. If a task comes easily, you have reached the goal. If it doesn't, the link in the last column takes you to the section to read again.

| I can … | Check task | Look it up |
|---|---|---|
| explain how a multi-page website and an SPA load pages | Draw the requests of both approaches for three clicks. | [Web pages and web apps](../web-pages-and-web-apps/) |
| place server-side rendering and statically generated pages | Explain when the pages of this course site are created. | [Web pages and web apps](../web-pages-and-web-apps/#pages-on-the-server-and-ahead-of-time) |
| name the costs of an SPA and justify a decision | Explain in three sentences whether a sports club's page should be an SPA. | [Web pages and web apps](../web-pages-and-web-apps/#the-costs-of-an-spa) |
| build an interface from a state and a render function | Build a counter whose button changes only the state. | [An SPA by hand](../spa-by-hand/) |
| insert text into HTML safely | Explain what happens to a name like `<b>Tent</b>` without `escapeHtml`. | [An SPA by hand](../spa-by-hand/#the-render-function) |
| build a router based on the hash | Add a route `#/about` with a view of its own. | [An SPA by hand](../spa-by-hand/#a-router-based-on-the-hash) |
| explain where updating the page by hand reaches its limits | Explain why the search field in the example loses its focus. | [An SPA by hand](../spa-by-hand/#the-limits-of-building-by-hand) |
| start, build and check a project with Vite | Build the app, name the files in `dist` and start the preview. | [Tools](../tools/#build-and-dist) |
| forward requests with a proxy and move addresses into environment variables | Change the address of the catalog with a file `.env.local`, without touching the code. | [Tools](../tools/#environment-variables) |
| set the base path for a subfolder | Explain why the built app stays empty on GitHub Pages without `base`. | [Tools](../tools/#the-base-path) |
| examine requests in the network panel | Use throttling to make the loading message of the catalog visible. | [Tools](../tools/#the-network-panel) |

For part 3 you mainly need the idea of a state and a render function, and a Vite project that runs.

## Review exercises

These exercises go over part 2 once more. Solve them without an editor and without looking anything up, and only then open the solution.

::::exercise[Predict]
What does the program print? Write down all five lines.

::code{file="examples/02-spa/review/{lang}/routes.mjs" run="false"}

:::solution[Solution]
```text
"" {"name":"catalog"}
"#/items/6" {"name":"item","id":6}
"#/items/06" {"name":"item","id":6}
"#/items/6/" {"name":"notFound"}
"#/about" {"name":"notFound"}
```

After `#/items/`, the regular expression accepts digits only, right up to the end. So `#/items/06` matches, and `Number('06')` gives 6. With a trailing slash the `$` fails, and the router doesn't know `#/about`.
:::
::::

::::exercise[Predict]
What does the program print? And what does the browser show if the first line of the output goes into a paragraph through `innerHTML`?

::code{file="examples/02-spa/review/{lang}/escape.mjs" run="false"}

:::solution[Solution]
```text
&lt;b&gt;Tent&lt;/b&gt; &amp; pegs
<li title="Deposit &quot;50&quot;">
```

The paragraph shows `<b>Tent</b> & pegs` as plain text, and nothing is bold. The browser displays each entity as its character and never turns it into an element. In the second line `&quot;` protects the attribute, because a plain `"` would end the value of `title` too early.
:::
::::

::::exercise[Complete]
The volunteers at the counter count the things that come back. Complete the listener so that "Returned" adds one to the number and "Reset" sets it back to 0. The listener must not change the page directly.

```js
const state = { returned: 0 }

function render() {
  document.querySelector('#app').innerHTML = `
    <p>${state.returned} things returned</p>
    <button type="button" data-action="add">Returned</button>
    <button type="button" data-action="reset">Reset</button>`
}

document.querySelector('#app').addEventListener('click', (event) => {
  // ___
})

render()
```

:::solution[Solution]
::code{file="examples/02-spa/review/{lang}/returns.html" run="false"}

The listener reads from `data-action` which button was clicked, changes nothing but `state.returned` and then draws the page again. It sits on the container `#app` because `render` replaces the buttons every time it draws. After two clicks on "Returned" the page says "2 things returned", and after "Reset" it is back to "0 things returned".
:::
::::

::::exercise[Find the error]
After three clicks on "Favorite" the page shows "Favorites 2". Find the two mistakes and fix them.

::code{file="examples/02-spa/review/{lang}/favorites-bug.html" run="false"}

:::solution[Solution]
1. The listener sits on the button. The second `render` replaces the button with a new one that has no listener, so the third click no longer counts. The listener belongs on the container `#app`, which `render` never replaces.
2. The handler changes the paragraph directly. Once a second part of the page depends on `favorites`, such as a number in the header, that part stops updating. The handler should change only the state and call `render`, so that every part of the page shows the same value.

::code{file="examples/02-spa/review/{lang}/favorites-fixed.html" run="false"}

With both fixes, the page shows "Favorites 3" after three clicks.
:::
::::

::::exercise[Find the error]
The app should read the address of the catalog from an environment variable, but the browser shows an error message instead of the catalog. This is in `.env.local`:

```text
CATALOG_URL=/items?delay=3000
```

And this is in `src/app.js`:

```js
state.items = await loadItems(process.env.CATALOG_URL ?? '/items')
```

Find the two mistakes.

:::solution[Solution]
1. The browser has no `process`, so the access fails with a `ReferenceError`, and the app shows its message. Vite provides the variables under `import.meta.env`.
2. Only variables whose names start with `VITE_` reach the code in the browser. The variable therefore has to be called `VITE_CATALOG_URL`, both in `.env.local` and in the code.

```js
state.items = await loadItems(import.meta.env.VITE_CATALOG_URL ?? '/items')
```
:::
::::

::::exercise[Complete]
Fill in `vite.config.js` so that requests to `/items` reach the small server on port 3000 and the build gets the base path `/lorraine-commons/`, while `npm run dev` runs at `/`.

```js
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  base: ___,
  server: {
    ___: {
      '/items': ___,
    },
  },
}))
```

:::solution[Solution]
::code{file="exercises/02-spa/vite/solution/{lang}/vite.config.js"}

`base` depends on the mode, and `production` covers the build and `npm run preview`. The rule under `server.proxy` forwards `/items` to the small server, so to the browser the app and the catalog share one origin.
:::
::::

::::exercise[Justify]
A volunteer suggests building the SPA of this part with addresses without `#`, such as `/items/6`, and putting the files on a simple web server that serves nothing but files. Explain why the addresses with `#` work on such a server and what would happen with `/items/6`.

:::solution[Solution]
Here is one possible answer.

> The browser never sends the hash to the server. For an address such as `/#/items/6` it only asks for the page `/`, the server delivers `index.html`, and the JavaScript then shows the projector. For `/items/6` the browser asks the server for `/items/6` when someone opens or reloads the page. No such file exists, and a server that only serves files answers with status 404. Addresses without `#` therefore need a server that sends `index.html` for every address of the app.
:::
::::

::::exercise[Justify]
The neighborhood association wants to rebuild its website with events, opening hours and contact details and asks whether an SPA like the catalog of Lorraine Commons would suit it. Justify your recommendation in three sentences.

:::solution[Solution]
Here is one possible answer.

> A statically generated website suits you better than an SPA. Visitors mostly read your pages and don't work with data the way members do in the catalog of Lorraine Commons. Finished HTML pages load faster and work without JavaScript, and search engines find your events reliably.
:::
::::

## The app after part 2

The result of Martina Hostettler's assignments in this part is in the folder `case/02-spa/en` of the course repo. The app shows the catalog with a search and a page for every thing, built with Vite and without a framework. The tests in the folder `tests` check the wishes from the chapters ["An SPA by hand"](../spa-by-hand/) and ["Tools"](../tools/).

```bash
npm install
npm test
```

If you didn't finish everything in part 2, start part 3 from this state.
