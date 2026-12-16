---
title: Persistence
description: localStorage and sessionStorage, values as JSON, favorites in several tabs with the storage event, a draft per tab, what never belongs in the browser's storage, and the login that lasts one session.
sidebar:
  order: 4
---

:::assignment
Three pieces of feedback reach Martina Hostettler.

> As a member, I want to see my favorites in every tab, so that I don't have to think about where I marked them.

> As a volunteer at the counter, I want to stay signed in after a reload, but not overnight, so that nobody works with my login the next day.

> As a member, I want to find a request I started when I quickly check the catalog, so that I don't have to enter everything again.

The acceptance criteria are:

1. Favorites survive a reload and are the same in every tab.
2. The login survives a reload and ends when the browser closes.
3. A request someone started stays in its tab, even after a reload.
:::

:::goals
After this chapter you can

- tell `localStorage` from `sessionStorage` and store values as JSON,
- connect a store to the browser's storage,
- keep several tabs in step with the `storage` event,
- explain what never belongs in the browser's storage,
- ask the server about a login after a reload.
:::

## Storage in the browser

A store lives in the memory of the page and is empty after a reload. For values that should last longer, the browser has the [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API) with two storage areas that differ in reach and lifetime.

| Storage | Applies to | Lasts until |
|---|---|---|
| `localStorage` | all tabs of an origin | someone deletes it, it even survives closing the browser |
| `sessionStorage` | a single tab | the tab closes, it survives a reload |

Both only store text, so lists and objects go in with `JSON.stringify` and come back out with `JSON.parse`.

Chapter 5.2 stored the search text in `localStorage`, and chapter 5.4 built the composable `useLocalStorage` for it. Since part 6 the filter lives in the address, and the favorites stay in the browser's storage.

## Favorites in localStorage

When it is created, a setup store reads what the storage holds and writes every change back. Because an entry can be broken or come from another version of the app, it checks that a list comes out.

::playground{dir="examples/07-state/local-storage"}

The running case app uses the composable `useLocalStorage` from chapter 5.4 inside the store. In this part, it also follows changes from other tabs. A setup store [can use almost any composable](https://pinia.vuejs.org/cookbook/composables.html).

::code{file="case/07-state/{lang}/src/stores/favorites.js"}

## Several tabs

When a tab changes an entry in `localStorage`, the browser fires the `storage` event in the other tabs of the same origin. The tab that makes the change [doesn't get it](https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event). The event names the key and the new value, and the store reads it again.

::playground{dir="examples/07-state/storage-event"}

Both examples on this page run in the same origin and therefore share the storage. When you mark a favorite in the first example, the second one follows, because it listens to the event. The first example only follows the second one after a restart.

The composable `useLocalStorage` of the running case app listens to `storage` as well and removes its listener with `onScopeDispose`. Vue calls the function registered with `onScopeDispose` when the scope ends in which the composable runs. In a component, that's the end of the component, and in a store it's tearing the store down with `$dispose()`. `onUnmounted`, in contrast, only belongs to components, and in a store Vue warns that it can't find an active component.

## A draft per tab

A form someone started belongs in `sessionStorage`. It survives a reload, but it stays in the tab where someone started it and disappears when the tab closes.

::playground{dir="examples/07-state/session-draft"}

An empty form deletes the draft, and after sending the form is empty. In the running case app, the draft replaces the question on leaving from chapter 6.4, because whoever leaves the page finds the input again on coming back.

## Nothing secret in storage

Every script of the page can read what's in the browser's storage. The [HTML5 Security Cheat Sheet by OWASP](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html) warns that an attacker can read all the data in these storage areas through a single XSS hole, and it advises against keeping sensitive data there. Passwords, API keys and session IDs therefore never go in, not into `sessionStorage` either.

That's why the course API keeps the login in a cookie with `HttpOnly`. JavaScript [can't read such a cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie), but `fetch` still sends it. Without an expiry date it's a session cookie, which ends when the browser closes. Many browsers restore tabs on the next start, and session cookies along with them. A real login therefore also expires on the server after a few hours, and the course API skips that.

The attribute `SameSite=Strict` sends the cookie only with HTTP requests that start from the same site. That way, a foreign page can't trigger a request to the course API that runs with a member's login, such as a reservation request in their name. This attack is called cross-site request forgery, CSRF for short.

![How long data stays in the browser. Four bars above a timeline with six numbered events, load page, reload, second tab, close tab, close browser and open browser. A store in memory lasts until the reload. sessionStorage survives the reload, belongs to this tab only and ends when it closes. A cookie without expiry applies to all tabs and ends when the browser closes. localStorage applies to all tabs and is still there after the next start.](../../../../assets/figures/en/p7c4-storage-lifetime.svg)

## The login after a reload

After a reload the store of the login is empty, but the cookie is still there. The app therefore asks the course API with `GET /session` on start who is signed in. The action keeps its promise, so it only asks once, even when both the app and the guard call it.

::code{file="case/07-state/{lang}/src/stores/auth.js" lines="12-19"}

The guard of the team area waits for this answer. Otherwise it would send a signed-in team member to the login page after a reload of `/team`, because the store doesn't know the answer yet.

::code{file="case/07-state/{lang}/src/router/index.js" lines="48-56"}

## In code

For these questions you need the developer tools and a second tab next to the playground. For each one, think about which storage is involved.

1. Mark two favorites in the first example and then change something in the code, so that the preview restarts. What stays?
2. Open this page in a second tab and mark a favorite there. What do the examples in the first tab show?
3. Type a note in the example with the draft, restart the preview and then open the page in a new tab. Where is the note?
4. In the first example, write the value `{` into the entry `lorraine-commons-favorites` under "Application" in the developer tools and restart the preview. What does the page show?

:::solution[Answers]
1. Both favorites stay marked, and the number shows 2. On creation, the store reads `localStorage`, into which the watcher wrote every change.
2. The second example shows the new favorite right away, because it listens to the `storage` event. The first one stays as it was until its preview restarts.
3. After the restart, the note is back in the form, because `sessionStorage` survives the reload. In the new tab, the form is empty, since the draft belongs to the first tab.
4. `Favorites: 0` and no marked button. `JSON.parse` fails on `{`, and `read` then takes the empty list.
:::

## Exercises

In the exercises you fulfill the wishes for the favorites and the form, and the running case app shows the login after a reload. You'll find the project in the course repo in the folder `exercises/07-state/persistence/en`. Copy the folder, install the packages and start the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
The store `favorites` forgets the favorites on a reload. Read them from `localStorage` under the key `lorraine-commons-favorites` when the store is created, and write every change back as JSON. A broken entry counts as none.

:::solution[Solution]
::code{file="exercises/07-state/persistence/solution/{lang}/src/stores/favorites.js" lines="4-21"}

`JSON.parse(null)` gives `null`, and `Array.isArray` then lets the empty list apply, as for a broken entry. `deep: true` is needed in case someone changes the list with `push`.
:::
::::

::::exercise[Going further]
A second tab changes the favorites, and the first one doesn't notice. Let the store listen to the `storage` event and read the favorites again when its key changes.

:::solution[Solution]
::code{file="exercises/07-state/persistence/solution/{lang}/src/stores/favorites.js" lines="23-26"}

A store lives as long as the app runs, so it doesn't have to remove the listener again. A composable that also runs in components removes it with `onScopeDispose`, like the composable of the running case app.
:::
::::

::::exercise[Challenge]
The page of a thing keeps a draft of the form in `sessionStorage` under `lorraine-commons-draft-` followed by the number of the thing. After a reload it is back in the form, and after sending it is gone.

:::solution[Solution]
::code{file="exercises/07-state/persistence/solution/{lang}/src/views/ItemView.vue" lines="12-37"}

The router keeps the page when only the number changes, as in chapter 6.2. The watcher on `key` then fetches the draft of the new thing.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `[object Object]` comes out of the storage. | The storage only takes text. Store values with `JSON.stringify` and read them with `JSON.parse`. |
| A broken entry makes the app crash on start. | Put `JSON.parse` into `try` and `catch`, and check the shape of the value. |
| One tab doesn't notice the changes of another. | Listen to the `storage` event. The tab that writes doesn't get it. |
| A password or a session ID sits in `localStorage`. | Never. A login belongs in a cookie with `HttpOnly` that the server sets. |
| An AI assistant stores the whole member in `localStorage` to stay signed in after a reload. | The server knows who is signed in. The app asks it after a reload. |

## Self-check

::::selfcheck
1. How do `localStorage` and `sessionStorage` differ?
2. When does the browser fire the `storage` event, and when doesn't it?
3. Why doesn't a session ID belong in the browser's storage?
4. Why does the guard wait for the course API after a reload?

:::solution[Answers]
1. All tabs of an origin share `localStorage`, and it survives closing the browser. `sessionStorage` belongs to one tab and ends with it.
2. In the other tabs of the same origin, when a tab changes an entry. The tab that writes doesn't get it.
3. Every script of the page can read the storage, and a single XSS hole is enough to steal it. A cookie with `HttpOnly` stays invisible to scripts.
4. After a reload the store is empty, and only the answer to `GET /session` tells who is signed in. Without waiting, a signed-in team member would end up on the login page.
:::
::::

:::assignment
Martina Hostettler wants to show the app to the association as soon as it runs publicly, and the optional part 8 leads there. With part 7, the material of the exam is complete, and the [competence grid](../competences/) shows you where you stand. If you want to know how libraries cache data from the server, read the [deep dive on server state libraries](../server-state/).
:::
