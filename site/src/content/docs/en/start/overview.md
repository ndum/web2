---
title: Course overview
description: How the course is built and how you work with it, who Lorraine Commons is, and how to learn with AI without handing the learning over to it.
sidebar:
  order: 1
---

:::assignment
Martina Hostettler wrote to you before there was any app.

> Our catalog is a spreadsheet that's only open at the counter. During opening hours members call to ask whether the drill is in, and we keep track of loans on paper. The board would like an app where members can see what's in and reserve things. Could you help us?
:::

:::goals
After this chapter you can

- explain how the course is organized and how a chapter is laid out,
- say where to find exercises, tests and solutions,
- describe who Lorraine Commons is and what the app should do,
- use AI tools so that you still learn something yourself.
:::

## The course at a glance

Parts 0 to 7 teach you what a single page application is and how to build one with Vue. A single page application, SPA for short, loads one page and from then on only swaps its content, rather than fetching a new page from the server on every click. Part 7 is followed by an [exam](../../exam/), and you finish with a project of your own. Part 8 is optional self-study on structuring, testing and publishing an app and on making it accessible, and it helps with the project. The page on [assessment](../../assessment/) explains how the exam and the project are graded.

![The course at a glance. A row of cards shows the order of the module from left to right. Parts 0 to 7 come first, followed by the exam and the project, which part 8 accompanies as optional self-study. The names of the parts are listed below.](../../../../assets/figures/en/p0c1-course-map.svg)

Besides the parts, the [JS workshop](../../js/) offers ten units on the basics of JavaScript, and the [entry test](../entry-test/) tells you which of them to brush up on. [Optional topics](../../optional/overview/) such as TypeScript or end-to-end tests are for you to work through on your own when your project calls for them. Terms are explained in the [glossary](../../glossary/).

## Working with the course

The course is written for self-study. In class you work through the chapters while your teacher gives short inputs, answers questions and looks over your shoulder. What you don't finish in class, you finish at home.

All chapters are laid out the same way. An assignment from Lorraine Commons and the learning goals come first, followed by the idea, often with a figure, and an example that grows step by step. A box marked "Deep dive" goes beyond the material and can be skipped. In part 8 and in the optional topics, a section called "In your project" shows how to carry the chapter over to your own project. In the section "In code" you predict what a piece of code does, then run it, examine it and change it, and compare your guesses with the answers that fold out below the questions.

Exercises at three levels come next, "Getting started", "Going further" and "Challenge", along with a table of common mistakes and a self-check, and the chapter closes with the next assignment. The units of the JS workshop are leaner, with no assignment, no section "In code" and no tests, and their self-check has three questions instead of four.

Each exercise comes with an exercise project that has automated tests. The tests tell you which exercises are done, and at first most of them fail. The solutions are folded away in the chapter. Open one only after you have tried the exercise yourself, or all you practice is reading. At the end of each part, a competence grid helps you check whether you are ready for the next one, and review exercises, solved without an editor, take you through the part once more.

## Lorraine Commons

Lorraine Commons is an association in the Lorraine quarter of Bern that exists only in this course. It runs a library of things, where members borrow what they rarely need instead of buying it, such as a drill, a tent, a raclette oven or a set of tables and benches for a party. The name refers to the commons, the resources a community shares and looks after together.

The association has about 300 members, each paying CHF 40 a year, and about 60 things in six categories. Each thing has a deposit between CHF 10 and CHF 80, and a loan lasts seven days at most. Volunteers staff the counter on Wednesdays from 5 to 7 p.m. and on Saturdays from 10 a.m. to 1 p.m.

Martina Hostettler is the board member in charge of everything digital. In every chapter she brings an assignment, usually a user story with acceptance criteria. You are the developer, and the app grows from part to part.

| Part | What the app can do afterwards |
|---|---|
| 1 | helper functions evaluate the catalog data |
| 2 | a first catalog, built by hand in JavaScript |
| 3 | the catalog in Vue with search, a filter and a reservation form |
| 4 | cards, search field and dialog as components of their own |
| 5 | the app remembers the search and the favorites |
| 6 | separate pages, a link for every thing and an area for the team |
| 7 | data and reservations through the association's API |
| 8 | tested, accessible and published |

## Learning with AI

AI assistants explain code and find bugs, and if you ask, they write entire solutions. That can support your learning or replace it. When an AI solves an exercise for you, you're left with a solution you don't understand, and understanding is exactly what the exam and the screencast of your project ask for.

Five rules help you keep learning while you work with an assistant.

1. Try it yourself first, for at least ten minutes. Once you have been stuck, you understand the answer better.
2. Ask for a hint, not for the solution, for example "Explain why this test fails, but don't show me any code".
3. Ask for an explanation, line by line, of code you don't understand.
4. Check what the AI gives you. For Vue, assistants often write patterns the course doesn't use or that are outdated, such as the Options API instead of `<script setup>` or Vuex instead of Pinia. The tables of common mistakes in the chapters list the most frequent cases.
5. Never enter passwords, keys or personal data into an AI tool.

You may use AI in the project, for code too. In the screencast you show that you understand your code. The [project assignment](../../project/assignment/) has the details.

## Exercises

::::exercise[Getting started]
Read Martina Hostettler's message again. Write down three things the app must do for members, as user stories in the form "As a member, I want …, so that …".

:::solution[Solution]
These three, for example.

1. As a member, I want to see whether a thing is in right now, so that I don't have to call.
2. As a member, I want to reserve a thing for certain days, so that I'm sure to get it.
3. As a member, I want to search the catalog, so that I can find a thing quickly.

A good user story names who wants something, what they want and why. The "so that" helps you judge later whether a solution solves the real problem.
:::
::::

::::exercise[Going further]
Open the chapter on [props](../../components/props/) and find the parts of a chapter in it. Where are the assignment, the idea, the deep dive and the section "In code", and what are the three exercises?

:::solution[Solution]
The assignment sits at the very top, followed by the learning goals. The idea starts with the sections "One card for every thing" and "Declaring props", and the second of them has a figure. The deep dive "Destructuring props" follows the section on required props and default values. The section "In code" works with the availability example. The exercises deal with the deposit ("Getting started"), the date from which a thing is free again ("Going further") and a component for the list ("Challenge"). Common mistakes, the self-check and the next assignment close the chapter.
:::
::::

::::exercise[Challenge]
A test fails and you're stuck on an exercise. Write a request to an AI assistant that gets you unstuck without giving away the solution.

:::solution[Solution]
This request, for example.

> I'm learning Vue and working on an exercise. The test "shows the deposit with two decimals" fails, and the message is below. Explain what the message means and where I should look. Don't show me any finished code.

It says that you are learning, includes the error message and asks outright for a hint rather than a solution.
:::
::::

## Self-check

::::selfcheck
1. In what order do the parts of a chapter come?
2. What are the tests in the exercise projects for?
3. Why should you open a solution only after trying yourself?
4. How do you show in the project that you understand your code?

:::solution[Answers]
1. The assignment and the learning goals, the idea with an example and sometimes a deep dive, "In your project" in part 8 and the optional topics, then "In code" with its answers, the exercises at three levels, common mistakes, the self-check and the next assignment.
2. They tell you at once which exercises are done and where something is still missing.
3. Searching yourself shows you what you don't understand yet. Merely reading a solution leaves little behind.
4. In the screencast you walk through notable parts of your code, each time with the file, what that part does and why you built it that way.
:::
::::

:::assignment
Martina Hostettler is glad you're joining. "Before we get going, set up your laptop. The chapter [Setup](../setup/) lists what you need."
:::
