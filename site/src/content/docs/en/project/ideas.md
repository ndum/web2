---
title: Project ideas
description: Directions for a project idea of your own from clubs, schools, hobbies and small businesses, what makes an idea viable and why rebuilt tutorial apps aren't approved.
sidebar:
  order: 2
---

You pick the idea for your project yourself. That's easiest when you know people who could use an app and whom you can ask a question. This page gives directions, not finished assignments, and your teacher approves the idea together with the project proposal.

## Directions

Many good ideas come from a setting you know.

1. A club, such as a sports club with training plans, attendance and car pools to matches, or a band with rehearsals, songs and set lists.
2. A school or a training company, such as an overview of exams with study plans or a booking of rooms and equipment.
3. A hobby, such as a collection with the condition and value of each piece, a log of tours with routes and weather or a garden calendar with sowing and harvest.
4. A small business, such as orders for a farm shop, appointments for a studio or shift plans for a café.
5. A neighborhood, such as a seed swap, a calendar of street parties or classes at a community center.

A lending service for things like the running case is too close to Lorraine Commons. Pick another topic or an idea that does clearly more.

## Checking an idea

An idea carries the project when it holds enough scope and complexity to get beyond level 2 in the [grading rubric](../assignment/#grading). These questions help with checking it.

1. Does the app have several areas with functions of their own, such as planning, managing and evaluating?
2. Do the data have relations, such as teams with trainings and players, instead of a single list?
3. Which services does the app work with, and does it read or write data there?
4. Are there workflows over several steps or roles with different rights?
5. Does it all fit into about 20 lessons? Plan a core that will surely be finished, and extensions after it.

## External interfaces

A public API delivers data you don't have to enter yourself. You find open data of the Confederation, the cantons and the municipalities on [opendata.swiss](https://opendata.swiss/), public transport timetables through [transport.opendata.ch](https://transport.opendata.ch/) and weather data at [Open-Meteo](https://open-meteo.com/). Before you choose one, check whether the API works without a key. A key in the code in the browser is readable by everyone. A secret key that lets someone use an API in your name therefore belongs on a server.

If your app should store data that others see, you need a backend. That can be a server of your own, as in the optional topic [Backend of your own](../../optional/backend/), or a service with a database and sign-in such as Supabase or Firebase. Their public key may be known to the browser. The data are protected by rules on the service that you set yourself, row level security at [Supabase](https://supabase.com/docs/guides/api/api-keys) and security rules at [Firebase](https://firebase.google.com/docs/projects/api-keys). Without a fitting interface, you simulate the data with a stand-in in the browser, like the demo of the running case app. Your project then stays low in the criterion "External interfaces", though.

## Rebuilt tutorial apps

Your teacher doesn't approve an app that rebuilds a well-known tutorial, such as a plain to-do list, a counter or a weather display without an idea of your own. Such apps don't show that you can design an SPA yourself, and their solutions are all over the web. A well-known kind of app can still fit when it gets rules, data and pages of its own for a particular group.
