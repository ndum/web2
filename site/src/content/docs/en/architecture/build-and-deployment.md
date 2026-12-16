---
title: Build and deployment
description: The build of an SPA, the base path and a fallback page for GitHub Pages, environment variables and modes of Vite, a stand-in for the API for a demo and a GitHub Actions workflow that tests, builds and publishes.
sidebar:
  order: 6
---

:::assignment
Martina Hostettler wants to show the app at the general meeting, and the members should be able to try it out on their own afterwards.

> As a board member, I want to show the app publicly at a fixed address, so that the members can try it out at the meeting and afterwards.

The association doesn't have a server yet. The volunteer also wants no change to go online whose tests fail. The acceptance criteria are:

1. The app is publicly reachable at a fixed address.
2. It runs without the course API, with data to try out.
3. Every change on `main` goes online by itself once the tests pass.
:::

:::goals
After this chapter you can

- explain the build of an SPA and its output,
- set up the base path and a fallback page for GitHub Pages,
- use environment variables and modes of Vite,
- use a stand-in for the API for a demo,
- write a GitHub Actions workflow that tests, builds and publishes.
:::

## The build

`npm run build` turns the sources into the folder `dist` with `index.html` and the files in `assets`, whose names carry a hash, as in chapter 2.3. In the running case app, the team area sits in files of its own that only load when someone opens it. `npm run preview` shows the build locally. The command is [meant for checking only](https://vite.dev/guide/static-deploy.html) and isn't a server for production. `dist` gets served by a host for static sites.

## The base path

A project page on GitHub Pages lives at `https://name.github.io/repo/`, so in a subfolder. Without a base path, the browser looks for the app's files from the root of the domain, below `/assets/`, where they don't exist. So you set the option [`base`](https://vite.dev/guide/static-deploy.html#github-pages) in `vite.config.js` to `/repo/`, and the router takes over the path from `import.meta.env.BASE_URL`, as chapter 6.1 showed. Instead of in `vite.config.js`, you can also pass the path when building, with `vite build --base /repo/`.

## A fallback page for GitHub Pages

GitHub Pages only knows the files in `dist`. When someone opens `/repo/items/6` directly, there's no such file. Pages then shows the file [`404.html`](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site), if a project has one, and sends it with the status 404. If it's a copy of `index.html`, the app starts there, and the router shows the page for the address. The browser displays the page despite the status, and only the developer tools list the request as a 404 error.

A small Vite plugin creates the copy with every build. A plugin is an object with a name and functions that Vite calls at certain points, the [hooks](https://vite.dev/guide/api-plugin.html). Vite calls `closeBundle` after the build, once all files are in the output folder, and that's where the plugin copies `index.html`. With [`apply: 'build'`](https://vite.dev/guide/api-plugin.html#conditional-application), it only runs during the build. Otherwise Vite would also call `closeBundle` when the dev server shuts down, and there is no built folder then.

Other providers like Netlify or Vercel send every address to `index.html` with rules of their own, and their documentation describes them.

## Environment variables and modes

A mode is a name that Vite starts under. `npm run dev` runs in the mode `development`, `npm run build` in the mode `production`, and `--mode demo` picks a mode of your own. Vite [reads variables](https://vite.dev/guide/env-and-mode.html) from `.env` and `.env.local` and from the files of the mode, such as `.env.demo` and `.env.demo.local`. The files of the mode win over the general ones, and variables that are already set in the shell at startup win over all files.

Only variables that start with `VITE_` make it into the code in the browser, and they're readable in the built files afterwards. So an API key or a password never belongs in such a variable.

## A stand-in for the API for the demo

The demo of the running case app runs in the mode `demo`. Its file sets two variables.

::code{file="case/08-architecture/{lang}/.env.demo"}

`VITE_API=memory` gives the stores the stand-in for the API from chapter 8.2, which keeps the catalog, the login and the reservation requests in the browser's memory. `VITE_HISTORY=hash` makes the router keep the path behind `#`.

::code{file="case/08-architecture/{lang}/src/router/index.js" lines="13-18"}

The demo needs hash mode because of where it lives. It sits in a folder of the course site, and a site on GitHub Pages has only one `404.html`, which belongs to the course here. The browser never sends the part after `#` to the server, so it only asks for the folder of the demo. That way every address of the demo also works on a reload.

Whatever the mode, the demo shares its origin with the course site, and with it the browser's storage. That's why favorites from the examples of chapter 7.4 show up in the demo too. The same goes for all project pages of one account on GitHub Pages, because they live at the same address `name.github.io`. So keys in `localStorage` need a name that belongs to the app.

Another kind of stand-in intercepts requests to the server in the network instead of in the code. [Mock Service Worker](https://mswjs.io/) installs a service worker for this, and the app keeps calling `fetch`. The running case app doesn't need it, because its stores already get the API through an adapter.

## A GitHub Actions workflow

A workflow describes in a file below `.github/workflows` what GitHub should do after an event like a push. The example in the Vite documentation and the [GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) use the actions `configure-pages`, `upload-pages-artifact` and `deploy-pages` for this.

![Publishing with GitHub Actions and Pages. A flow from top to bottom in two areas, GitHub Actions and GitHub Pages. A push to main starts a workflow that installs the packages with npm ci, runs the tests with npm test and builds with npm run build. If a test fails, the workflow ends and nothing goes online. The folder dist goes to GitHub Pages as an artifact, and Pages serves the app at name.github.io/lorraine-commons/. On the right, an address that GitHub Pages does not know branches off, such as /lorraine-commons/items/6. For it, Pages serves the file 404.html, a copy of index.html, and the router shows the page of the projector.](../../../../assets/figures/en/p8c6-deploy-flow.svg)

The exercise project of this chapter has the following workflow in `.github/workflows/deploy.yml`.

::code{file="exercises/08-architecture/deployment/{lang}/.github/workflows/deploy.yml"}

The job `build` tests and builds, and the job `deploy` only publishes after it. If a test fails, `build` ends and `deploy` never starts, because it waits for `build` through `needs`. To be allowed to publish, the workflow needs the permissions `pages: write` and `id-token: write`, and under "Settings" and "Pages" the source is set to "GitHub Actions". As in the course repo, the actions are pinned to a commit here, and the comment names the version. A tag like `v6` [can be moved or deleted](https://docs.github.com/en/actions/reference/security/secure-use#using-third-party-actions), for example by someone who broke into the action's repository. A commit can't be moved, so the workflow always runs exactly the code that was there when you pinned it.

With GitHub Free, [the repository has to be public](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) for Pages to publish it. If another plan allows a private repository, the site on Pages is still public.

## The course's demo

The course site publishes the demo itself. The script `scripts/build_demo.mjs` in the course repo builds the running case app in the mode `demo` in both languages into the folder of the course site, and the course's workflow publishes it together with the pages. The [demo of the running case app](../../../demo/en/) runs without a server, and the login and the reservation requests last until you close the tab.

## In your project

Your project doesn't have to run publicly. A workflow that tests and builds is an example of level 3 in "Runs as described", though. If you want to publish the app, set the base path, create `404.html` if your app uses history mode, and write the workflow as soon as the first page exists, not just before the hand-in. Add a line to `.env.example` for every environment variable, without secrets.

## In code

These questions use the running case app in the folder `case/08-architecture/en` of the course repo. Write down what you expect before you run anything.

1. Build the app with `npm run build` and open `dist/index.html` in your editor. Which path do the references to the files start with?
2. Build it once more with `npx vite build --base /lorraine-commons/`. What changes in `dist/index.html`?
3. Start the demo with `npm run demo` and open a thing. What does the address look like, and why?
4. Write `VITE_API=memory` into a file `.env.local` and start `npm run dev`. What changes, and what stays the same? Delete the file again afterwards.

:::solution[Answers]
1. With `/assets/`, because `base` is set to `/` in `vite.config.js`. The file names carry a hash, such as `index-` followed by eight characters.
2. The references now start with `/lorraine-commons/assets/`. The name of the JavaScript file changes as well, because the router reads the base path from `import.meta.env.BASE_URL`, and that value ends up in the built code.
3. The address looks like `http://localhost:5173/#/items/6`. `npm run demo` starts Vite in the mode `demo`, `.env.demo` sets `VITE_HISTORY=hash`, and so the router keeps the path behind the `#`.
4. The app runs without the course API and shows the catalog from the browser's memory, because `createApi` now gives the stores the stand-in. The addresses stay without `#`, because `VITE_HISTORY` isn't set. `.env.local` applies in every mode, which is why you delete the file again.
:::

## Exercises

In the exercises, you get a small app with a router ready for GitHub Pages. You'll find the project in the folder `exercises/08-architecture/deployment/en` of the course repo. The tests of the first two levels build the project into a temporary folder, which takes a few seconds.

```bash
npm install
npm test
```

::::exercise[Getting started]
The app should run at `https://name.github.io/lorraine-commons/`. Set the base path in `vite.config.js` and check the paths in `dist/index.html` after `npm run build`.

:::solution[Solution]
::code{file="exercises/08-architecture/deployment/solution/{lang}/vite.config.js" lines="25-28"}

The router reads the path with `import.meta.env.BASE_URL` and needs no change of its own.
:::
::::

::::exercise[Going further]
A direct link to `/lorraine-commons/items/6` ends up on the 404 page of GitHub Pages. Write a plugin in `vite.config.js` that copies `index.html` in the output folder to `404.html` after every build. The tests build into another folder than `dist`, so the plugin reads the output folder from the configuration.

:::solution[Solution]
::code{file="exercises/08-architecture/deployment/solution/{lang}/vite.config.js" lines="9-23"}

In `configResolved` the plugin remembers the output folder, even when someone changes it with `--outDir`, and in `closeBundle` it copies the file. Because of `apply: 'build'`, it only runs during the build.
:::
::::

::::exercise[Challenge]
The volunteer wants to see failing tests before a change reaches `main`. Extend the workflow of the exercise project so that it also installs, tests and builds for every pull request to `main`. It may only publish after a push, never for a pull request. A job only runs when its condition `if` holds, and `github.event_name` names the event that started the workflow.

:::solution[Solution]
::code{file="exercises/08-architecture/deployment/solution/{lang}/.github/workflows/deploy.yml"}

The job `deploy` only runs when the event isn't a pull request, so after a push or a manual start. The group `concurrency` now sits on the job `deploy`. At the level of the workflow, a new run for a pull request would otherwise replace a run that waits in the group to publish. This workflow, too, only runs once the project lives in a repository of its own on GitHub and "GitHub Actions" is chosen as the source under "Settings" and "Pages".
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The published app shows a blank page. | `base` is missing or doesn't match the name of the repository. |
| A direct link to a page shows the error page of GitHub Pages. | Ship `404.html` as a copy of `index.html`. |
| An API key sits in a variable starting with `VITE_`. | Everything with `VITE_` ends up readable in the code in the browser. Secrets belong on a server. |
| The workflow publishes although tests fail. | Run `npm test` before the build, and publish in a job that waits for the build. |
| The workflow fails because permissions are missing. | Set `pages: write` and `id-token: write` and choose "GitHub Actions" as the source of Pages. |
| An AI assistant suggests Vue CLI or `vite preview` as the server for publishing. | [Vue CLI](https://cli.vuejs.org/) is in maintenance mode, and `vite preview` isn't a server for production. Build with `vite build` and serve from a host for static sites. |

## Self-check

::::selfcheck
1. Why does a project page on GitHub Pages need a base path?
2. What is `404.html` for, and why is a copy of `index.html` enough?
3. Which file does `vite build --mode demo` read, and which variables make it into the browser?
4. Why does the workflow publish nothing when a test fails?

:::solution[Answers]
1. It lives in a subfolder. Without a base path, the browser looks for the files of the app from the root of the domain.
2. Pages shows it for every unknown address. As a copy of `index.html`, the app starts there, and the router shows the page for the address.
3. `.env.demo` and `.env.demo.local`, plus `.env` and `.env.local`. Only variables that start with `VITE_` make it into the browser.
4. The tests run in the job `build`. If one fails, the job fails, and GitHub skips the job `deploy`, which waits for `build` through `needs`.
:::
::::

:::assignment
While the members try the demo at home, the new volunteer has an AI assistant write code for the team.
:::
