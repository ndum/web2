---
title: Recording architecture decisions
description: Architecture decision records after Nygard with status, context, decision and consequences, numbers and statuses, a decision that supersedes an older one, weighing options and keeping a project's decisions in its repository.
sidebar:
  order: 3
---

:::assignment
The new volunteer asks why the app uses Pinia, why the course API goes through a proxy and why the form no longer asks before you leave it. The first volunteer no longer remembers every reason, and Martina Hostettler never knew any of them.

> As a board member, I want every important decision about the app to be written down with its reasons, so that new volunteers understand it and we can change it deliberately later.

The acceptance criteria are:

1. Every important decision is in the repository as a short text with context, decision and consequences.
2. A decision that no longer holds stays in place and points to the new one.
3. An index lists all decisions with their status.
:::

:::goals
After this chapter you can

- explain what architecture decision records are for,
- record a decision with status, context, decision and consequences,
- supersede a decision with a new one without deleting it,
- weigh options and record them,
- tell which decisions deserve a record of their own.
:::

## Decisions and their reasons

Code shows what an app does but not why it does it that way. To capture the why, Michael Nygard proposed [architecture decision records](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), ADRs for short, in 2011. An ADR records one decision that shapes a piece of software, whether its structure, qualities such as performance or security, its dependencies, its interfaces or the way it's built. It runs one or two pages, and it's written for someone who works on the software later and doesn't know the reasons.

## The structure

Nygard proposes five parts, in the order title, context, decision, status and consequences. The running case app moves the status right below the title, so anyone who opens a decision sees at once whether it still holds.

| Part | Content |
|---|---|
| Title | a short noun phrase after the number, such as "3. Shared state with Pinia" |
| Status | proposed, accepted, rejected, deprecated or superseded, with a link to the new decision for a superseded one |
| Context | the forces acting on the decision, described in neutral terms |
| Decision | what the team will do, in full sentences and in the active voice |
| Consequences | everything that follows from it, good, bad and neutral |

Nygard calls everything that bears on a decision its forces, technical reasons as well as reasons from the team and the project. These forces often pull in different directions, and the context lays them out without deciding yet. In ADR 3 of the running case app, many parts of the app need the same state, which speaks for Pinia. A plain module with `ref` would have worked without an extra package, which speaks against it.

::code{file="case/08-architecture/{lang}/docs/adr/0003-shared-state-with-pinia.md"}

So the context also states what argued against Pinia, and the consequences mention the extra dependency. Whoever reconsiders the decision later finds these sentences most useful, since they show which price the team accepted on purpose.

## Numbers and statuses

Every ADR gets the next number, and no number is ever used twice. A new decision starts out as proposed and then gets accepted or rejected. An accepted decision may later become deprecated or be superseded by a new one.

![The status of an architecture decision. A state diagram with the three columns Start, Decision and Later. A decision starts as a proposal and is accepted or rejected. An accepted decision can later become deprecated or be superseded by a new decision that points to it. No decision is deleted, it keeps its number and stays in the index.](../../../../assets/figures/en/p8c3-adr-status.svg)

## A decision supersedes another

In part 6, the app asked for confirmation before someone left a half-filled form. In part 7, a draft in `sessionStorage` took the place of that question. The old decision stays and points to its successor.

::code{file="case/08-architecture/{lang}/docs/adr/0002-warning-before-leaving.md" lines="1-5"}

The new decision names the old one in its status.

::code{file="case/08-architecture/{lang}/docs/adr/0005-draft-in-session-storage.md" lines="1-5"}

If someone later wonders why the app stopped asking, they find both reasons, the one for adding the question and the one for dropping it.

## Weighing options

When the choice wasn't obvious, a section listing the options that were on the table pays off. The template [MADR](https://adr.github.io/madr/), short for Markdown Architectural Decision Records, has the section "Considered Options" for this in its version 4.0.0 from 2024, plus optional pros and cons for each option. The decision then names the option that won and explains why the others lost.

## The place in the repository

ADRs belong in the repository, right next to the code they explain, so a new decision can land in the same commit as the code it affects. Nygard suggested `doc/arch/adr-NNN.md`, and MADR keeps them in `docs/decisions`. The running case app uses `docs/adr`, with a `README.md` that lists every decision and its status.

## Decisions that deserve an ADR

A decision deserves an ADR if it's hard to undo or would surprise a newcomer. Examples are the framework, how the files are organized, where state lives, the data source, the router's history mode and where the app is published. Variable names or the color of a button don't need one.

## In your project

The [project assignment](../../project/assignment/) doesn't ask for ADRs. Architecture and decisions are a criterion of their own in the rubric, though, and you explain your decisions in the screencast. A short ADR helps here, because a decision you record the moment you make it still comes with all its reasons later.

## In code

The decisions of the running case app are in the folder `case/08-architecture/en/docs/adr` of the course repo. Read them before you write anything.

1. Read ADR 3. Which sentence of the context would you miss most if it were gone?
2. Compare ADR 2 and ADR 5. What does ADR 2 still say, and why does it stay in the repository?
3. The login kept in an `HttpOnly` cookie from [chapter 7.4](../../state/persistence/) has no ADR yet. Write its context in two sentences.
4. Which of these decisions deserve an ADR? The color of the header, Pinia for state, sorting by name as the default, the router's hash mode for the demo that [chapter 8.6](../build-and-deployment/) builds.

:::solution[Answers]
1. Most likely the last sentence. It says that a module with `ref` would have been enough, but that it doesn't show its changes in the developer tools and is harder to set up in tests. Without it, nobody would know that a simpler option existed or why the team passed on it.
2. ADR 2 is still there in full, and only its status changed to "Superseded by ADR 5" with a link. It explains why the app used to ask before leaving, namely because a member had lost a half-filled request. ADR 5 builds on that reason, and the number 2 stays taken.
3. One possible context reads "A login at the counter should survive a reload, but not the night. Any script on the page could read a token in `localStorage`, while no JavaScript can reach a cookie with `HttpOnly`."
4. Pinia for state and the hash mode for the demo, because both are hard to undo or would surprise a newcomer. The running case app records them in ADR 3 and ADR 7. The color of the header and the default sort order each change in a single line and don't need one.
:::

## Exercises

In the exercises, you record decisions about the favorites and the search. The project is in the folder `exercises/08-architecture/adr/en` of the course repo. You write the decisions in `docs/adr`, `template.md` shows the structure, and ADR 1 serves as an example. The tests check the structure, the statuses and the links, but not what the decisions say.

```bash
npm install
npm test
```

::::exercise[Getting started]
Members lose their favorites whenever they reload the page, and the association has no server that could store them. The app therefore keeps them in `localStorage`. Record this decision as ADR 2 "Favorites in localStorage" with the sections Status, Context, Decision and Consequences, in full sentences, and add it to the index `docs/adr/README.md`.

:::solution[Solution]
::code{file="exercises/08-architecture/adr/solution/{lang}/docs/adr/0002-favorites-in-local-storage.md"}

In your version, the status reads "Accepted". The solution already shows the status it has after going further.
:::
::::

::::exercise[Going further]
Members want to see their favorites at the counter and on their phones as well. The association's API should store them for members who are signed in. Record this as ADR 3 "Favorites on the server", which supersedes ADR 2. ADR 2 stays, its status reads "Superseded by" with a link to ADR 3, and the status of ADR 3 names ADR 2 with a link. Update the index.

:::solution[Solution]
::code{file="exercises/08-architecture/adr/solution/{lang}/docs/adr/0003-favorites-on-the-server.md"}

::code{file="exercises/08-architecture/adr/solution/{lang}/docs/adr/README.md"}
:::
::::

::::exercise[Challenge]
The new volunteer suggests putting the search text into a store. Record her suggestion as ADR 4 with the status "Proposed". Between context and decision, add a section "Options" that lists at least two options, and let the decision say which option you propose and why.

:::solution[Solution]
::code{file="exercises/08-architecture/adr/solution/{lang}/docs/adr/0004-search-text-without-a-store.md"}

A proposal only gets accepted or rejected after a discussion. Until then, the ADR records what the team is deciding about.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| An ADR describes what was built but not why. | Describe the forces that led to the decision in the context. |
| An outdated decision gets deleted or overwritten. | Keep it, set its status to "Superseded by" with a link, and refer to it from the new ADR. |
| The consequences only list advantages. | Name the drawbacks and open questions too, since they help with later decisions. |
| Every detail gets an ADR. | Only record decisions that are hard to undo or would surprise a newcomer. |
| An AI assistant writes an ADR with reasons that never mattered in the project. | The context and the reasons come from you. Check every sentence against what actually happened in the project. |

## Self-check

::::selfcheck
1. Which parts does Nygard propose for an ADR?
2. Why does a superseded decision stay in the repository?
3. When is a section with options worth adding?
4. Name two decisions in your project that deserve an ADR.

:::solution[Answers]
1. Title, context, decision, status and consequences.
2. It explains why the app used to work differently, and the new decision builds on its reasons. Its number also stays unique.
3. When several solutions were possible and the choice wasn't obvious.
4. For example the framework, the data source, where state lives or where the app is published.
:::
::::

:::assignment
Shortly afterwards, a bug that had already been fixed shows up in the app again.
:::
