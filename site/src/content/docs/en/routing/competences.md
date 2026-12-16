---
title: Competence grid for part 6
description: What you can do after part 6 and how to check it yourself, plus the state of the app after part 6.
sidebar:
  label: Competence grid
  order: 6
---

Use this grid to judge whether you are ready for part 7. Read each row and solve the check task next to it without looking anything up. If it feels easy, you have reached the goal. If not, the link in the last column takes you to the right place.

| I can … | Check task | Look it up |
|---|---|---|
| set up an app with Vue Router | Set up two routes in a new project and show them with `RouterView`. | [Vue Router](../vue-router/#setting-up-the-router) |
| link pages with `RouterLink` and style active links | Highlight the link to the current page in a navigation with the selector for `aria-current`. | [Vue Router](../vue-router/#links-and-active-links) |
| name routes and link to them by name | Change the path of a named route without touching a link. | [Vue Router](../vue-router/#named-routes) |
| tell history mode from hash mode | Explain why a server can answer with 404 after a reload of `/favorites` and what helps. | [Vue Router](../vue-router/#history-and-hash) |
| define routes with params | Create a route for a thing with its number and link to it by name. | [Params and query](../params-and-query/#routes-with-params) |
| pass params as props | Give a component the number from the address as a number. | [Params and query](../params-and-query/#params-as-props) |
| react to new params in the same component | Explain why `setup` doesn't run again on the change from `/items/1` to `/items/2`. | [Params and query](../params-and-query/#same-component-new-params) |
| read and write the query | Bind a search field to `q` in the query without adding an entry to the history for every letter. | [Params and query](../params-and-query/#the-query) |
| navigate in code | Go to the page of a thing with `router.push` after a form has been sent. | [Params and query](../params-and-query/#navigating-in-code) |
| build child routes and layouts | Build an area with two child pages and a shared heading. | [Nested routes and layouts](../nested-routes/#child-routes) |
| tell active from exactly active links | Explain why the link to the start page of an area is active on all of its pages. | [Nested routes and layouts](../nested-routes/#active-and-exactly-active-links) |
| use named views | Show a second component next to a page in a named `RouterView`. | [Nested routes and layouts](../nested-routes/#named-views) |
| write a global guard with `meta` | Send everyone without a login from flagged routes to the login page. | [Navigation guards](../navigation-guards/#global-guards-with-beforeeach) |
| lead back to the target safely after the login | Explain why the login checks the target from the address. | [Navigation guards](../navigation-guards/#back-to-the-target) |
| warn before someone leaves a page | Ask before someone leaves a half-filled form. | [Navigation guards](../navigation-guards/#warning-before-leaving) |
| name the limits of a guard | Explain why a guard in the browser protects no data. | [Navigation guards](../navigation-guards/#limits-of-a-guard) |
| create a page for unknown addresses | Create a route that catches every unknown address, even across several segments. | [Lazy loading and 404](../lazy-loading-and-404/#a-page-for-unknown-addresses) |
| load routes on demand | Load a page only on its first visit and point out its own file in the build. | [Lazy loading and 404](../lazy-loading-and-404/#loading-routes-on-demand) |
| set the title and the focus after a navigation | After every change, set the title of the tab and the focus on the heading. | [Lazy loading and 404](../lazy-loading-and-404/#title-and-focus-after-navigation) |

For part 7 you mainly need `provide` and `inject`, composables and asynchronous JavaScript from part 1, because there the data comes from the server and the shared state moves into a store.

## Review exercises

These exercises review part 6. Solve them without an editor and without looking anything up before you open the solution.

::::exercise[Justify]
A member opens `/favorites` directly or reloads the page, and the app runs in history mode on GitHub Pages. Without any further precaution, the server answers with 404. Justify why that happens and why a copy of `index.html` named `404.html` helps.

:::solution[Solution]
In history mode, the whole address goes to the server, and there's no file called `favorites` there. Only when `index.html` arrives does the app start, and the router then shows the page for the address. GitHub Pages has no fallback rule, but it delivers `404.html` for unknown addresses if the project has one. If that file is a copy of `index.html`, the app starts there as well, and the router reads the address as usual. Hash mode wouldn't have the problem, because the part after the hash never reaches the server.
:::
::::

::::exercise[Find the error]
A click on "Next thing" doesn't lead to the next thing but to an empty page at `/items`. A link from `/items/1` to `/items/2` does change the address, but the heading stays at the drill. The route is `{ path: '/items/:id', name: 'item', component: ItemView, props: (route) => ({ id: Number(route.params.id) }) }`. Find the two mistakes in `ItemView` and fix them.

```vue
<script setup>
import { useRouter } from 'vue-router'

import { things } from '@/things.js'

const props = defineProps({ id: { type: Number, required: true } })
const router = useRouter()

const thing = things.find((entry) => entry.id === props.id)

function showNext() {
  router.push({ path: '/items', params: { id: props.id + 1 } })
}
</script>

<template>
  <h1>{{ thing.name }}</h1>
  <button type="button" @click="showNext">Next thing</button>
</template>
```

:::solution[Solution]
`thing` looks up the thing once, when the component is created. On the change from `/items/1` to `/items/2`, the router keeps the component and only hands it a new prop, so the copy stays as it was. A target with a `path` ignores `params`, and Vue Router reports in the console that the params are ignored. That's why `push` ends up at `/items`, which has no route.

```js
const thing = computed(() => things.find((entry) => entry.id === props.id))

function showNext() {
  router.push({ name: 'item', params: { id: props.id + 1 } })
}
```

Add the import of `computed` from `vue`. The template can keep writing `thing.name`, because it unwraps the computed value by itself.
:::
::::

::::exercise[Justify]
Since part 6, the running case app keeps the search text, the category and the sort order in the query and no longer in the browser's storage. The number of a thing, on the other hand, is a param in the path. Justify both decisions.

:::solution[Solution]
Whatever is in the address travels with a link, survives a reload, and the back button restores earlier states. That's exactly what Martina Hostettler wanted with the link to all the saws among the tools. The browser's storage, in contrast, holds only one state per browser and can't be sent to anyone. The query suits values that change a page without being a different page. The number of a thing decides which page appears in the first place, so it belongs into the path as a param, `/items/6`, and the route requires it.
:::
::::

::::exercise[Find the error]
At `/team`, only the heading and the navigation of the area appear, and the list of loans is missing. A click on "Returns" makes the heading and the navigation disappear as well, and the console reports `No match found for location`. Find the two mistakes.

```js
const routes = [
  { path: '/', component: CatalogView },
  {
    path: '/team',
    component: TeamLayout,
    children: [
      { path: '', component: TeamLoansView },
      { path: '/returns', component: TeamReturnsView },
    ],
  },
]
```

`TeamLayout.vue`:

```vue
<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <h1>Team at the counter</h1>
  <nav>
    <RouterLink to="/team">Loans</RouterLink>
    <RouterLink to="/team/returns">Returns</RouterLink>
  </nav>
</template>
```

:::solution[Solution]
The layout lacks `<RouterView />` below the navigation. The child route matches, but its component has no place to appear. The child path `/returns` starts with a slash and therefore counts from the root. The returns live at `/returns`, and there's no route for `/team/returns`. The right entry is `{ path: 'returns', component: TeamReturnsView }`, and the layout imports `RouterView` next to `RouterLink`.
:::
::::

::::exercise[Predict]
Where does the app end up in each of the three cases? Each case starts with this router.

```js
const member = ref(null)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'catalog', component: CatalogView },
    { path: '/favorites', name: 'favorites', component: FavoritesView },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      beforeEnter: () => (member.value?.team ? { name: 'team' } : true),
    },
    { path: '/team', name: 'team', component: TeamView, meta: { requiresTeam: true } },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresTeam && !member.value?.team) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})
```

1. Nobody is signed in, and the app shows `/`. The code calls `router.push('/team')`.
2. `member.value` is `{ number: 'M-117', team: true }`, and the app shows `/`. The code calls `router.push('/login')`.
3. The app shows `/login?redirect=/team`. Now M-117 signs in, `member.value` becomes `{ number: 'M-117', team: true }`, and the code calls `router.push({ name: 'login', query: { redirect: '/favorites' } })`.

:::solution[Solution]
1. At `/login?redirect=/team`. `beforeEach` returns a route and redirects, and the `beforeEnter` of the login returns `true`.
2. At `/team`. The `beforeEnter` of the login sends a member with a team account on, and `beforeEach` then lets the navigation through.
3. At `/login?redirect=/favorites`. The route stays the same and only the query changes, and in that case `beforeEnter` doesn't run.
:::
::::

::::exercise[Predict]
The login of the running case app checks the target from the query with the function `target`. What does the program print?

::code{file="examples/06-routing/review/{lang}/redirect-target.mjs" run="false"}

:::solution[Solution]
```text
/team/returns
/items/6?from=mail
/
/
/
/
```

Only the first two values are paths of the app, also with a query. `//example.org/login` does start with a slash, but it's an address without a protocol on another host. An address with `https:` doesn't start with `/`. Two values with the same key arrive as an array, and a missing value is `undefined`, and neither of them is a string.
:::
::::

::::exercise[Complete]
`/items/6` should show the page of the thing. `/items/abc` and every other unknown address should lead to the page "Page not found", even across several segments such as `/association/2026/party`. Fill in the two paths.

```js
const routes = [
  { path: '/', name: 'catalog', component: CatalogView },
  { path: '/items/__________', name: 'item', component: ItemView },
  { path: '__________________', name: 'not-found', component: NotFoundView },
]
```

:::solution[Solution]
```js
  { path: '/items/:id(\\d+)', name: 'item', component: ItemView },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
```

`(\\d+)` makes the param match digits only, and the JavaScript string needs the double backslashes. `(.*)` matches any text, and the asterisk after it makes the param repeatable, so several segments match as well. Where the route stands in the list doesn't matter.
:::
::::

::::exercise[Complete]
On back and forward, a page should return to its old scroll position, and every other page starts at the top. Fill in `scrollBehavior`.

```js
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    ______________________________
  },
})
```

:::solution[Solution]
```js
    return savedPosition ?? { top: 0 }
```

`savedPosition` only exists for back and forward in the history of the browser, otherwise it's `null`. Without `scrollBehavior`, the scroll position would stay where it was when the page changes, because the browser doesn't load a new page.
:::
::::

## The app after part 6

What Martina Hostettler's assignments in this part added up to is in the course repo in the folder `case/06-routing/en`. Vue Router shows the pages for the catalog, the things, the favorites and the association, and search, category and sort order are part of the address. The team at the counter signs in with the member number and records returns in an area of its own, which only loads on demand. Unknown addresses get a page of their own, and after every change the title and the focus are right. The tests in the folder `tests` check the wishes from this part.

```bash
npm install
npm test
```

For the app, start the small server in one terminal and Vite in a second one, as before. The app now fetches the catalog from `/api/items`.

```bash
npm run server
npm run dev
```

If you didn't finish everything in part 6, start part 7 from this state.
