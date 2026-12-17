---
title: Vue Router
description: Defining routes with Vue Router, showing pages with RouterView and linking them with RouterLink, named routes, active links, the kinds of history and the fallback address on the server and on GitHub Pages.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler wants the app to show more than the catalog.

> As a member, I want to find the favorites and the information about the association on pages of their own, so that I can open them directly and send them to another member.

The volunteer adds that the routes written by hand in part 2 grow more awkward with every new page. The acceptance criteria:

1. The catalog, the favorites and the association each get an address of their own without a hash, such as `/favorites`.
2. A navigation in the header leads to all three pages and shows which one is open.
3. An address that someone opens directly or reloads shows the right page.
:::

:::goals
After this chapter you can:

- Set up an app with Vue Router and a list of routes
- Show pages with `RouterView` and link them with `RouterLink`
- Name routes and link to them by name
- Style active links with classes and `aria-current`
- Tell history mode from hash mode
- Explain why the server has to deliver `index.html` for every address in history mode
:::

## Setting up the router

In part 2 you built the routing yourself. The app listened to `hashchange`, split the address with `parseRoute` and used one condition per page to decide what to show. [Vue Router](https://router.vuejs.org/) does this work for you. You describe every route with a path and a component, and the router renders the matching component where `RouterView` stands. `RouterLink` renders an ordinary link, and the router catches its click so that the browser doesn't load the page again.

::playground{dir="examples/06-routing/router-start"}

`createRouter` receives the routes and a history, which decides how the router reads and writes the address. The playground uses `createMemoryHistory`, since its preview has no address bar, and the example prints the address in a paragraph instead. `main.js` installs the router with `use`, and only from then on do the components know `RouterView`, `RouterLink` and `useRoute`.

A create-vue project created with the router option comes with these parts already. The router lives in `src/router/index.js`, the pages in `src/views`.

```js
import { createRouter, createWebHistory } from 'vue-router'

import CatalogView from '@/views/CatalogView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/', component: CatalogView }],
})

export default router
```

## Links and active links

`RouterLink` renders an `a` element with a real `href`. A plain click changes the page without a reload, while opening the link in a new tab with a modifier key still works, since the link carries a proper address. The link to the current route receives the classes `router-link-active` and `router-link-exact-active`. The exactly matching link also gets `aria-current="page"`, and a screen reader announces it as the current page.

::playground{dir="examples/06-routing/active-links"}

A link is [active](https://router.vuejs.org/guide/essentials/active-links.html) when it points to the same route record as the current address and has the same params, whatever the query says. For styling, the selector `[aria-current='page']` is a good choice, because it relies on the same information a screen reader gets. The chapter [Nested routes and layouts](../nested-routes/) shows how active and exactly active links differ.

## Named routes

A route can carry a name. A link with `:to="{ name: 'favorites' }"` looks the route up by that name and builds the address itself, so the links survive any later change of the path.

::playground{dir="examples/06-routing/named-routes"}

In the [next chapter](../params-and-query/), routes take params such as the number of a thing. With a name and the params, the router then assembles the address as well, and no link has to glue strings together like `'/items/' + id`.

## History and hash

Vue Router has [three kinds of history](https://router.vuejs.org/guide/essentials/history-mode.html), and each handles the address in its own way.

| Function | Address | Server | Use |
|---|---|---|---|
| `createWebHistory` | `/favorites` through the browser's History API | has to deliver `index.html` for every unknown address | the recommended mode for apps in the browser |
| `createWebHashHistory` | `/#/favorites`, like the routes from part 2 | needs no setup, because the part after the hash never reaches it | when the server can't be configured, worse for search engines |
| `createMemoryHistory` | in memory only, the address bar stays as it is | isn't involved | tests and the playground |

In history mode, an address that someone opens directly or reloads goes to the server. The server has no file called `favorites` and, left alone, answers with 404. It needs a fallback rule that delivers `index.html` for every unknown address. The app then starts, and the router shows the page that belongs to the address. The Vite development server does this on its own, because its [`appType` option](https://vite.dev/config/shared-options.html#apptype) is set to `spa`.

GitHub Pages has no such rule. For a page that doesn't exist, though, it serves the project's `404.html` if there is one ([GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)). A copy of `index.html` under that name starts the app there as well. [Chapter 8.6](../../architecture/build-and-deployment/) shows how the build and the deployment take care of it.

`createWebHistory(import.meta.env.BASE_URL)` takes its base path from Vite's `base` setting. The base path names the folder on the server where the app lives. An app at the root of a domain has the base path `/`. A project site on GitHub Pages sits in a subfolder named after the repo instead, at an address like `https://name.github.io/lorraine-commons/`, and needs [the base path `/lorraine-commons/`](https://vite.dev/guide/static-deploy.html#github-pages).

The relative path `./` from part 2 stops working in history mode. At `/items/6`, the browser would look for the files of the app below `/items/`. From this part on, the running case app builds with the absolute path `/`, and [chapter 8.6](../../architecture/build-and-deployment/) sets the path for a subfolder when the app is published.

:::deepdive[File-based routing]
Since version 5, Vue Router can generate the routes from the files in a folder. The `VueRouter` plugin from `vue-router/vite` goes into `vite.config.js` ahead of `vue()`, the pages live in `src/pages`, and the generated routes come from `vue-router/auto-routes`.

```js
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'

const router = createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes })
```

The file names decide the paths. `index.vue` stands for the empty path, `[id].vue` for a param and `[...path].vue` for every remaining address, and a file `_parent.vue` in a folder becomes the parent route of the pages next to it ([documentation](https://router.vuejs.org/file-based-routing/file-based-routing.html)). This course writes its routes by hand, so that all of them sit in one file and you see what the router does with each.
:::

## In code

The first question works on the router itself, the others look at the links it creates.

1. Add a third page for the favorites to the first example. Which files do you change or add?
2. In the example with the active links, watch the classes and attributes of the links in the developer tools while you switch pages. Which link carries what?
3. In the same example, add a link to `/favorites?sort=deposit`. Is it active when the favorites are open?
4. In the example with the named routes, change the path of the favorites to `/saved`. What does the address show, and do you have to change a link?

:::solution[Answers]
1. A new file `FavoritesView.vue`, the import and the route `{ path: '/favorites', component: FavoritesView }` in `router.js`, and a third `RouterLink` in `App.vue`. `main.js` stays as it is.
2. Only the link to the open page carries `router-link-active`, `router-link-exact-active` and `aria-current="page"`, and the other links have neither the classes nor the attribute. The link to the catalog loses all of them as soon as you open the favorites, because `/` and `/favorites` are two separate routes.
3. Yes. It gets the same classes and `aria-current="page"` as the link "Favorites", since active links depend on the route and its params and ignore the query.
4. After a click on "Favorites", the address shows `/saved`. No link needs a change, because all of them use the name `favorites`.
:::

## Exercises

In the exercises you build the three pages from the assignment together with their navigation. You'll find the project in the course repo in the folder `exercises/06-routing/router/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Create `src/router/index.js`. The router uses `createWebHistory(import.meta.env.BASE_URL)` and two routes, `/` for `CatalogView` and `/association` for `AssociationView`. Install it in `src/main.js` with `app.use(router)`, and replace the component `CatalogView` in `App.vue` with `RouterView`.

:::solution[Solution]
::code{file="exercises/06-routing/router/solution/{lang}/src/router/index.js" lines="1-9"}

Next come the `routes` with two entries, `{ path: '/', component: CatalogView }` and `{ path: '/association', component: AssociationView }`, and the file ends with `export default router`. The import of `FavoritesView` is only needed at the next level. `src/main.js` ends up looking like the one in a create-vue project.

::code{file="exercises/06-routing/router/solution/{lang}/src/main.js"}
:::
::::

::::exercise[Going further]
Add the route `/favorites` for `FavoritesView`, and in `App.vue` a `<nav>` with a `RouterLink` each to the catalog, the favorites and the association, in this order. The link to the current page stands out in bold.

:::solution[Solution]
::code{file="exercises/06-routing/router/solution/{lang}/src/App.vue" lines="42-46"}

The `routes` gain the entry `{ path: '/favorites', component: FavoritesView }`. In `App.vue`, the header gets a `<nav>` with three links after the name of the association, such as `<RouterLink to="/favorites">Favorites</RouterLink>`. The selector checks `aria-current`, which `RouterLink` sets on the link to the current page by itself.
:::
::::

::::exercise[Challenge]
Name the routes `catalog`, `favorites` and `association`, and use only these names for the links in `App.vue`. In `AssociationView`, add a link "Back to the catalog" that uses the name of the route as well.

:::solution[Solution]
::code{file="exercises/06-routing/router/solution/{lang}/src/router/index.js" lines="10-14"}

::code{file="exercises/06-routing/router/solution/{lang}/src/App.vue" lines="8-12"}

::code{file="exercises/06-routing/router/solution/{lang}/src/views/AssociationView.vue"}

From the name, the router builds the same address `/` that the link held before, so a path only ever changes in one place.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The console reports `injection "Symbol(router)" not found` or `injection "Symbol(route location)" not found`. | `main.js` lacks `app.use(router)`. |
| A page stays empty, and the console reports `No match found for location` with the code `VUE_ROUTER_R0004`. | No route matches the address. Check the path in the list, and expect a route for all unknown addresses in [chapter 6.5](../lazy-loading-and-404/). |
| A link written as `<a href="/favorites">` reloads the whole page. | Use `RouterLink`, which catches the click and changes the page without a reload. |
| After a reload, the server answers with 404. | The server has to deliver `index.html` for unknown paths. On GitHub Pages, a copy named `404.html` does the job. |
| At an address like `/items/6`, the styles and the script of the app are missing. | The base path is relative. In history mode, set `base` to an absolute path. |
| An AI assistant writes `new VueRouter({ mode: 'history' })` or `<router-link tag="li">`. | That's Vue Router 3 for Vue 2. Since version 4, `createRouter` creates the router with `history: createWebHistory()`, and the attribute `tag` is gone. |

## Self-check

::::selfcheck
1. What do `RouterView` and `RouterLink` do?
2. Why should the app link by name rather than by path?
3. How does a screen reader recognize the link to the current page?
4. Why does history mode need help from the server while hash mode doesn't?

:::solution[Answers]
1. `RouterView` shows the component of the current route. `RouterLink` renders a link that lets the router change the page without a reload.
2. Each path then appears only in the list of routes. When it changes, every link stays valid.
3. By the attribute `aria-current="page"`, which `RouterLink` sets on the exactly matching link.
4. In history mode, the whole address goes to the server, which has to answer with `index.html`. The part after the hash never reaches the server.
:::
::::

:::assignment
While trying out the new pages, Martina Hostettler asks whether she can send a member a link to the drill or to all the saws among the tools. For that, the address gets params and a query in the [next chapter](../params-and-query/).
:::
