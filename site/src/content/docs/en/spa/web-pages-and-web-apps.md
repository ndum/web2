---
title: Web pages and web apps
description: Multi-page websites, single page applications, pages rendered on the server or built ahead of time, what an SPA costs and when one isn't worth it.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler presented the overview to the board, and the board came back with a question that she passes on to you.

> Why does it have to be an app? Wouldn't an ordinary website with pages do, like the one the neighborhood association has?

> As a board member, I want to understand why the catalog should become an app rather than an ordinary website, so that we can commit the volunteers' time to it.

The acceptance criteria for your answer are:

1. It explains the difference between an ordinary website and an app without relying on technical terms.
2. It names at least two advantages and two disadvantages of an app for Lorraine Commons.
3. It recommends a solution and gives reasons for it.
:::

:::goals
After this chapter you can

- explain how a multi-page website and a single page application load pages,
- place server-side rendering and statically generated pages,
- name what an SPA costs on the first load, with search engines, without JavaScript and in accessibility,
- decide with reasons whether an SPA is worth it for a project.
:::

## The classic website

On a classic website, every address has a page of its own. When someone follows a link, the browser asks the server for the next page, receives a complete HTML document and rebuilds the display. Because such a site is made of many pages, it is called a multi-page application, or MPA.

The pages can be files on the server, or the server can generate them for every request, for example with PHP, Java or Node. The browser takes care of a lot on its own. It adds each page to the history that the "Back" button walks through, scrolls to the top when a page loads and announces the new page and its title to screen readers. An MPA works without JavaScript, and every page has an address that search engines and the link previews in chat apps can read.

![Requests of a multi-page website and of an SPA. On the left a multi-page website, on the right a single page application, each in three steps. When the catalog opens, the multi-page website loads a whole page, the SPA an almost empty page, its JavaScript and the data as JSON. When someone clicks the projector or goes back to the catalog, the multi-page website loads a whole page each time, while the SPA sends no request to the server and its JavaScript shows the projector and the catalog by itself.](../../../../assets/figures/en/p2c1-requests.svg)

## The single page application

A single page application, or SPA, loads one nearly empty HTML page together with its JavaScript. The JavaScript fetches the data as JSON, as the overview in part 1 did, and builds the display from it. Following a link doesn't request a new page from the server. The JavaScript shows a different view and updates the address, so the "Back" button and links to individual views keep working. Mapping addresses to views is called routing, and the part of the code that handles it is the router.

Once it has loaded, an SPA feels like a program installed on your computer. A click shows its result immediately, a search field filters while you type, and a half-filled form stays intact while someone checks something in another view. Webmail, maps, collaboration tools and the interfaces of many administrative systems are typical SPAs.

## Pages on the server and ahead of time

There are hybrids between the two. With server-side rendering, or SSR, the server sends the first page as finished HTML, rendered with the same code that later runs in the browser. As soon as the JavaScript has loaded, it takes over, and the page behaves like an SPA. For Vue, Nuxt does this, and the course covers it in an optional topic.

A statically generated website, built with static site generation or SSG, creates all its pages as finished HTML files when it is published. This course site works that way. At publication the tool Astro turns every chapter into an HTML page, and only a few parts such as the "Run" button bring JavaScript of their own. These islands of JavaScript in static pages are another hybrid.

The four approaches differ in where and when the HTML is created. That decides what a click loads and what is left without JavaScript.

| Approach | Where and when the HTML is created | What a click on a link loads | Without JavaScript |
|---|---|---|---|
| MPA | on the server, for every request or as a finished file | a whole page | works |
| SPA | in the browser, from the data in the JSON | no page, at most data | empty page |
| SSR | the first page on the server, then in the browser | the same as an SPA | the pages can be read |
| SSG | at publication, as files | a whole page | works |

## The costs of an SPA

An SPA has to do much of what the browser or the server handles for an MPA, and that comes with five costs:

1. The first load takes longer. Before anything appears, the browser has to download and run the JavaScript and fetch the data. On a slow connection, members see an empty page or a loading message until then.
2. Search engines and link previews see less. Google runs JavaScript, but later and not always completely. Other search engines and the previews in chat apps often see only the nearly empty page.
3. Without JavaScript, nothing works. If a browser blocks the script or the script stops with an error, the page stays empty.
4. Accessibility takes extra work. When the view changes without a new page, a screen reader notices nothing, the focus stays where it was and the title stays the same. The app has to handle all of this itself, as parts 6 and 8 show.
5. The structure gets more demanding. State in the browser, a router and build tools come into play.

## The right way to build

For content that people mostly read, an SPA is usually the wrong choice. A blog, a newspaper, documentation or an association's page with its opening hours and address load faster as an MPA or a statically generated website, and they take less effort to build. Search engines find their content reliably, because it can be read without JavaScript. An SPA is worth it where people do a lot with the data, searching, filtering, selecting and entering things, and where they come back to the app again and again.

Lorraine Commons has both kinds of content. The catalog with its search, filters, reservations and an area for the team is an application that members and volunteers use often. The public information about the association, on the other hand, reaches people who don't know it yet and find it through a search engine. Many organizations therefore keep the two apart, with a static website for the information and an SPA for the application.

## In code

What a browser shows without JavaScript is whatever HTML the server sends. This is the page `index.html` of the SPA you will build in the [next chapter](../spa-by-hand/).

::code{file="exercises/02-spa/spa-by-hand/{lang}/app/index.html"}

1. What does a member see of this page if the browser blocks the script?
2. Open this page of the course and turn JavaScript off. In Chrome and Edge you open the command menu of the developer tools with Ctrl+Shift+P and choose "Disable JavaScript", in Firefox you find the switch in the settings of the developer tools. Then reload the page. What still works, and what is missing?
3. Turn JavaScript back on, open the "Network" tab of the developer tools and click the next chapter in the navigation on the left. Which request appears for the new page?
4. A search engine that doesn't run JavaScript reads the page from question 1 and a chapter of this course. Which words does it find in each?

:::solution[Answers]
1. Only the header with the link "Lorraine Commons". The element `<main id="app">` stays empty, because only the script `main.js` puts the catalog into it.
2. Text, figures, tables, links and the navigation work, and the solutions still open. The HTML of these pages was generated at publication and needs no JavaScript. The "Run" buttons and the playground previews are missing, and the search doesn't work, because all of them depend on JavaScript.
3. A request of the type "document" for the whole next page as HTML. When you follow a link, the course site behaves like an MPA whose pages already exist as files.
4. In the page of the SPA it finds only "Lorraine Commons", because the names of the things reach the page through JavaScript. In the chapter it finds the full text.
:::

## Exercises

::::exercise[Getting started]
Match each of these offerings to a way of building, a multi-page website, an SPA or a statically generated website, and give a reason in one sentence. They are the course site WEB2, a webmail program, the website of a daily newspaper, an online city map on which you draw routes, and the page of a soccer club with its game schedule and contact details.

:::solution[Solution]
The course site is statically generated, since every chapter is built at publication. Webmail is an SPA, because people work in it for a long time and switch views often. A daily newspaper is usually a multi-page website with pages from the server, because its articles have to be found and must open quickly. The city map is an SPA, since it reacts to input all the time. The soccer club's page suits a statically generated website, because people read it and it rarely changes. For the borderline cases, the reasoning counts more than the label.
:::
::::

::::exercise[Going further]
Write the answer to the board of Lorraine Commons in five to eight sentences without technical terms. It meets the three acceptance criteria of the assignment.

:::solution[Solution]
Here is one possible answer.

> An ordinary website loads a new page from the server with every click. An app loads everything it needs once and then shows each view right away. That helps with the catalog, because members search, filter and reserve things, and the volunteers at the counter use it throughout the opening hours. A half-filled reservation can also stay where it is while someone looks something up in the catalog. An app has two drawbacks, though. Opening it for the first time takes a little longer, and search engines find its content less easily. I therefore suggest two parts. The information about the association stays an ordinary website that people can find through search engines, and the catalog becomes an app for members and volunteers.

The answer does without technical terms, names two advantages and two drawbacks and derives its recommendation from them.
:::
::::

::::exercise[Challenge]
Members should be able to share links to individual things in chats, and people who use a screen reader should be able to use the catalog without obstacles. Which tasks does the SPA have to take on that the browser or the server handles for a multi-page website? Name at least four.

:::solution[Solution]
1. Every view needs an address of its own, so that a link leads straight to the thing and the "Back" button works.
2. When the view changes, the app has to update the title of the page.
3. It has to move the focus to the start of the new view or have the change announced, so that a screen reader notices it.
4. It has to scroll to the top on a change and restore the previous position when someone goes back.
5. Link previews in chats need information that can be read without JavaScript, for example from pages rendered on the server or generated ahead of time for the things.

In part 6, Vue Router takes care of the addresses and, with its option `scrollBehavior`, of the scroll position. The app sets the title and the focus itself, in a function that runs after every navigation. The fifth point is a reason for SSR, which the optional topic on Nuxt covers.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| An SPA is assumed to be faster than any website. | After the first load it is, on the first load usually not. Measure both, for example in the network panel from the [chapter "Tools"](../tools/). |
| People claim that search engines see an SPA just like an ordinary page. | Google runs JavaScript, but later, and many other search engines and the link previews in chats don't run it at all. For content that has to be found, choose SSR or static pages. |
| An SPA seems impossible without a framework. | The [next chapter](../spa-by-hand/) builds one by hand. A framework makes the work easier, but you can build an SPA without one. |
| SSR is taken to mean that no JavaScript runs in the browser anymore. | With SSR the first page arrives finished from the server, and then JavaScript takes over as in an SPA. |
| People say an SPA needs no server. | The files of the SPA live on a server, and the data come from an API, even if no server generates pages. |
| An AI assistant suggests an SPA framework for every website. | First find out whether people mostly read the content or work with it. |

## Self-check

::::selfcheck
1. What does the server send when someone clicks a link on a multi-page website, and what does it send in an SPA?
2. How do server-side rendering and statically generated pages differ?
3. Name three costs of an SPA.
4. For which parts of Lorraine Commons is an SPA worth it, and for which isn't it?

:::solution[Answers]
1. On a multi-page website the server sends a whole new page. In an SPA it often sends nothing at all, at most data as JSON, and the JavaScript builds the display.
2. With server-side rendering, the server creates the page for every request. Statically generated pages are created once at publication and then wait as files.
3. For example a slower first load, less visibility for search engines and link previews, an empty page without JavaScript, extra work for accessibility and a more demanding structure.
4. It is worth it for the catalog with its search, the reservations and the area for the team. It isn't for the public information about the association, which search engines should find.
:::
::::

:::assignment
The board agrees, and the catalog becomes an app. Martina Hostettler asks you for a first version built without any tools, with the catalog and a page for every thing.
:::
