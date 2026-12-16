---
title: Nested routes and layouts
description: Child routes with children, a layout with a RouterView of its own, the empty child route as the start page of an area, active and exactly active links and named views.
sidebar:
  order: 3
---

:::assignment
The team at the counter needs an area of its own in the app.

> As a volunteer at the counter, I want to find the loans and the returns under a shared address, so that I can switch between the two quickly.

The acceptance criteria are:

1. `/team` lists the things that are on loan, with the next return first.
2. At `/team/returns`, the team records a return, and the catalog then shows the thing as available.
3. Both pages share a heading and a navigation that shows where you are.
:::

:::goals
After this chapter you can

- define child routes with `children`,
- build a layout with a `RouterView` of its own,
- use a child route with an empty path as the start page of an area,
- tell active links from exactly active links,
- spread several components over one route with named views.
:::

## Child routes

A route can have child routes. They go into `children`, and their paths are appended to the path of the parent route, so `returns` under `/team` becomes `/team/returns`. The component of the parent route appears in the `RouterView` of `App`. The component of the child route appears in a second `RouterView` inside the parent component.

::playground{dir="examples/06-routing/nested-routes"}

The child route with the empty path `''` belongs to the address `/team` itself and is the start page of the area. Without it, `/team` would only show the heading and an empty space. A child path that starts with `/` [counts from the root](https://router.vuejs.org/guide/essentials/nested-routes.html), which is why child paths have no leading slash.

## Layouts

The parent component of an area is its layout. `TeamLayout` has the heading and the navigation that all pages of the team share, plus a `RouterView` for the page that's currently open. When someone switches from the loans to the returns, the layout stays in place, and only the content inside it changes.

![The routes of the running case app. A tree with App and its RouterView at the top. Below it hang the routes / with CatalogView, /items/\:id with ItemView, /favorites with FavoritesView, /association with AssociationView, /login with LoginView, the catch-all route with NotFoundView and /team with TeamLayout. TeamLayout has a RouterView of its own with the child routes for loans and returns. The card of /team carries the tag "team only", the three cards of the team are dashed because they load on demand, and next to the catch-all route it says that it catches every other address.](../../../../assets/figures/en/p6c3-route-tree.svg)

The figure shows all routes of the running case app after this part. The dashed cards only load on demand, and the team area needs a login. Both come in the next two chapters.

## Active and exactly active links

Vue Router distinguishes two levels at which a link matches the current route.

| Class or attribute | A link gets it when … | In the example, on the returns |
|---|---|---|
| `router-link-active` | the current route is its route or lies below it | "Team" in the header, "Loans" and "Returns" |
| `router-link-exact-active` | the current route is exactly its route | only "Returns" |
| `aria-current="page"` | it's exactly active | only "Returns" |

"Loans" points to the empty child route and therefore counts as active on all pages of the area. The navigation in the header styles `router-link-active`, so "Team" stays highlighted across the whole area. The navigation of the area styles `router-link-exact-active` instead, otherwise "Loans" would stay highlighted on the returns as well.

## Named views

A page can have more than one place for components, such as a column next to the content. A `RouterView` with a name is such a second place. A route fills it with `components` instead of `component`, an object with a component for each name and `default` for the `RouterView` without a name.

::playground{dir="examples/06-routing/named-views"}

In the catalog, the column stays empty, because its route has nothing for it. Named views pay off when several routes fill the same page with different parts. The running case app doesn't need any, but the challenge shows them in use once.

## Data for the pages of the router

Up to part 5, `App` passed the pages their data as props. Now `RouterView` renders the pages, and `App` no longer passes them any props. In the running case app, `App` therefore provides the catalog, the favorites and the signed-in member with `provide`, like the member in chapter 4.5.

::code{file="case/06-routing/{lang}/src/App.vue" lines="34-43"}

Every page takes what it needs with `inject`. The page for returns, for example, reads the catalog and the function that marks a thing as available with `const { items, markReturned } = inject(catalogKey)`. Since `App` hands out the list with `readonly`, no page can change the catalog without going through `markReturned`. Until part 7, a return only holds in your own browser. Then it goes to the server of the association, and Pinia holds the shared state.

## In code

Three questions work with the example of the child routes, the fourth with the named views. In each case, keep track of which `RouterView` shows what.

1. In the example with the child routes, open the returns. Which links are bold, which are underlined, and why?
2. Remove `RouterView` from `TeamLayout`. What does `/team` show now?
3. Write the path of the returns as `/returns` and adjust the link in the layout. At which address do the returns appear, and does the layout still appear?
4. In the example with the named views, open the catalog and the team in turn. What happens to the column?

:::solution[Answers]
1. "Team" in the header is bold, because the returns lie below `/team` and the header styles `router-link-active`. Only "Returns" is underlined, the exactly active link. "Loans" carries `router-link-active` as well, but the layout only styles `router-link-exact-active`.
2. Only the heading and the navigation of the area, the list of loans is missing. The child route still matches, but its component has no place to appear anymore.
3. At `/returns`, and the layout still appears above them, because the route remains a child of `/team`. The address `/team/returns`, on the other hand, no longer finds a route, and the console reports `No match found for location`.
4. For the team, the hints appear in the column, and for the catalog they disappear again, because only the route `/team` has a component for `aside`.
:::

## Exercises

In the exercises you build the team area with its layout, two child pages and a column for hints. You'll find the project in the course repo in the folder `exercises/06-routing/nested-routes/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Turn the flat page `TeamView` into the layout `TeamLayout` with the heading "Team at the counter" and a `RouterView`. Move the list of loans and its heading into `TeamLoansView`. In `src/router/index.js`, `/team` gets the layout as its component and a child route with an empty path and the name `team-loans`.

:::solution[Solution]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/views/TeamLoansView.vue"}

In `src/router/index.js`, the route `/team` gets the component `TeamLayout` and `children: [{ path: '', name: 'team-loans', component: TeamLoansView }]`. `TeamLayout` consists of the heading with `<RouterView />` below it, and that's where it shows `TeamLoansView`.
:::
::::

::::exercise[Going further]
Add the child route `returns` with the name `team-returns` for `TeamReturnsView`, and a navigation `<nav class="team-nav">` in the layout with links to "Loans" and "Returns". The link to the current page of the area is bold.

:::solution[Solution]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/views/TeamLayout.vue"}

`children` gets the entry `{ path: 'returns', name: 'team-returns', component: TeamReturnsView }`. The selector checks `aria-current`, which only the exactly active link has. With `router-link-active`, the link to the loans would be bold on the returns as well, because it points to the empty child route.
:::
::::

::::exercise[Challenge]
`TeamHints` should sit in a column of its own next to all pages of the team, but not next to the catalog. Add a `RouterView` named `aside` to `App.vue`, and give the route `/team` the hints as a second component.

:::solution[Solution]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/App.vue" lines="13-19"}

In the route, `components: { default: TeamLayout, aside: TeamHints }` replaces the single component. The child routes inherit the column, because it belongs to the parent route. The route of the catalog has no component for `aside`, and the named `RouterView` stays empty there.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A child route only shows the layout. | The layout is missing `<RouterView />`. |
| At `/team`, the place for the page stays empty. | A child route with the empty path `''` shows the start page of the area. |
| A child page sits at `/returns` instead of `/team/returns`. | Write the child path without a leading `/`, otherwise it counts from the root. |
| The link to the start page of the area stays highlighted on every page. | Style `router-link-exact-active` or `aria-current` in the navigation of the area. |
| An AI assistant switches the pages of the area with `v-if` and a variable. | With child routes, every page has an address of its own that people can share and reload. |

## Self-check

::::selfcheck
1. Where does the component of a child route appear?
2. What is a child route with an empty path for?
3. How do `router-link-active` and `router-link-exact-active` differ?
4. Where do the pages of the router in the running case app get their data from?

:::solution[Answers]
1. In the `RouterView` of the parent component, which is the layout of the area.
2. It shows the start page of the area at the address of the parent route itself.
3. A link is also active when the current route lies below its route. Only the link to the current page is exactly active, and only that link gets `aria-current="page"`.
4. `App` provides the catalog, the favorites and the member with `provide`, and every page takes them with `inject`.
:::
::::

:::assignment
Martina Hostettler reports two problems. Any member can open the new area, and a member lost a half-filled form by clicking a link.
:::
