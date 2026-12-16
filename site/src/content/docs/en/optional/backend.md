---
title: A backend of your own with Node
description: A small JSON API built with node:http and node:test, when a backend of your own pays off, and how the SPA talks to it.
sidebar:
  order: 3
---

Since part 7, the running case app has loaded its data from the course API in the folder `api` of the course repo. The course API runs on Node with the built-in module `node:http` and no framework. If your project stores data that no public API provides, you need a backend like this of your own. This page shows a small API for the catalog that you can read and extend.

## In your project

A backend of your own counts toward external interfaces in the [project assignment](../../project/assignment/). Plan the SPA first, though, and the server second. A backend pays off when your app creates or changes data that other people should see, or when it combines data from several sources. An app that only reads data often gets by with a public API or a JSON file.

## A small example

The example is in the folder `optional/backend/en` of the course repo. The function `createHandler` answers every request. It checks the method and the path, searches the names of the things for the text in `?q=` and accepts a member's wish for a new thing through `POST`. It reads the body of such a request chunk by chunk until the end and validates it before storing anything.

::code{file="optional/backend/{lang}/app.js"}

`server.js` starts the server on port 3001. `npm run dev` runs it with `node --watch`, which restarts it whenever you change a file.

::code{file="optional/backend/{lang}/server.js"}

The tests start the API on a free port and query it with `fetch`, just as an SPA would. Node comes with `node:test` and `fetch`, so the tests need no extra packages.

::code{file="optional/backend/{lang}/app.test.js" lines="8-26"}

The wishes only live in memory and disappear on a restart. The course API writes its data to files for this reason, and a project with lots of data would use a database.

The simplest way for the SPA to reach the backend is the Vite proxy, as in the chapter [Data from an API](../../state/data-from-an-api/). The browser then sees the app and the API on one origin, and CORS isn't needed. If the API runs at another address, it has to send the header `Access-Control-Allow-Origin` to allow the browser to pass its responses to the app, as `api/src/app.js` of the course API shows. Credentials for a database or another service belong in environment variables on the server and never in the SPA's code, since anyone can read everything in the SPA's build in their browser.

For a bigger API, a framework handles routing, JSON parsing and error handling for you. Since version 5, Express passes rejected promises to its error handling on its own. Fastify validates requests against JSON Schema, and Hono builds on the web standards `Request` and `Response`. Node reads secret values from a file that stays out of the repository when you start it with `node --env-file=.env`.

## Official links

- [Node.js, HTTP module](https://nodejs.org/api/http.html)
- [Node.js, test runner](https://nodejs.org/api/test.html)
- [MDN, cross-origin resource sharing](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [Vite, proxy of the dev server](https://vite.dev/config/server-options.html#server-proxy)
- [Express](https://expressjs.com/), [Fastify](https://fastify.dev/) and [Hono](https://hono.dev/)
