---
title: Web pages and web apps
description: Multi-page websites, single page applications, pages rendered on the server and pages built ahead of time, what an SPA costs and when it doesn't pay off.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler showed the overview to the board, and a question came up that she passes on.

> Why do we need an app? Wouldn't an ordinary website with pages do, like the one of the neighborhood association?

> As a board member, I want to understand why the catalog should become an app and not an ordinary website, so that we can free up the volunteers' time for it.

The acceptance criteria for your answer are:

1. It explains the difference between an ordinary website and an app without assuming technical terms.
2. It names at least two advantages and two disadvantages of an app for Lorraine Commons.
3. It recommends a solution and gives reasons for it.
:::

:::goals
After this chapter you can

- explain how a multi-page website and a single page application load pages,
- place server-side rendering and statically generated pages,
- name the costs of an SPA, for the first load, search engines, JavaScript and accessibility,
- decide with reasons whether an SPA pays off for a project.
:::

## The classic website

On a classic website, every address has a page of its own. When someone clicks a link, the browser requests the next page from the server, receives a complete HTML document and builds the display anew. Since such a website consists of many pages, it is called a multi-page application, MPA for short.

The pages can sit on the server as files or be generated on every request, for example with PHP, Java or Node. The browser does a lot of the work on its own. It adds every page to the history that the "Back" button walks through, scrolls to the top when a page loads and announces the new page and its title to a screen reader. An MPA also works without JavaScript, and every page has an address that search engines and the link previews in chat apps can read.

![Requests of a multi-page website and of an SPA. On the left a multi-page website, on the right a single page application, each in three steps. When the catalog opens, the multi-page website loads a whole page, the SPA an almost empty page, its JavaScript and the data as JSON. When someone clicks the projector or goes back to the catalog, the multi-page website loads a whole page each time, while the SPA sends no request to the server and its JavaScript shows the projector and the catalog by itself.](../../../../assets/figures/en/p2c1-requests.svg)

## The single page application

A single page application, SPA for short, loads one almost empty HTML page plus its JavaScript. The JavaScript fetches the data as JSON, like the overview from part 1, and builds the display from it. When someone clicks a link, the browser doesn't request a new page. Instead, the JavaScript shows another view and updates the address, so the "Back" button and links to individual views keep working. Mapping addresses to views is called routing, and the part of the code that does it is the router.

Once it has loaded, an SPA feels like a program installed on your computer. A click shows the result right away, a search field filters as you type, and a half-filled form stays intact while someone checks something in another view. Typical SPAs are webmail, maps, collaboration tools and the interfaces of many administration systems.

## Pages on the server and ahead of time

There are hybrids between MPA and SPA. With server-side rendering, SSR for short, the server generates the first page as finished HTML, using the same code that later runs in the browser. Once the JavaScript has loaded, it takes over and the page behaves like an SPA. For Vue, Nuxt does this, and it is one of the optional topics of this course.

With a statically generated website, static site generation or SSG for short, all pages are created as finished HTML files when the site is published. This course site is built that way. When it is published, the tool Astro creates an HTML page from every chapter, and only a few parts such as the "Run" button bring JavaScript of their own. Such islands of JavaScript in static pages are another hybrid.

The four approaches differ in where and when the HTML is created. That determines what a click loads and what is left without JavaScript.

| Approach | Where and when the HTML is created | What a click on a link loads | Without JavaScript |
|---|---|---|---|
| MPA | on the server, on every request or as a finished file | a whole page | works |
| SPA | in the browser, from the data in the JSON | no page, at most data | empty page |
| SSR | the first page on the server, then in the browser | the same as an SPA | the pages can be read |
| SSG | at publication, as files | a whole page | works |

## The costs of an SPA

An SPA has to take on a lot of what the browser or the server handles for an MPA. That leads to five costs:

1. The first load takes longer. Before anything appears, the browser has to load and run the JavaScript and fetch the data. Over a slow connection, members see an empty page or a loading notice until then.
2. Search engines and link previews see less. Google runs JavaScript, but with a delay and not always completely. Other search engines and the previews in chat apps often see only the almost empty page.
3. Nothing works without JavaScript. If a browser blocks the script or it stops with an error, the page stays empty.
4. Accessibility takes work. When the view changes without a new page, a screen reader doesn't notice, the focus stays where it was and the title doesn't change. The app has to handle this itself, and part 6 and part 8 show how.
5. The structure gets more demanding. State in the browser, a router and build tools come into play.

## The right way to build

For content that people mainly read, an SPA is usually the wrong choice. A blog, a newspaper, documentation or the page of an association with its opening hours and address load faster as an MPA or a statically generated website, and they take less effort to build. Search engines find their content reliably, because it can be read without JavaScript. An SPA pays off where people do a lot with the data, search, filter, select and enter things, and where they come back to the app again and again.

For Lorraine Commons both apply. The catalog with search, filters, reservations and an area for the team is an application that members and volunteers use often. The public information about the association, on the other hand, is read by people who don't know it yet and find it through a search engine. That's why many organizations separate the two parts, a static website for the information and an SPA for the application.

## In code

What a browser shows without JavaScript is whatever the server sends as HTML. This is the page `index.html` of the SPA you build in the next chapter.

::code{file="exercises/02-spa/spa-by-hand/{lang}/app/index.html"}

1. What does a member see of this page if the browser blocks the script?
2. Open this page of the course and turn off JavaScript. In Chrome and Edge you do this in the developer tools through the command menu, Ctrl+Shift+P and "Disable JavaScript", in Firefox in the settings of the developer tools. Then reload the page. What still works, and what is missing?
3. Turn JavaScript back on, open the "Network" tab of the developer tools and click the next chapter in the navigation on the left. Which request appears for the new page?
4. A search engine that doesn't run JavaScript reads the page from question 1 and a chapter of this course. Which words does it find in each?

:::solution[Answers]
1. Only the header with the link "Lorraine Commons". The element `<main id="app">` stays empty, because the script `main.js` is what puts the catalog into it.
2. Text, figures, tables, links and the navigation work, and the solutions still open. The HTML of these pages was created at publication and needs no JavaScript. The "Run" buttons and the previews of the playgrounds are missing, and the search doesn't work, since all of these need JavaScript.
3. A request of the type "document" for the whole next page as HTML. When you click, the course site behaves like an MPA, except that its pages already wait as files.
4. In the page of the SPA it finds only "Lorraine Commons", because the names of the things only reach the page through JavaScript. In the chapter it finds the whole text.
:::

## Exercises

::::exercise[Getting started]
Assign each of these offerings to a way of building, multi-page website, SPA or statically generated website, and give a reason in one sentence. The course site WEB2, a webmail program, the website of a daily newspaper, an online city map on which you draw routes, and the page of a soccer club with fixtures and contact details.

:::solution[Solution]
The course site is statically generated, all chapters are created when it is published. Webmail is an SPA, you work in it for a long time and switch views often. The daily newspaper is usually a multi-page website with pages from the server, since the articles must be found and open quickly. The city map is an SPA, it reacts to input all the time. The soccer club's page suits a statically generated website, it is read and rarely changed. For the borderline cases, the reasoning counts more than the assignment.
:::
::::

::::exercise[Going further]
Write the answer to the board of Lorraine Commons, five to eight sentences without technical terms. It meets the three acceptance criteria of the assignment.

:::solution[Solution]
For example this answer.

> An ordinary website loads a new page from the server on every click. An app loads everything it needs once and then shows every view right away. That helps the catalog, since members search, filter and reserve things, and the volunteers at the counter work with it throughout the opening hours. On top of that, a half-filled reservation can stay where it is while someone looks something up in the catalog. An app has two disadvantages, though. Opening it the first time takes a bit longer, and search engines find its content less well. So I suggest two parts. The information about the association stays an ordinary website that people find through search engines, and the catalog becomes an app for members and volunteers.

The answer does without technical terms, names two advantages and two disadvantages and derives the recommendation from them.
:::
::::

::::exercise[Challenge]
Members should be able to share links to single things in chats, and people with a screen reader should be able to use the catalog without obstacles. Which tasks does the SPA have to take on itself that the browser or the server handles for a multi-page website? Name at least four.

:::solution[Solution]
1. Every view needs an address of its own, so that a link leads straight to the thing and the "Back" button works.
2. When the view changes, the app has to update the title of the page.
3. It has to put the focus at the start of the new view or have the change announced, so that a screen reader notices it.
4. It has to jump to the top on a change and restore the old position on "Back".
5. Link previews in chats need information that can be read without JavaScript, for example from pages rendered on the server or pages generated ahead of time for the things.

In part 6, Vue Router takes care of the addresses and, with its option `scrollBehavior`, of the scroll position. The app sets the title and the focus there itself, in a function that runs after every navigation. The fifth point is a reason for SSR, which the optional topic on Nuxt shows.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| An SPA is assumed to be faster than any website. | After the first load yes, on the first load usually not. Measure both, for example in the network panel from the chapter "Tools". |
| Search engines are said to see an SPA exactly like an ordinary page. | Google runs JavaScript, but with a delay, and many other search engines and the link previews in chats don't. For content that must be found, choose SSR or static pages. |
| An SPA seems impossible without a framework. | The next chapter builds one by hand. A framework makes the work easier, it isn't what makes it possible. |
| SSR is understood to mean that no JavaScript runs in the browser anymore. | With SSR the first page comes finished from the server, then JavaScript takes over as in an SPA. |
| An SPA is said to need no server. | The files of the SPA sit on a server, and the data come from an API, even if no server creates pages. |
| An AI assistant suggests an SPA framework for every website. | First clarify whether people mainly read the content or work with it. |

## Self-check

::::selfcheck
1. What does the server send on a click in a multi-page website, and what in an SPA?
2. How do server-side rendering and statically generated pages differ?
3. Name three costs of an SPA.
4. For which parts of Lorraine Commons does an SPA pay off, and for which not?

:::solution[Answers]
1. In a multi-page website the server sends a whole new page. In an SPA it often sends nothing at all on a click, at most data as JSON, and the JavaScript builds the display.
2. With server-side rendering the page is created on the server for every request. Statically generated pages are created once when the site is published and then wait as files.
3. For example a slower first load, less visibility for search engines and link previews, an empty page without JavaScript, extra work for accessibility and a more demanding structure.
4. It pays off for the catalog with search, reservations and the area for the team. Not for the public information about the association, which search engines should find.
:::
::::

:::assignment
The board agrees, and the catalog becomes an app. Martina Hostettler asks you for a first version built without any tools, with the catalog and a page for every thing.
:::
