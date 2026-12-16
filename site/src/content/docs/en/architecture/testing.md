---
title: Testing
description: Kinds of tests, functions with Vitest, components with Vue Test Utils, stores and composables with a stand-in for fetch, the whole app in a test, tests that pay off and mutants that test the tests.
sidebar:
  order: 4
---

:::assignment
Martina Hostettler reports an old bug. Since a change to the rules, the app once again accepts requests whose first day has already passed.

> As a board member, I want a fixed bug to stay fixed, so that members and the team can rely on the rules of the app.

The volunteer looks through the tests of the app and finds none that checks a day in the past. The acceptance criteria are:

1. The rules of a request have tests that catch every bug that has occurred before.
2. Components have tests that check what people see and what the component reports.
3. Stores have tests that set the API's answer, without a server.
:::

:::goals
After this chapter you can

- tell the kinds of tests apart and say what each is for,
- test functions with Vitest,
- test components through their behavior with Vue Test Utils,
- test stores and composables while replacing `fetch`,
- decide what's worth testing and check your tests with mutants.
:::

## Kinds of tests

The [Vue documentation](https://vuejs.org/guide/scaling-up/testing.html) distinguishes three kinds of tests and recommends a tool for each.

| Kind | Checks | Tool |
|---|---|---|
| Unit test | a function, a composable or a store on its own, with known inputs and expected results | Vitest |
| Component test | a component, what it renders and reports and how it reacts to input | Vitest with Vue Test Utils |
| End-to-end test | workflows across several pages of the whole app in a real browser | Playwright or Cypress |

The further down the table you go, the more a single test covers and the slower it runs. Every exercise project in this course comes with tests that you have been running with `npm test` since part 0, and from part 3 on they include component tests.

## Testing a function

A test calls a function with known values and compares the result with `expect`. You group tests with `describe`, and `it` describes each test in a sentence that appears in the report when the test fails. The rules of a request in the running case app now have a test for the bug that came back.

::code{file="case/08-architecture/{lang}/tests/reservation.test.js" lines="17-33"}

Today's date is an argument in the test, so the test gives the same result tomorrow as it does today. The second test tries ten days, which means it would miss a wrong limit of eight or nine days. A test should therefore check a limit from both sides, with a value that's just allowed and one that's just too much.

## Testing a component

Vue Test Utils mounts a component with `mount`, finds elements with `find`, fills in fields with `setValue` and fires events with `trigger`. `setValue` and `trigger` both return a promise. Vue collects changes and updates the DOM a moment later in one go, so the new state only shows up after you `await` that promise. Whatever the component has reported is in `emitted`.

::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-2.test.js" lines="6-25"}

A component test checks the [public interface](https://vuejs.org/guide/scaling-up/testing.html#component-testing), meaning props, slots and events, and what the DOM shows afterwards. It leaves internal variables alone, or it would break with every refactoring even while the component still does its job. A snapshot of the HTML alone can't tell whether the component works correctly, since all it records is how the component looked once.

## Testing a store and replacing fetch

A store needs a fresh Pinia for every test, as in [chapter 7.2](../../state/pinia/). The test uses `vi.stubGlobal` to swap `fetch` for a function from `vi.fn` that returns a prepared answer and records every call. With it, the test checks the address, the method, the headers and the body without any server running.

::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-3.test.js" lines="1-27"}

After each test, `vi.unstubAllGlobals` brings back the real `fetch`. Otherwise the stand-in would leak into the next test.

## Testing composables

A composable that only uses `ref`, `computed` and `watch` can be called straight from a test, which then checks the refs it returns, like the tests for [chapter 5.4](../../reactivity/composables/). Lifecycle hooks such as `onMounted` and `inject` only work while Vue sets up a component, though. A composable that uses them needs a [host component](https://vuejs.org/guide/scaling-up/testing.html#testing-composables) in a test, and the running case app has a small helper for this, modeled on the one in the Vue documentation.

::code{file="case/08-architecture/{lang}/tests/with-setup.js"}

`withSetup` creates an app whose only component calls the composable in `setup`. It provides the values for `inject` before it mounts the app, because `inject` reads them while `setup` runs. It hands back the result and the app, so the test can unmount the app at the end.

::code{file="case/08-architecture/{lang}/tests/composables.test.js" lines="13-41"}

The first test gives `useApi` a stand-in for the API and checks that the composable receives exactly that object. The third test unmounts the app. With `onScopeDispose`, `useLocalStorage` registers a function that removes its listener for other tabs. Vue calls it when it stops the effect scope of the component, the scope that collects the component's watchers and cleanup functions. This happens during the unmount, and from then on the composable ignores other tabs.

## The app in a test

The tests of the running case app mount the whole app with the router, Pinia and the API. The only thing they replace is `fetch`, with a stand-in for the course API in `tests/fake-api.js`. A helper opens an address, as if someone had typed it into the browser.

::code{file="case/08-architecture/{lang}/tests/visit.js" lines="14-38"}

`visit` ends by waiting on `flushPromises` from Vue Test Utils. That function runs every promise that has already settled, such as the answers of the stand-in, and waits until Vue has updated the DOM afterwards. An `await` in front of `trigger` only waits for one DOM update. If an answer from the API arrives after that, the test won't see it without `flushPromises`.

Tests like these check how pages, stores and the router work together, and they still need no browser. They run in happy-dom, a simulated browser in Node that draws nothing. Whether one button visibly covers another is something only an end-to-end test can find out.

## Tests that pay off

Tests pay off most for rules with limits, for error states, for what members see and for every bug that has happened before. It's best to write such a test before the fix, so you watch it fail first and pass once the fix is in. Tests that check Vue or a library add little, and so do tests that pin down every internal line.

## Checking tests with mutants

Coverage shows which lines a test ran. Vitest [measures it](https://vitest.dev/guide/coverage.html) with the package `@vitest/coverage-v8` and the command `vitest run --coverage`. What coverage can't show is whether a test would notice a mistake in those lines. A mutation test checks that by building small mistakes into the code, so-called mutants, and seeing whether the tests fail. A mutant that passes all the tests reveals a gap. Tools such as [StrykerJS](https://stryker-mutator.io/) do this for whole projects, and the exercise project of this chapter comes with a small version of it.

## In your project

The project rubric counts tests toward quality, and tests of the important workflows are an example for level 3. Pick tests that check something that matters, such as a rule of your app, a component with behavior and a store with a replaced `fetch`. Whenever you fix a bug, write a test for it, so the bug can't come back unnoticed.

## In code

These questions use the running case app in the folder `case/08-architecture/en` and the exercise project of this chapter. Write down what you expect before you run anything.

1. In the running case app, set the limit `MAX_DAYS` in `src/features/reservations/rules.js` to `9` and run the tests. Does any test notice the mistake? Why not?
2. In the second component test above, remove the `await` before `trigger('submit')`. What happens, and why?
3. Run `npm test` in the exercise project before you have written any tests. What does the check report?
4. A test does nothing but compare `wrapper.html()` with a stored snapshot. Which mistakes does it catch, and which does it miss?
5. In a test of the running case app, call `useLocalStorage('test', [])` without `withSetup`. What does Vue report in the console, and what does the composable lose as a result?

:::solution[Answers]
1. No test notices. The test of the rules tries three days and ten days, and both results stay correct with `MAX_DAYS = 9`. Only a test with eight days, just over the limit, would fail.
2. The test fails with "Cannot call text on an empty DOMWrapper." Without `await`, it checks before Vue has written the message into the DOM, so `find('.error')` finds nothing yet.
3. For every level, the check reports that your tests don't pass against the correct code or that there are none yet. The files only contain tests marked `it.todo`, and those don't count as passed.
4. It catches every change to the HTML, including the ones you wanted, and then has to be recorded again. Whether the component works correctly is beyond it. A bug that was already in the HTML when the snapshot was taken counts as correct, and a missing event goes unseen.
5. Vue warns that `onScopeDispose()` is called without an active effect scope. Without a component, there is no effect scope for Vue to stop on unmount, so the composable never cleans up. Its listener for other tabs stays as long as the page is open.
:::

## Exercises

In this project you write the tests yourself. It's in the folder `exercises/08-architecture/testing/en` of the course repo, with the rules of a request in `src/rules.js`, a form and a store. `npm test` first runs your tests against the correct code, where they have to pass. Then it runs the tests of each level against mutants and reports how many of the mistakes your tests catch. `npm run test:watch` runs only your own tests, again after every change.

```bash
npm install
npm test
```

::::exercise[Getting started]
Write tests for `validateRequest` in `tests/level-1.test.js`. A request whose last day is seven days after the first is valid, and one spanning eight days isn't. A first day in the past is invalid too, and so is a last day before the first. Choose today's date in the test yourself. Your tests should catch all three mutants of this level.

:::solution[Solution]
::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-1.test.js"}
:::
::::

::::exercise[Going further]
Write tests for `RequestForm.vue` in `tests/level-2.test.js`. The form reports a valid request as the event `send`, holds back a request with mistakes and shows messages only after the first attempt to send. Your tests should catch all three mutants of this level.

:::solution[Solution]
::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-2.test.js"}
:::
::::

::::exercise[Challenge]
Write tests for the store `useRequestsStore` in `tests/level-3.test.js`, with a fresh Pinia and a replaced `fetch`. Check the address, method, header and body of the request to the server, an accepted reservation request in the list and a refusal from the API with its message. Your tests should catch all three mutants of this level.

:::solution[Solution]
::code{file="exercises/08-architecture/testing/solution/{lang}/tests/level-3.test.js"}
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A test always passes, even when the code is wrong. | Run it once against code that's wrong on purpose, and make sure it fails. |
| A component test checks internal variables and breaks with every refactoring. | Check what the component shows and reports. |
| After `setValue` or `trigger`, the test still sees the old state. | Put `await` in front, and call `flushPromises` after requests to the server. |
| A test calls the real server and fails whenever it isn't running. | Replace `fetch` with `vi.stubGlobal` and restore it with `vi.unstubAllGlobals` after the test. |
| Tests affect each other through a store. | Create a fresh Pinia before every test with `setActivePinia(createPinia())`. |
| An AI assistant writes tests that only mirror what the code does right now. | Derive the expectations from the requirements, and run every test once against a mistake. |

## Self-check

::::selfcheck
1. Which kinds of tests does the Vue documentation distinguish, and which tools do you write them with?
2. What does a component test check, and what does it leave alone?
3. How does a test check a store that calls `fetch` without a server?
4. What does a mutant show that coverage doesn't?

:::solution[Answers]
1. Unit tests and component tests with Vitest and Vue Test Utils, end-to-end tests with Playwright or Cypress.
2. What the component renders and reports in response to props, slots and input. It leaves internal variables alone.
3. It starts with a fresh Pinia for every test. `vi.stubGlobal` swaps `fetch` for a stand-in with a prepared answer, and `vi.unstubAllGlobals` restores the real `fetch` afterwards.
4. Whether a test actually notices a mistake in a line that ran.
:::
::::

:::assignment
A little later, a member who uses the app with a screen reader writes to the association.
:::
