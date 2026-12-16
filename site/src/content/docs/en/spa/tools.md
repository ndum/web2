---
title: Tools
description: Vite as a development server and bundler, hot module replacement, a proxy for the data, environment variables, build, dist and preview, the base path and the network panel.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler has turned the volunteer's two questions into an assignment.

> As a volunteer who keeps developing the app, I want to see changes in the browser right away and build the app for publishing with a single command, so that working on the app goes faster.

The acceptance criteria are:

1. `npm run dev` starts the app, and changes appear without anyone reloading the browser.
2. The catalog still comes from the association's server, and its address isn't hard-coded.
3. `npm run build` creates a folder `dist`, which `npm run preview` serves.
4. The built app also works in a subfolder, as GitHub Pages uses one.
:::

:::goals
After this chapter you can

- move an SPA into a Vite project and start it with `npm run dev`,
- explain what the development server and hot module replacement do,
- forward requests with a proxy and move addresses into environment variables,
- build an app, check the folder `dist` with `npm run preview` and set the base path for a subfolder,
- examine requests in the network panel of the browser's developer tools.
:::

## Setting up Vite

Vite is a tool for web projects. During development it serves the app, and for publishing it bundles the app into a few files. You create a new project with `npm create vite@latest` and pick the template for plain JavaScript without a framework. You can also move the SPA from the [last chapter](../spa-by-hand/) by hand, which is how the exercise project came about.

::code{file="exercises/02-spa/vite/{lang}/index.html"}

The page `index.html` now sits in the root folder of the project, and Vite uses it as the entry point. It loads `/src/main.js` as a module, and that module imports the CSS too. The code of the app is the same as in the [last chapter](../spa-by-hand/) and has only moved into the folder `src`. The scripts for Vite are in `package.json`.

::code{file="exercises/02-spa/vite/{lang}/package.json"}

`npm run dev` starts the development server, `npm run build` builds the app, and `npm run preview` serves the result so you can check it. The script `server` starts the association's small server, as before.

## The development server

`npm run dev` starts Vite at `http://localhost:5173/`. The server delivers the modules of the app one by one, as they are in the folder `src`, and transforms them wherever the browser couldn't understand them otherwise. That way an import such as `import './style.css'` turns into CSS on the page, and an import of a package such as `import { ref } from 'vue'` finds the package in `node_modules`.

Vite notices as soon as you save a file. For CSS it swaps only the rules, and the page stays as it is, with the text in the search field and the scroll position. This is called hot module replacement, or HMR. For a module of plain JavaScript, Vite reloads the page by itself, because it doesn't know how to swap such a module while the app runs. Vite can swap a changed Vue component, on the other hand, without reloading the page.

## The proxy

The app requests the catalog at `/items`, but now Vite answers at that address, not the small server on port 3000. Vite can pass such requests on as a proxy. A proxy accepts a request, sends it to another server and returns that server's response. In `vite.config.js`, the rule `proxy: { '/items': 'http://localhost:3000' }` under `server` sets this up. This proxy has nothing in common with the JavaScript object `Proxy` from the [deep dive in part 1](../../javascript/proxies/) except the name.

To the browser, the app and the catalog now come from the same origin, and the app doesn't need to know about the forwarding. `npm run preview` uses the same rules unless it gets rules of its own. The proxy runs only during development and in the preview. Once the app is published, the catalog needs an address that is reachable from anywhere, and in part 7 the app connects to the course API, which has an address of its own.

## Environment variables

Addresses and similar settings don't belong in the code, because they change from one environment to the next. Vite reads environment variables from files whose names start with `.env` and makes them available in the code under `import.meta.env`.

1. `.env` always applies, `.env.development` only for `npm run dev` and `.env.production` only for the build.
2. Files ending in `.local`, such as `.env.local`, apply only on your own machine and never belong in the repo.
3. Only variables whose names start with `VITE_` reach the code in the browser.
4. Vite writes the values into the code at build time, so anyone who opens the app can read what a variable with `VITE_` contains.

A secret such as a password or an API key has no place in such a variable. The file `.env.example` lists the variables a project knows. It belongs in the repo, and anyone who takes over the project copies it to `.env.local` and adjusts the values.

::code{file="exercises/02-spa/vite/solution/{lang}/.env.example"}

In the code the value is available as `import.meta.env.VITE_CATALOG_URL`, and it is `undefined` if the variable is missing. Vite also provides values of its own. `import.meta.env.MODE` names the mode, `development` with `npm run dev` and `production` for the build. `import.meta.env.DEV` is `true` during development, and `import.meta.env.BASE_URL` holds the base path from the section further down.

## Build and dist

`npm run build` builds the app for publishing. Vite bundles the modules into a few files, strips spaces and comments and writes everything into the folder `dist`.

```bash
npm run build
npm run preview
```

Afterwards `dist` holds `index.html` and, in the folder `assets`, one file for the JavaScript and one for the CSS. Their names contain a short checksum of the content, a hash such as `B5G1k6eY` in `index-B5G1k6eY.js`. Apart from the name, it has nothing to do with the hash of an address from the [last chapter](../spa-by-hand/). When the content changes, the checksum and with it the file name change. Browsers may therefore cache these files for a long time and still load the new version right after a change, because `index.html` then points to a new name.

`npm run preview` serves `dist` at `http://localhost:4173/`, so you can check the build before you publish it. This server isn't meant for production. What you publish is the folder `dist`, as part 8 shows.

## The base path

Vite assumes that the app sits directly under a domain and writes paths such as `/assets/index-B5G1k6eY.js` into `index.html`. On GitHub Pages, however, a project lives in a subfolder, for example at `https://name.github.io/lorraine-commons/`. The browser then looks for `/assets/...` in the wrong place, and the page stays empty.

The option `base` in `vite.config.js` sets the base path. With `base: '/lorraine-commons/'`, every path starts with the name of the subfolder. With `base: './'`, Vite writes relative paths that work in any folder, which is enough for an SPA with routes on the hash. The router of part 6, however, needs the absolute path. It shows addresses such as `/lorraine-commons/items/6`, and when someone reloads one of them, the browser would look for `./assets/...` relative to it, below `/lorraine-commons/items/`.

## The network panel

The network panel of the browser's developer tools lists every request of the page with its address, status, type, size and duration. Load the app once with `npm run dev` and once with `npm run preview` and compare the two. During development many individual modules appear, in the build only a few files. In both cases the request to `/items` goes to Vite, which forwards it.

Three settings of the panel help when you check the app.

| Setting | Effect |
|---|---|
| "Disable cache" | The browser loads everything again, as on a first visit. |
| Throttling | The browser simulates a slow mobile connection, and the loading message stays up long enough for you to check it. |
| Filter for requests made with `fetch`, "Fetch/XHR" in Chrome | The panel shows only the requests the code makes, such as the one to `/items`. |

## Exercises

In the exercises you move the SPA from the [last chapter](../spa-by-hand/) to Vite in the project `exercises/02-spa/vite/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

To run the app you need two terminals, one with `npm run server` and one with `npm run dev`. Until the proxy is in place, an error message appears instead of the catalog. Vite then answers the request to `/items` itself with the page `index.html`, and when the app reads it as JSON, it fails at the first character, `<`.

::::exercise[Getting started]
Add the proxy to `vite.config.js`, so that requests to `/items` reach the small server on port 3000. Then start both servers and check in the network panel that the request to `/items` comes back with status 200.

:::solution[Solution]
The rule for the proxy goes under `server`.

::code{file="exercises/02-spa/vite/solution/{lang}/vite.config.js" lines="8-14"}

The rule forwards every request whose path starts with `/items` to the small server. The network panel still shows `localhost:5173` as the address, because the browser never learns about the forwarding.
:::
::::

::::exercise[Going further]
Change `src/app.js` so that the app reads the address of the catalog from `import.meta.env.VITE_CATALOG_URL` and falls back to `/items` if the variable is missing. Describe the variable in a file `.env.example` with the value `/items`. Try it out with a file `.env.local` and `?delay=3000`.

:::solution[Solution]
::code{file="exercises/02-spa/vite/solution/{lang}/src/app.js" lines="47-56"}

`??` steps in when the variable is missing, so the app also runs without a file `.env.local`. The file `.env.example` appears earlier in the chapter. When you create or change a file such as `.env.local`, Vite restarts the server by itself, since it reads the values only when it starts.
:::
::::

::::exercise[Challenge]
On GitHub Pages, the router of part 6 needs the absolute base path `/lorraine-commons/`, as in `https://name.github.io/lorraine-commons/`. It should apply to the build and to `npm run preview` only, while `npm run dev` keeps running at `http://localhost:5173/`. Set it in `vite.config.js`. After `npm run build`, check the paths in `dist/index.html` and open the app with `npm run preview`. Besides an object, `defineConfig` also accepts a function that receives the mode as `mode`, `development` for `npm run dev` and `production` for the build and the preview.

:::solution[Solution]
::code{file="exercises/02-spa/vite/solution/{lang}/vite.config.js"}

Vite calls the function with the mode, and with `test` in the tests. Only in the mode `production` do the paths in `dist/index.html` start with `/lorraine-commons/assets/`, and `npm run preview` serves the app at `http://localhost:4173/lorraine-commons/`. One of the tests builds the app for real and checks the path of the script. You could also put the path into a file `.env.production` and read it in `vite.config.js` with `loadEnv` from Vite. To publish somewhere else, you would then change only that file.
:::
::::

## In code

These questions use the project from the exercises, with the proxy and the environment variable in place. Predict how Vite reacts to changes in files, variables and servers, then check it.

1. Change a color in `src/style.css` while the app runs with `npm run dev` and the search field contains text. What happens to the text? Then change something in `src/render.js`.
2. Create a file `.env.local` with `VITE_CATALOG_URL=/items?delay=3000` and watch the terminal. What does the app show for three seconds? And with `?status=503`?
3. Stop the small server. What does the app show, and what does Vite report in the terminal?
4. Build the app once without `base` and once with `base: './'` and compare the paths in `dist/index.html`.

:::solution[Answers]
1. The color changes without a reload, and the text stays in the search field, because Vite swaps only the CSS rules. After the change to `render.js` the whole page reloads and the search field is empty, since Vite can't swap a module without a framework while the app runs.
2. The terminal reports `.env.local changed, restarting server...`, because Vite reads the variables only when it starts. Then the app shows "Loading the catalog …" for three seconds, followed by the catalog. With `?status=503` it shows "The server answers with status 503.".
3. The app shows "The server answers with status 502.". The proxy can't reach the small server, answers with status 502 itself and reports `http proxy error: /items` in the terminal, with `ECONNREFUSED` as the reason.
4. Without `base` the paths start with `/assets/`, with `base: './'` they start with `./assets/`. The browser finds the relative paths in any folder, the absolute ones only if the app sits directly under the domain.
:::

## Common mistakes

| Mistake | What helps |
|---|---|
| `index.html` was opened directly from the folder in the browser, and the page stays empty. | Open the app with `npm run dev` or `npm run preview`. |
| The code reads `process.env.VITE_CATALOG_URL`, and `process` isn't defined in the browser. | In Vite it's `import.meta.env`. |
| A variable without `VITE_` at the start is `undefined` in the code. | Start the name with `VITE_`, because only such variables reach the code. |
| An API key sits in a variable with `VITE_`. | Never put secrets into code that runs in the browser. They belong on a server. |
| The app requests `/items`, and Vite reports a proxy error in the terminal. | The small server isn't running. Start it with `npm run server`. |
| On GitHub Pages the built app can't find its files. | Set `base` and build again. |
| An AI assistant suggests Create React App or the Vue CLI for a new project. | Create React App is deprecated, and the Vue CLI is in maintenance mode. New Vue projects start with create-vue, which builds on Vite. |

## Self-check

::::selfcheck
1. What does Vite do during development, and what does it do at build time?
2. Why does a change to the CSS appear without a reload, while a change to `render.js` triggers one?
3. Which environment variables reach the browser, and what must never be in one?
4. What is the option `base` for?

:::solution[Answers]
1. During development, Vite serves the modules one by one, transforms them where needed and applies changes right away. At build time it bundles everything into a few files in `dist`, with a checksum of the content in their names.
2. Vite can swap CSS while the app runs. For a module of plain JavaScript it doesn't know how, so it reloads the page.
3. Only variables whose names start with `VITE_`. Their values end up in code that anyone can read, so they must never contain secrets.
4. It sets the path under which the app lives, so that the build finds its files in a subfolder too, as on GitHub Pages.
:::
::::

:::assignment
The volunteer warns that filters, reservations and favorites will make it ever harder to keep the page in step with the data by hand. So in part 3 the catalog moves to a framework, and before that you use the [competence grid](../competences/) to check whether you're ready for it.
:::
