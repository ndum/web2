---
title: Nuxt and server-side rendering
description: Rendering a Vue app on the server, hydrating it in the browser, and what Nuxt adds for whole projects.
sidebar:
  order: 2
---

An SPA first sends the browser an almost empty page and builds the content with JavaScript. With server-side rendering, SSR for short, the server renders the same components to HTML ahead of time. The browser can show the content right away, and then the same app takes over the page in the browser. This handover is called hydration.

Vue covers both halves. `createSSRApp` creates an app that supports this handover, `renderToString` turns it into HTML on the server, and `mount` adopts that HTML in the browser. Nuxt is a framework built on Vue that sets up SSR, routing and data loading for entire projects.

## In your project

SSR pays off when content has to appear quickly or search engines should find it, as in a public catalog or a blog, but it comes with costs. The app then needs a server that runs Node instead of one that only delivers files, and any code that runs in the browser has to be able to run on the server as well. For an app behind a sign-in, SSR adds little. If you only need certain pages ready in advance, you can render them as static pages during the build.

## A small example

The example under `optional/ssr/en` renders the catalog with plain Vue, without Nuxt. `app.js` creates the app with `createSSRApp`. Its function builds a fresh app on every call, because all requests on the server share one process, and the state of one request must never leak into another.

::code{file="optional/ssr/{lang}/app.js"}

`renderToString` turns the app into a string of HTML. `render.js` wraps that string in a complete page, passes the data along to the browser and loads the script that takes over the page. The comments `<!--[-->` in the HTML mark fragments that hydration relies on.

::code{file="optional/ssr/{lang}/render.js"}

In the browser, `client.js` calls the same function. Because the app comes from `createSSRApp`, `mount` doesn't redraw the page. It attaches the event listeners to the HTML that's already there, and from that moment on the button "Save" responds.

::code{file="optional/ssr/{lang}/client.js"}

`npm start` makes `server.js` serve the page at `http://localhost:3002`. The page source already contains the list before any JavaScript has run. If the server delivers different HTML than the app would render in the browser, Vue reports a mismatch during hydration. That happens, for example, when a component uses the current time or a random number while it renders.

Nuxt sets all of this up for a whole project. The current version is Nuxt 4, and `npm create nuxt@latest` creates a new project. Pages are components in the folder `app/pages`, and Nuxt derives the routes from the file names, so you don't list them by hand. Nuxt also imports components and composables automatically.

With `useFetch`, a page loads data on the server and sends it along to the browser, which then doesn't fetch it a second time. Files in the folder `server/api` become the routes of an API. You decide per route whether a page is rendered on the server, only in the browser or already during the build.

Nuxt's dev server starts on port 3000, the port the course API uses too. If the port is taken, `nuxt dev` switches to a free one and shows it at startup. To pick a fixed port, use the option [`--port`](https://nuxt.com/docs/4.x/api/commands/dev), as in `npx nuxt dev --port 3003`.

## Official links

- [Vue documentation, server-side rendering](https://vuejs.org/guide/scaling-up/ssr.html)
- [Nuxt documentation, installation](https://nuxt.com/docs/4.x/getting-started/installation)
- [Nuxt documentation, rendering](https://nuxt.com/docs/4.x/guide/concepts/rendering)
