---
title: Lazy loading and 404
description: A route for unknown addresses, params with regular expressions, loading routes on demand, the scroll position and the title and focus after every navigation.
sidebar:
  order: 5
---

:::assignment
On the first load, the volunteer has spotted two problems. Testing with the keyboard turns up a third one. The tab shows the same title on every page, and after a click on a link the focus stays in the header, so a screen reader never announces the change of page. Martina Hostettler turns all three into an assignment.

> As a member, I want a hint and a way back when I open a wrong address, so that I'm not left staring at an empty page.

The acceptance criteria:

1. An address without a page shows "Page not found" with a link to the catalog.
2. The code for the team area loads only when someone opens the area.
3. After every change of page, the title of the tab is right, and the focus sits on the heading of the new page.
:::

:::goals
After this chapter you can

- define a route for all unknown addresses,
- restrict a param with a regular expression,
- load routes on demand and spot the result in the build,
- control the scroll position with `scrollBehavior`,
- set the title and the focus after a navigation.
:::

## A page for unknown addresses

If no route matches an address, `RouterView` stays empty, and Vue Router logs `No match found for location` with the code `VUE_ROUTER_R0004` to the console. Such addresses are caught by a route whose param has a [regular expression of its own](https://router.vuejs.org/guide/essentials/dynamic-matching.html#catch-all-404-not-found-route), and the usual path for it is `/:pathMatch(.*)*`.

::playground{dir="examples/06-routing/not-found"}

`(.*)` matches any text, across several segments of the address if need be. The asterisk after it makes the param optional and repeatable, so `route.params.pathMatch` holds the segments as an array, `["club-night", "2026"]` for `/club-night/2026`. The route can stand anywhere in the list, because [the order of the routes doesn't matter](https://router.vuejs.org/guide/essentials/route-matching-syntax.html).

The same mechanism narrows down a param. `/items/:id(\\d+)` matches digits only, which sends `/items/abc` to the page for unknown addresses. The path sits in a JavaScript string, hence the double backslashes. A number without a matching thing is a different case, and only the page itself can detect it, since the router doesn't know the list of things.

## Loading routes on demand

An `import` at the top of a file loads a component when the app starts. When a route uses a function with `import()` instead, the router loads the component on the first visit and keeps it from then on. Vue Router [recommends this for all routes](https://router.vuejs.org/guide/advanced/lazy-loading.html).

```js
{
  path: '/team',
  // The code of the team area loads only when someone opens it
  component: () => import('@/views/TeamView.vue'),
},
```

The build gives every component loaded this way a file of its own. In the exercise project, `npm run build` then lists an extra line for the team area, shortened roughly to this.

```text
dist/index.html                    0.40 kB
dist/assets/index-tJDboEPA.css     1.02 kB
dist/assets/TeamView-toIM6wF9.js   0.27 kB
dist/assets/index-Di6fJri9.js     95.09 kB
```

Your file names will carry other characters after the hyphen, and the sizes will differ. In the Network tab of the developer tools, the file appears only when you open the area. The playground loads all files of an example at once and hides this difference. The running case app loads the team area on demand, while its other pages are small and nearly all of them belong to the first visit anyway.

## The scroll position

When the page changes, the scroll position stays where it was, because the browser loads no new page. The router option `scrollBehavior` decides where the view goes after a navigation.

::playground{dir="examples/06-routing/scroll-behavior"}

In the example, a thing's page starts at the top, even if you clicked far down in the list. `savedPosition` [only exists for back and forward](https://router.vuejs.org/guide/advanced/scroll-behavior.html) in the browser's history, and in that case a page returns to its old spot, while every other page starts at the top. The playground's memory history keeps no positions, so try the back button with a saved position in the running case app.

## Title and focus after navigation

`router.afterEach` runs after every navigation, too late to stop it. The app uses it to set the title of the tab from a `title` field in `meta`. The third argument, `failure`, reports a navigation that was canceled or led to the page that's already open, and then the app leaves everything as it is.

::playground{dir="examples/06-routing/title-and-focus"}

In an SPA, the browser never loads a new page, so a screen reader doesn't notice a change on its own. In a [user study by Gatsby](https://v2.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing) with people with disabilities, moving the focus to the heading of the new page worked best. The heading gets `tabindex="-1"` for that, which lets it take the focus without becoming a stop for the Tab key. `afterEach` runs before Vue renders the new page, so the focus is set after `await nextTick()`. On the first load, `from` is `START_LOCATION`, and the focus stays wherever the browser put it.

Before moving the focus, the running case app checks whether the new page has already placed it somewhere in `main`. The catalog does so with its search field from [chapter 5.3](../../reactivity/lifecycle/) and keeps it there. A thing's page sets its own title, because only that page knows the thing's name. [Chapter 8.5](../../architecture/accessibility/) returns to further techniques, such as a link that skips the navigation and the focus on the card after the back button.

## In code

Each question removes something from an example that this chapter introduced, from the route for unknown addresses to `nextTick`. First work out what happens without that piece.

1. In the first example, remove the route for unknown addresses and click "An old link". What does the console report, and what does the page show?
2. In the same example, change the link to `/club-night`. What does `pathMatch` contain now?
3. In the example with the long list, scroll down and open a thing. Then remove `scrollBehavior` and do it again. Where does the thing's page start?
4. In the example on title and focus, remove the line with `await nextTick()`. Where is the focus after a change of page?

:::solution[Answers]
1. The console reports `No match found for location` with the code `VUE_ROUTER_R0004`, and the page stays empty below the address, because no route matches.
2. The array `["club-night"]` with a single segment.
3. With `scrollBehavior`, it starts at the top. Without it, the scroll position of the list stays, and the page starts further down, since the browser doesn't reload on the change.
4. On no element of the page at all, `document.activeElement` is `body` afterwards. Without `nextTick`, the code still finds the heading of the old page, which disappears a moment later and takes the focus with it. The title is right anyway, because it doesn't depend on the DOM.
:::

## Exercises

In the exercises you implement the three points of the assignment, from the page for unknown addresses to the focus. You'll find the project in the course repo in the folder `exercises/06-routing/lazy-404/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Add a route for all unknown addresses with the name `not-found`. It shows `NotFoundView` and carries the title "Page not found" in its `meta` field. Afterwards, `/items/abc` ends up there as well.

:::solution[Solution]
::code{file="exercises/06-routing/lazy-404/solution/{lang}/src/router/index.js" lines="26-27"}

The route for a thing already has `(\\d+)` and matches digits only, which leaves the route for unknown addresses as the only match for `/items/abc`.
:::
::::

::::exercise[Going further]
Load `TeamView` only when someone opens the area. Then check with `npm run build` whether the area gets a file of its own.

:::solution[Solution]
::code{file="exercises/06-routing/lazy-404/solution/{lang}/src/router/index.js" lines="19-25"}

The `import` of `TeamView` at the top of the file has to go, or the component would end up in the first bundle despite the function. After the first visit, the router replaces the function with the loaded component.
:::
::::

::::exercise[Challenge]
After every navigation, set the title of the tab to the title from `meta` followed by ` · Lorraine Commons`. Also put the focus on the `h1` heading of the new page, except on the first load. The headings need `tabindex="-1"` for this.

:::solution[Solution]
::code{file="exercises/06-routing/lazy-404/solution/{lang}/src/router/index.js" lines="31-41"}

`START_LOCATION` comes from `vue-router`, and `nextTick` from `vue`. Every page now writes its heading as `<h1 tabindex="-1">`.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A route loads its component with `defineAsyncComponent`. | A route takes a plain function with `import()`, never an async component. |
| After a change of page, the focus lands nowhere. | The heading needs `tabindex="-1"`, and the code that sets the focus waits for the new page with `nextTick`. |
| After the back button, the list sits at the top instead of its old spot. | `scrollBehavior` returns `savedPosition` when there is one. |
| A thing's page starts far down, where the list was. | `scrollBehavior` returns `{ top: 0 }` for new pages. |
| Despite `() => import(...)`, the build creates no file of its own for the team area. | An `import` of the same component at the top of the file pulls it into the first bundle. Remove that import. |
| An AI assistant writes `path: '*'` from Vue Router 3 for unknown addresses, and Vue Router reports `Catch all routes ("*") must now be defined using a param with a custom regexp.` | Since Vue Router 4, the route for all unknown addresses is `/:pathMatch(.*)*`. |

## Self-check

::::selfcheck
1. What does `route.params.pathMatch` contain for the address `/club-night/2026`?
2. What changes in the build when a route loads its component with `import()`?
3. When does `scrollBehavior` receive a saved position?
4. Why does the app set the focus after a navigation but not on the first load?

:::solution[Answers]
1. The array `["club-night", "2026"]`, with one entry for each segment of the address.
2. Vite puts the component into a file of its own, which the browser loads only on the first visit to the route.
3. Only for back and forward in the browser.
4. On the first load, the browser starts at the top of the new page, as it does on any website. A change inside the SPA loads no page, and without the focus a screen reader misses the change.
:::
::::

:::assignment
The data of the app still lives in the browser. Only someone working in the same browser sees a return at the counter, and only until the next reload, so part 7 fetches the data from the association's server. Before that, check with the [competence grid](../competences/) whether you're ready for part 7.
:::
