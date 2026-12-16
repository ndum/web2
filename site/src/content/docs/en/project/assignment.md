---
title: Project assignment
description: A single page application of your own, with the project proposal, the preconditions, the screencast and the grading rubric.
sidebar:
  order: 1
  badge:
    text: Hand-in
    variant: tip
---

After the exam you build a single page application of your own. You choose the idea yourself. The [assessment](../../assessment/) page explains how the project counts toward the module grade.

## Frame

The project takes about 20 lessons per person, and almost all of them happen in class. You work alone or, by agreement with your teacher, in a pair. A pair gets one shared grade, and for the same level in the rubric your teacher expects more scope and complexity.

You may use any framework that produces an SPA with client-side routing, such as React, Angular or Svelte. Vue is strongly recommended, because it builds directly on the course, and also with a view to the diploma exam.

AI tools are allowed, for code as well. What counts is your project and that you can explain in the screencast how it is built. How to use them is the topic of [chapter 0.3](../../start/tools-and-ai/) for learning and of [chapter 8.8](../../architecture/building-with-agents/) for working with an agent on a whole project.

The idea has to be your own. Your teacher won't approve a rebuilt tutorial app such as a plain to-do list. You'll find suggestions among the [project ideas](../ideas/).

## Process

1. After the exam your teacher explains the process, and you hand in a short project proposal.
2. Your teacher approves the proposal or asks for changes. Only then does the implementation start.
3. You build the project and commit regularly, throughout the project.
4. By your teacher's deadline you hand in the code with the README and the screencast.

The project proposal is short, half a page is enough. It covers these points:

- The idea and who the app is for
- The most important functions
- The data and the external interfaces, such as a public API, a service with sign-in or a backend of your own
- The framework

Your teacher gives you the dates, the way to hand in your work and the rules on late submissions.

## Preconditions

Your project is graded when all of these points are met:

- Your teacher approved the project proposal.
- The app is an SPA with client-side routing.
- Your teacher has access to the repository, and it shows commits throughout the project.
- The README explains how to start the project.
- The screencast arrives on time.

The product doesn't need to be publicly reachable. It's enough that it runs on your computer and shows in the screencast.

## README

The README stays short. It explains how to install and start the project and names anything else needed, such as environment variables, a key for an API or a test account. The assignment asks for no further documentation, your time is better spent on the project. There's a template under [README template](../readme-template/).

## Screencast

The screencast lasts at most ten minutes, for a pair as well. Anything longer isn't graded. Voice is required, the camera is optional. You may cut, but the code has to be easy to read. Upload the screencast only through the channel your teacher names, never to a public platform.

First show what your product is for and who it serves. Then demonstrate its functions, including what happens when an interface reports an error or there's no data. Finally, explain particular features of your code, each with the file, what the code does and why you built it that way. In a pair, you both speak.

## Grading

The rubric has ten criteria, and each gets 0 to 3 points. The levels mean the same for every criterion.

| Level | Meaning |
|---|---|
| 0 | not present |
| 1 | started |
| 2 | solidly done |
| 3 | extensive and demanding |

The examples in the table show how your teacher recognizes level 3. They aren't a checklist, a project can reach this level in other ways too.

| Area | Criterion | What counts | Examples of level 3 |
|---|---|---|---|
| Scope and complexity | 1 Functions | how many and how varied the functions of the app are | several connected areas, workflows over several steps, functions for different roles |
| Scope and complexity | 2 Data and state | how rich the data model is and how the app manages its state | several kinds of linked data, derived values, state shared across areas, state in the address |
| Scope and complexity | 3 External interfaces | how the app works with services outside it | reading and writing through an API, sign-in, real-time updates, several services combined, a backend of your own |
| Scope and complexity | 4 Navigation and workflows | how the app leads through its pages and workflows | nested layouts, guards with roles, dynamic routes, multi-step workflows that keep their state |
| Implementation | 5 Architecture and decisions | how the code is structured and whether the decisions behind it can be followed | clear layers by feature, a separate layer for the API, patterns used on purpose, decisions justified in the screencast |
| Implementation | 6 Quality | how reliable and accessible the app is | tests of the important workflows, API errors and invalid input handled cleanly, usable with the keyboard, readable code |
| Implementation | 7 Runs as described | whether the project starts and runs with the instructions in the README | starts on a fresh clone with only the commands from the README, runs without errors in the console, plus for example a workflow that tests and builds |
| Screencast | 8 Product | whether it becomes clear what the app is for and who it serves | purpose, target group and main workflow shown clearly in a few minutes |
| Screencast | 9 Functions | how completely the functions are shown | all important functions shown, including how the app handles errors and empty data |
| Screencast | 10 Particulars of the code | how well the particular features of your own code are explained | several particular features explained, each with file, purpose and reason, among them the connection to an interface and a decision with its alternative |

The grade follows linearly from the points, grade = points / 30 × 5 + 1, rounded to tenths. If you do all ten criteria solidly, you get 20 points and the grade 4.3. A 5 or a 6 needs several criteria on level 3, above all in scope and complexity. There's no bonus, extra work counts in scope and complexity.
