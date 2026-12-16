---
title: End-to-end tests with Playwright
description: Checking the important workflows of an app in a real browser, with locators by role, a server that Playwright starts on its own and a run in CI.
sidebar:
  order: 8
---

The tests from the chapter [Testing](../../architecture/testing/) run in happy-dom, a simulated browser in Node. End-to-end tests drive a real browser instead. They click and type the way a person would and check what shows up on the page. Playwright from Microsoft drives Chromium, Firefox and WebKit for this.

## In your project

End-to-end tests count toward quality in the [project assignment](../../project/assignment/). They run slower and break more easily than tests with Vitest, so write only a few, for the workflows that must never break, such as searching, signing in and reserving. They catch [problems in the router, the state and the requests to the server](https://vuejs.org/guide/scaling-up/testing.html) that tests of single components miss. Keep testing your components with Vitest.

## A small example

The example under `optional/end-to-end/en` tests the demo of the running case app after part 8, which runs without an API. In the configuration, `webServer` starts the demo in the folder of the running case app and waits until it responds. On your machine, Playwright reuses a server that's already running, while on CI it always starts its own.

::code{file="optional/end-to-end/{lang}/playwright.config.js"}

The tests find elements the way a screen reader knows them, by role and name. Before every action, Playwright waits until the element is ready, and `expect` keeps retrying its check for up to five seconds. The test therefore doesn't have to wait for the search to finish on its own. Each test gets a fresh browser context, with no favorites or sign-in left over from other tests.

::code{file="optional/end-to-end/{lang}/tests/catalog.spec.js"}

The links and buttons on the cards carry the name of their thing as hidden text after a colon. Chromium adds a space before that colon, because the hidden text is positioned absolutely, and a test that compares the whole name exactly won't find the button. The example first looks for the card by its heading and then for the button inside it.

`npx playwright install chromium` installs the browser, and `npm run test:e2e` runs the tests. In the workflow of the course repo, GitHub Actions installs only Chromium and runs the tests in both languages after the build.

## Official links

- [Playwright, installation](https://playwright.dev/docs/intro)
- [Playwright, locators](https://playwright.dev/docs/locators)
- [Playwright, web server](https://playwright.dev/docs/test-webserver)
- [Playwright, continuous integration](https://playwright.dev/docs/ci)
- [Vue documentation, testing](https://vuejs.org/guide/scaling-up/testing.html)
