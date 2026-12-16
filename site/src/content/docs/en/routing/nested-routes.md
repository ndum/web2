---
title: Nested routes and layouts
description: Child routes with children, a layout with a RouterView of its own, the empty child route as the start page of an area, active and exactly active links, and named views.
sidebar:
  order: 3
---

:::assignment
The team at the counter needs an area of its own in the app.

> As a volunteer at the counter, I want to find the loans and the returns under one shared address, so that I can switch between them quickly.

The acceptance criteria:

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

A route can have child routes. They're listed in `children`, and their paths continue the path of the parent, so `returns` under `/team` becomes `/team/returns`. The parent's component appears in the `RouterView` of `App`, and the child's component appears in a second `RouterView` inside the parent component.

::playground{dir="examples/06-routing/nested-routes"}

The child route with the empty path `''` belongs to the address `/team` itself and serves as the start page of the area. Without it, `/team` would show nothing but the heading and an empty space. A child path that starts with `/` [counts from the root](https://router.vuejs.org/guide/essentials/nested-routes.html), so child paths are written without a leading slash.

## Layouts

The parent component of an area is its layout. `TeamLayout` holds the heading and the navigation that all team pages share, plus a `RouterView` for whichever page is open. When someone switches from the loans to the returns, the layout stays in place and only its content changes.

![The routes of the running case app. A tree with App and its RouterView at the top. Below it hang the routes / with CatalogView, /items/\:id with ItemView, /favorites with FavoritesView, /association with AssociationView, /login with LoginView, the catch-all route with NotFoundView and /team with TeamLayout. TeamLayout has a RouterView of its own with the child routes for loans and returns. The card of /team carries the tag "team only", the three cards of the team are dashed because they load on demand, and next to the catch-all route it says that it catches every other address.](../../../../assets/figures/en/p6c3-route-tree.svg)

The figure shows every route of the running case app after this part. The dashed cards load only when needed, and the team area requires a login. [Chapters 6.4](../navigation-guards/) and [6.5](../lazy-loading-and-404/) cover both.

## Active and exactly active links

Vue Router knows two degrees to which a link can match the current route.

| Class or attribute | A link gets it when … | In the example, on the returns |
|---|---|---|
| `router-link-active` | the current route is its route or lies below it | "Team" in the header, "Loans" and "Returns" |
| `router-link-exact-active` | the current route is exactly its route | only "Returns" |
| `aria-current="page"` | it's exactly active | only "Returns" |

"Loans" points to the empty child route, which makes it active on every page of the area. The navigation in the header styles `router-link-active`, so that "Team" stays highlighted throughout the area. The navigation inside the area styles `router-link-exact-active` instead, or "Loans" would stay highlighted on the returns as well.

## Named views

A page can offer more than one place for components, for example a column next to the content. A `RouterView` with a name is such a second place. A route fills it through `components` instead of `component`, an object that maps each name to a component and uses `default` for the `RouterView` without a name.

::playground{dir="examples/06-routing/named-views"}

In the catalog, the column stays empty, because its route has nothing to put there. Named views pay off when several routes fill the same page with different parts. The running case app needs none, but the challenge puts them to work once.

## Data for routed pages

Up to part 5, `App` passed its data to the pages as props. Now `RouterView` renders the pages, and `App` has no props to pass. In the running case app, `App` instead provides the catalog, the favorites and the signed-in member with `provide`, the way [chapter 4.5](../../components/provide-and-inject/) handled the member.

::code{file="case/06-routing/{lang}/src/App.vue" lines="34-43"}

Each page takes what it needs with `inject`. The page for returns, for example, gets the catalog and the function that marks a thing as available through `const { items, markReturned } = inject(catalogKey)`. Since `App` hands the list out wrapped in `readonly`, no page can change the catalog except through `markReturned`. Until part 7, a return only exists in the browser where it was recorded. After that it goes to the association's server, and Pinia holds the shared state.

## In code

Three questions work with the example of the child routes, the fourth with the named views. Each time, keep track of which `RouterView` shows what.

1. In the example with the child routes, open the returns. Which links are bold, which are underlined, and why?
2. Remove `RouterView` from `TeamLayout`. What does `/team` show now?
3. Write the path of the returns as `/returns` and adjust the link in the layout. At which address do the returns appear, and does the layout still appear?
4. In the example with the named views, open the catalog and the team in turn. What happens to the column?

:::solution[Answers]
1. "Team" in the header is bold, because the returns lie below `/team` and the header styles `router-link-active`. Only "Returns" is underlined, as the exactly active link. "Loans" carries `router-link-active` too, but the layout styles nothing except `router-link-exact-active`.
2. Only the heading and the navigation of the area, without the list of loans. The child route still matches, but its component has nowhere to appear.
3. At `/returns`, and the layout still appears above them, since the route is still a child of `/team`. The address `/team/returns` no longer matches any route, and the console reports `No match found for location`.
4. On the team page, the hints appear in the column, and back on the catalog they disappear, because only the route `/team` has a component for `aside`.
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

In `src/router/index.js`, the route `/team` gets the component `TeamLayout` and `children: [{ path: '', name: 'team-loans', component: TeamLoansView }]`. `TeamLayout` consists of the heading with `<RouterView />` below it, and that's where `TeamLoansView` appears.
:::
::::

::::exercise[Going further]
Add the child route `returns` with the name `team-returns` for `TeamReturnsView`, and in the layout a `<nav class="team-nav">` with links to "Loans" and "Returns". The link to the open page of the area is bold.

:::solution[Solution]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/views/TeamLayout.vue"}

`children` gains the entry `{ path: 'returns', name: 'team-returns', component: TeamReturnsView }`. The selector checks `aria-current`, which only the exactly active link has. Styling `router-link-active` would keep the link to the loans bold on the returns as well, because it points to the empty child route.
:::
::::

::::exercise[Challenge]
`TeamHints` should appear in a column of its own next to every team page, but not next to the catalog. Add a `RouterView` named `aside` to `App.vue`, and give the route `/team` the hints as a second component.

:::solution[Solution]
::code{file="exercises/06-routing/nested-routes/solution/{lang}/src/App.vue" lines="13-19"}

In the route, `components: { default: TeamLayout, aside: TeamHints }` takes the place of the single component. The child routes inherit the column, since it belongs to their parent. The catalog's route has no component for `aside`, so the named `RouterView` stays empty there.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A child route shows nothing but the layout. | The layout lacks `<RouterView />`. |
| At `/team`, the space for the page stays empty. | Add a child route with the empty path `''` as the start page of the area. |
| A child page lands at `/returns` instead of `/team/returns`. | Write the child path without a leading `/`, which would make it count from the root. |
| The link to the start page of the area stays highlighted on every page. | Style `router-link-exact-active` or `aria-current` in the navigation of the area. |
| An AI assistant switches the pages of the area with `v-if` and a variable. | Child routes give every page an address of its own that people can share and reload. |

## Self-check

::::selfcheck
1. Where does the component of a child route appear?
2. What is a child route with an empty path for?
3. How do `router-link-active` and `router-link-exact-active` differ?
4. Where do the routed pages of the running case app get their data from?

:::solution[Answers]
1. In the `RouterView` of the parent component, which means in the layout of the area.
2. It shows the start page of the area at the address of the parent route itself.
3. A link is also active when the current route lies below its route. Exactly active is only the link to the current page, and only that link gets `aria-current="page"`.
4. `App` provides the catalog, the favorites and the member with `provide`, and each page takes them with `inject`.
:::
::::

:::assignment
Martina Hostettler reports two problems. Any member can open the new area, and a member lost a half-filled form by clicking a link.
:::
