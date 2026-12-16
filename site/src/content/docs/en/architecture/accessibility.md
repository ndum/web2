---
title: Accessibility
description: What WCAG 2.2 and Swiss rules require, semantic HTML, names for buttons and links, the keyboard, the focus after a change, status messages, forms, contrast and checking a page in the browser.
sidebar:
  order: 5
---

:::assignment
A member who uses a screen reader writes to the association. The number of hits in the catalog is never announced, all the "Favorite" buttons sound alike, and after the back button the focus lands in the search field instead of on the thing they had just opened.

> As a member who works with a screen reader, I want to hear what changes on the page and pick up where I left off, so that I can use the app without help.

The acceptance criteria are:

1. The screen reader announces the number of hits as soon as it changes.
2. Every button and every link says what it's for, even out of context.
3. After the back button, the focus is on the thing the member came from.
:::

:::goals
After this chapter you can

- explain which rules apply to accessibility,
- work with semantic HTML, labels and names,
- place the focus deliberately after a navigation and after a change,
- announce status messages with live regions,
- check contrast and keyboard use and inspect a page with the browser's tools.
:::

## The rules

The [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/), WCAG for short, became a W3C Recommendation in October 2023 and were last updated in December 2024. Their success criteria come in the levels A, AA and AAA, and most requirements ask for level AA. In Switzerland, the standard [eCH-0059](https://www.ech.ch/de/ech/ech-0059/3.0), version 3.0 from 2020, recommends WCAG 2.1 at level AA for websites. Article 14 of the [Disability Discrimination Act](https://www.fedlex.admin.ch/eli/cc/2003/667/de#art_14) requires the online services of the Confederation to be accessible to people with visual impairments without aggravating conditions.

Both of these rules address public authorities, so neither binds the app of an association like Lorraine Commons. The running case app still follows WCAG 2.2 at level AA, because members with screen readers use it. Content that meets WCAG 2.2 [also meets WCAG 2.1](https://www.w3.org/TR/WCAG22/), the version eCH-0059 recommends.

An SPA needs extra care, because when no new page loads, a screen reader doesn't notice that the view changed, as [chapter 2.1](../../spa/web-pages-and-web-apps/) showed.

## Semantic HTML first

You can reach and press a `button` with the keyboard, and a screen reader announces it as a button. A `div` with `@click` does none of this. So the [Vue documentation](https://vuejs.org/guide/best-practices/accessibility.html) recommends the right element for each job, headings in their proper order, landmarks such as `header`, `nav`, `main` and `footer`, and a link to skip the navigation as the very first element on the page. The running case app puts this link in front of the header.

::code{file="case/08-architecture/{lang}/src/components/PageLayout.vue" lines="1-17"}

The link does nothing but move the focus. The demo runs in hash mode, which [chapter 8.6](../build-and-deployment/) explains. There the router reads everything after `#` as a path, so an ordinary link to `#main` would start a navigation and leave the focus where it was. `@click.prevent` therefore stops that navigation, and `skipToContent` moves the focus to `main` itself. `tabindex="-1"` lets `main` take the focus even though it isn't a control.

## Names for buttons and links

WCAG 4.1.2 requires every control to have a name that assistive technology can read. The name comes from the element's text, from `aria-label` or from visually hidden text. A CSS class such as `visually-hidden` [hides that text on the screen](https://vuejs.org/guide/best-practices/accessibility.html#hiding-content) but keeps it in the tree that assistive technology reads, whereas `display: none` would hide it from screen readers as well. A button that only shows a cross has no useful name without one of these.

::playground{dir="examples/08-architecture/accessible-names"}

The buttons and links on the cards of the running case app now use visually hidden text to name the thing they belong to. The visible text comes first in that name, so voice control software finds the button by the word on the screen.

## The keyboard

WCAG 2.1.1 requires that everything works with the keyboard. The focus moves in a sensible order (WCAG 2.4.3) and stays visible (WCAG 2.4.7). WCAG 2.2 adds that your own content, such as a sticky banner, must not cover the focused element completely (WCAG 2.4.11), and that targets such as buttons and links are at least 24 by 24 pixels or have enough space around them (WCAG 2.5.8). You can check all of this without any tool. Put the mouse aside and work through the page with Tab, Shift and Tab, Enter, the space bar and Escape.

## The focus after a change

Since [chapter 6.5](../../routing/lazy-loading-and-404/), the running case app has moved the focus to the heading of the new page after each navigation. When someone used the back button to return from a thing to the catalog, the router restored the old scroll position, but the focus used to land in the search field far up the page. Now the catalog puts the focus on the card of that thing, and the page doesn't jump.

::code{file="case/08-architecture/{lang}/src/features/catalog/CatalogView.vue" lines="68-76"}

Vue Router stores in `history.state`, under `forward`, where the navigation went next from an entry in the history. When someone comes back from a thing, `forward` holds that thing's address, and the catalog looks for the link on the matching card. With `preventScroll`, `focus()` moves the focus without scrolling, so the position the router restored stays put. The app also has to pass the focus on when the focused element disappears, for example after an entry is removed. Otherwise the focus ends up on `body`, and where the next Tab goes depends on the browser.

::playground{dir="examples/08-architecture/focus-after-remove"}

## Status messages

WCAG 4.1.3 requires that a screen reader can read status messages without them receiving the focus. Live regions exist for this purpose. A screen reader reads a region with `role="status"` [as soon as it's idle](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions) and one with `role="alert"` right away. The region has to be on the page before its content changes.

::playground{dir="examples/08-architecture/live-region"}

The running case app announces the number of hits in the catalog, sent reservation requests and recorded returns this way. Errors while loading come as `role="alert"`.

## Forms

Every field needs a `label` whose `for` points to the field's `id`. A placeholder can't replace a label, because it usually lacks the required contrast, and the Vue documentation advises against [placeholders altogether](https://vuejs.org/guide/best-practices/accessibility.html#placeholder). When a field reports an error, `aria-invalid` marks the field, and `aria-describedby` links it to the message, which a screen reader then reads together with the label.

::code{file="case/08-architecture/{lang}/src/features/reservations/ReservationForm.vue" lines="52-62"}

## Contrast

WCAG 1.4.3 requires a contrast of at least 4.5:1 between text and its background, and 3:1 for large text. Text counts as large from 18 points, or 14 points in bold, which in a browser is [about 24 pixels, or 18.5 pixels in bold](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). For controls and important graphics, WCAG 1.4.11 asks for at least 3:1. A test in the running case app checks its text colors with the formula from WCAG.

::code{file="case/08-architecture/{lang}/tests/accessibility.test.js" lines="17-26"}

The function converts both colors into their relative luminance, where green weighs most because the eye is most sensitive to it. The contrast is the lighter luminance divided by the darker one, each plus 0.05, and it ranges from 1:1 to 21:1.

## Checking with the browser

The [Chrome DevTools](https://developer.chrome.com/docs/devtools/accessibility/reference) show the tree that assistive technology reads in their "Accessibility" pane, with the role and name of every element. Lighthouse rates the accessibility of a page automatically and lists further points that someone has to check by hand. The Accessibility Inspector in Firefox searches for problems with contrast, keyboard use and labels when you click "Check for issues". A screen reader shows most clearly what a page sounds like. Windows comes with Narrator, macOS with VoiceOver, and NVDA is available for Windows at no cost.

## In your project

The project rubric counts accessibility toward quality. Before you hand in, check that every field has a label and every control a name. Buttons should act and links should navigate. After a navigation, the focus should sit somewhere sensible, messages should appear in live regions, and text should reach the required contrast. Use the app once with the keyboard alone and run Lighthouse.

## In code

The first three questions use the examples above, the last two the running case app. Write down what you expect before you try anything.

1. In the example with the three buttons, open the developer tools and their "Accessibility" pane. Which name does each button have?
2. In the example with the live region, remove `role="status"`. What changes on the screen, and what changes for a screen reader?
3. In the example on removing entries, delete the lines that set the focus and remove an entry with the keyboard. Where does the next Tab take you?
4. In the running case app, open the page "Association", reload it and press Tab. Which element gets the focus first, and what happens when you press Enter?
5. Work it out with the function `contrast` from `tests/accessibility.test.js`, for example in a short test. Is gray `#777777` on white enough for normal text, and is it enough for large text?

:::solution[Answers]
1. The first button's name is just its sign, the cross, which says nothing about what it does. The second is called "Remove drill" thanks to `aria-label`, and the third "Remove projector" thanks to the visually hidden text, since `aria-hidden` hides the sign from assistive technology.
2. Nothing changes on the screen, and the number still follows every keystroke. A screen reader no longer reads the new number, though, because without `role="status"` the paragraph isn't a live region.
3. Without these lines, the focus ends up on `body` after the removal. In a test run, the next Tab went to the button of the entry that moved up in Chromium, but back to the first button on the page in WebKit, the engine behind Safari. With the lines in place, every browser puts the focus on the next entry right away.
4. The link "Skip to content" appears at the top left with the focus on it, because it's the first element on the page that can take the focus. Enter moves the focus to `main`, and the address stays the same. In the catalog, the focus is already in the search field once the page has loaded, so from there you only reach the link by pressing Shift and Tab several times.
5. `contrast('#777777', '#ffffff')` comes to about 4.48:1. That falls just short of 4.5:1 for normal text but is enough for large text, which only needs 3:1. The slightly darker `#767676` reaches 4.54:1 and works for both.
:::

## Exercises

In the exercises, you make a page with a search, favorites and a form accessible. The project is in the folder `exercises/08-architecture/accessibility/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
Give the search field and the category select a `label` each. Turn the star for favorites into a `button` with `aria-pressed` whose name mentions the thing, and give each remove button a name that includes its thing.

:::solution[Solution]
::code{file="exercises/08-architecture/accessibility/solution/{lang}/src/components/SearchPanel.vue" lines="20-43"}

The star stays visible, `aria-hidden` hides it from the screen reader, and the hidden text supplies the name.
:::
::::

::::exercise[Going further]
Turn the number of hits into a live region that's on the page from the start. In the form, mark a field with an error using `aria-invalid` and connect it to its message with `aria-describedby`. Once the field is valid again, the connection goes away.

:::solution[Solution]
::code{file="exercises/08-architecture/accessibility/solution/{lang}/src/components/RequestForm.vue" lines="27-46"}
:::
::::

::::exercise[Challenge]
When someone removes a favorite, the focus disappears along with the button. Move it to the entry that takes its place, to the previous entry at the end of the list and to the heading once the list is empty.

:::solution[Solution]
::code{file="exercises/08-architecture/accessibility/solution/{lang}/src/components/FavoritesList.vue"}

`nextTick` waits until Vue has redrawn the list. The heading gets `tabindex="-1"`, so it can take the focus without joining the tab order.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| A `div` with `@click` serves as a button. | A `button` brings its role, focus and keyboard support with it. |
| A field only has a placeholder. | Use a `label` with `for`. |
| A live region appears together with its first message and stays silent. | Render the region from the start and only change its content. |
| After an entry is removed, the focus ends up on `body`. | Move the focus to the next entry or to a heading. |
| `outline: none` leaves keyboard users without orientation. | Keep the visible focus or design your own, as WCAG 2.4.7 requires. |
| An AI assistant puts `aria-label` on elements with visible text and overrides their names that way. | Visible text is usually the best name. Use ARIA only where HTML falls short. |

## Self-check

::::selfcheck
1. Which WCAG level do most requirements ask for, and which version is current?
2. Where does a button get its name from?
3. Why does an SPA have to decide where the focus goes after a navigation?
4. How does a page announce a change without moving the focus?

:::solution[Answers]
1. Level AA, and WCAG 2.2 is the current version.
2. From its text, from `aria-label` or from visually hidden text.
3. With no new page loading, the focus stays where it was, and a screen reader doesn't notice the change.
4. With a live region, such as an element with `role="status"` that's already on the page.
:::
::::

:::assignment
Before the general meeting, the app still needs an address where everyone can open it.
:::
