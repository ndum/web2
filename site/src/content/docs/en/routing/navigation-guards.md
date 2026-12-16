---
title: Navigation guards
description: The navigation flow, global guards with beforeEach and meta, the way back to the target after the login, beforeEnter for a single route and a warning before leaving a form.
sidebar:
  order: 4
---

:::assignment
Martina Hostettler has written down two wishes.

> As a volunteer at the counter, I want to sign in, so that only the team sees the area for loans and returns.

> As a member, I want a warning before I leave a half-filled form, so that my input doesn't get lost.

The acceptance criteria:

1. Anyone who opens a team page without being signed in with a team account lands on the login page.
2. After signing in, the app leads on to the page the person wanted to open.
3. Anyone about to leave a page with a half-filled form gets asked first and can stay.
:::

:::goals
After this chapter you can

- describe the flow of a navigation with its guards,
- write a global guard with `beforeEach` and fields in `meta`,
- lead back to the original target after the login and accept only targets inside the app,
- write a guard for a single route with `beforeEnter`,
- ask before someone leaves a page with `onBeforeRouteLeave`,
- explain why a guard in the browser protects no data.
:::

## The navigation flow

Between the click on a link and the new page, the router asks a series of functions whether the navigation may continue. These functions are called navigation guards. The figure shows the steps this course needs, and the [complete order](https://router.vuejs.org/guide/advanced/navigation-guards.html#the-full-navigation-resolution-flow) is in the Vue Router documentation.

![The navigation flow. A sequence from top to bottom in two bands. A navigation starts with a RouterLink or router.push. In the band of the guards, onBeforeRouteLeave runs in the page being left, beforeEach for every navigation, beforeEnter only when a route is entered, the components are loaded and beforeResolve runs. In the second band the navigation is confirmed, afterEach runs and the DOM shows the new page. On the right, arrows lead from a bracket around the guards to two cards. Every guard can cancel the navigation with false or redirect it with a route.](../../../../assets/figures/en/p6c4-guard-flow.svg)

A guard receives the target `to` and the route it comes from, `from`. Its return value decides how the navigation goes on.

| Return value | Effect |
|---|---|
| nothing or `true` | The navigation goes on. |
| `false` | The navigation is canceled, and the current page stays. |
| a route, such as `{ name: 'login' }` or `'/login'` | The router cancels and starts a new navigation to that route. |

A guard may also be an `async` function, in which case the router waits for its result. Older examples use a third argument called `next`. Since Vue Router 5.0.3, the console reports `next` as deprecated and suggests returning the value instead.

## Global guards with beforeEach

`router.beforeEach` runs before every navigation. Rather than keeping a list of paths, the guard checks a field in `meta` that the route itself carries. `to.meta` [merges the fields of all matching routes](https://router.vuejs.org/guide/advanced/meta.html), from the parent down to the child, so a flag on `/team` covers `/team/returns` too.

::playground{dir="examples/06-routing/team-guard"}

Without a login, a click on "Team" leads to `/login?redirect=/team`. The guard puts the target into the query as `redirect`, which tells the login page where to go next.

## The login as a stand-in

Checking a login is a job for a server, and the server only arrives in part 7. Until then, the running case app has a stand-in in `src/auth.js`. It knows two members, Martina Hostettler with the number M-117 and a team account, and member M-204 without one. Signing in takes nothing but the member number, and the code holds no passwords. The module keeps the state itself, so the login is gone after a reload.

## Limits of a guard

A guard in the browser protects no data. It keeps members from landing on pages that aren't meant for them by accident, but anyone who changes the code in the browser gets past it. Access control only works in code on a server that an attacker can't modify ([OWASP Top 10:2025](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/)). The team's data therefore needs the protection of the server.

## Back to the target

After the login, the page reads the target from `route.query.redirect` and goes there with `router.replace`, since the login doesn't deserve a step of its own in the history. The value comes from the address, though, and anyone can build an address and pass it around. The [OWASP cheat sheet on redirects](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) recommends accepting only addresses of your own site as such return targets. The login page therefore checks that the target starts with a single `/` and goes to the catalog otherwise.

## Guards for a single route

A guard that concerns only one route goes into that route as `beforeEnter`. It [only runs when someone enters the route](https://router.vuejs.org/guide/advanced/navigation-guards.html#per-route-guard), and when nothing but the params, the query or the hash change, it stays silent.

::playground{dir="examples/06-routing/before-enter"}

Once you're signed in, "Sign in" takes you straight to the team area. A guard that affects a single route reads more clearly as `beforeEnter` than as one more condition in `beforeEach`, while a guard that checks many routes is better served by `beforeEach` with `meta`.

## Warning before leaving

`onBeforeRouteLeave` runs before someone leaves the page its component is on. It [works in any component](https://router.vuejs.org/guide/advanced/composition-api.html#navigation-guards) rendered inside a `RouterView`, however deeply nested, which in the running case app means the reservation form.

::playground{dir="examples/06-routing/leave-guard"}

If the field holds text when you try to leave, `window.confirm` asks whether you really want to go. "Cancel" makes the guard return `false`, which cancels the navigation and keeps the page open. Reloading and closing the tab are no route changes, though. The browser's `beforeunload` event covers them, and this course doesn't use it any further.

## In code

Each question changes what a guard returns or follows where its return value leads. The table above helps with the predictions.

1. In the first example, click "Team" without signing in. Which address does the paragraph show, and what does the login page say?
2. Let the guard return `false` instead of the route. What happens now when you click "Team"?
3. In the example with `beforeEnter`, sign in, go back to the catalog and click "Sign in". Which page appears, and why?
4. In the example with the form, write a note and click "Catalog". Answer once with "Cancel" and once with "OK". Which address does the paragraph show after each answer?

:::solution[Answers]
1. The paragraph shows `/login?redirect=/team`, and the login page says "Afterwards you go on to /team". The guard redirected to the login and put the target into the query.
2. Nothing happens. The address stays `/` and the catalog stays open, since `false` cancels the navigation without starting a new one.
3. The team area at `/team`. The `beforeEnter` of the login sees a signed-in member and redirects right away.
4. After "Cancel", the address stays `/items/6`, because the guard returns `false`. After "OK", the paragraph shows `/`, since the guard returns nothing and the navigation goes on.
:::

## Exercises

In the exercises you protect the team area, lead back to the target after signing in and warn before someone leaves a form. You'll find the project in the course repo in the folder `exercises/06-routing/guards/en`. The stand-in for the login is already in `src/auth.js`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Protect the team area with a global guard in `src/router/index.js`. Anyone who isn't signed in with a team account and tries to open a route with `meta.requiresTeam` ends up on the route `login`, with the target kept in the query as `redirect`.

:::solution[Solution]
::code{file="exercises/06-routing/guards/solution/{lang}/src/router/index.js" lines="19-25"}

`currentMember` comes from `src/auth.js`. The question mark in `currentMember.value?.team` takes care of the case where nobody is signed in and the value is `null`.
:::
::::

::::exercise[Going further]
After the login, `LoginView` goes on to the address from `redirect`, or to the catalog when `redirect` is missing. Only paths inside the app count, meaning values that start with a single `/`.

:::solution[Solution]
::code{file="exercises/06-routing/guards/solution/{lang}/src/views/LoginView.vue" lines="12-24"}

`typeof redirect === 'string'` rules out a missing value as well as a query with two values, which arrives as an array. `startsWith('//')` catches an address without a protocol that points to another host.
:::
::::

::::exercise[Challenge]
Warn before someone leaves a thing's page while its form holds any input. Ask with `window.confirm`, and stay on the page if the answer is "Cancel".

:::solution[Solution]
::code{file="exercises/06-routing/guards/solution/{lang}/src/views/ItemView.vue" lines="13-21"}

`dirty` checks all fields at once. After the form is sent, `Object.assign` clears it, and the warning stays away. The tests replace `window.confirm` with `vi.stubGlobal` and supply the answer themselves, while the browser shows the real dialog.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| The console reports `Detected a possibly infinite redirection in a navigation guard`. | The guard redirects the login page itself as well. Only redirect routes with `meta.requiresTeam`, and return nothing otherwise. |
| `next` gets called twice or not at all, and the navigation hangs. | Return a value instead of calling `next`, either `false`, a route or nothing. |
| After the login you end up at `/` instead of the page you wanted. | Pass the target along as `redirect` in the query and read it after the login. |
| The warning doesn't appear on a reload or when the tab closes. | Neither is a change of route. The browser's `beforeunload` event covers them. |
| An AI assistant protects the team's data with nothing but a guard. | A guard steers members and protects nothing. The server checks access, as part 7 shows. |

## Self-check

::::selfcheck
1. What can a guard return, and what does each value do?
2. Why does the guard check a field in `meta` instead of a list of paths?
3. Why does the login check the target from the address?
4. Why doesn't a guard in the browser protect any data?

:::solution[Answers]
1. Nothing or `true` lets the navigation go on, `false` cancels it, and a route redirects to a new navigation.
2. The flag sits on the route itself and also covers its child routes, so a new team page needs no change in the guard.
3. Anyone can build an address with a target and send it around. Only paths of the app are safe targets.
4. The code runs in the browser of the very person who wants to get around it. Only code on a server can check access reliably.
:::
::::

:::assignment
Finally, the volunteer checks what comes over the network on the first load. Every member loads the code of the team area, and a wrong address shows an empty page.
:::
