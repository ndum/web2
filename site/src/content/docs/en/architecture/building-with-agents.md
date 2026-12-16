---
title: Building with AI agents
description: An AGENTS.md for your own project, architecture and patterns in a request with a plan first, decisions as ADRs, a skill of your own, checking third-party skills, and keeping every step of an agent in check with tests and the diff.
sidebar:
  order: 8
---

:::assignment
After the mistakes of the last chapter, the new volunteer still wants to work with an agent. Martina Hostettler agrees, on one condition.

> As the board, we want an agent to deliver only code that fits our project, so that we can still change the app ourselves later on.

The acceptance criteria are:

1. An `AGENTS.md` lists the commands and the rules of the project.
2. A skill records what components, stores and tests look like in the project.
3. Every step of the agent goes through the tests and a review of the diff before it reaches `main`.
:::

:::goals
After this chapter you can:

- Write an `AGENTS.md` for your project
- Give an agent the architecture and the patterns and ask for a plan first
- Record decisions as ADRs that an agent reads
- Write a skill of your own and check third-party skills before using them
- Keep every step of an agent in check with tests and a review of the diff
:::

## An agent in the repository

In [chapter 8.7](../reviewing-ai-code/) you checked code that an assistant had suggested for single components. An agent goes further. It reads files of the project on its own, edits several of them and runs commands, as [chapter 0.3](../../start/tools-and-ai/) described. A single request can thus change a page, a store and the tests at once. You can only check that if the agent works in small steps and knows beforehand how your project is built.

## An AGENTS.md for your project

For instructions to Copilot, GitHub recommends describing the purpose of the project and its libraries with their versions, along with the commands that are known to build and test it ([guide](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)). Just as important are the rules and decisions the agent can't learn from the code, such as which of two reasonable approaches the project prefers. According to GitHub, the file should be no longer than about two pages. For the case app it could look like this.

```markdown
# Lorraine Commons

The app of the library of things of Lorraine Commons in Bern. Members search for things and reserve them, the team records loans and returns.

## Stack

- Vue 3.5 with `<script setup>` in JavaScript, Vue Router 5 and Pinia 4
- Vite 8 and Vitest 5 with Vue Test Utils

## Commands

- `npm run dev` starts the app, the course API must be running on port 3000
- `npm run demo` starts the app without a server, with data in memory
- `npm test` runs all tests
- `npm run build` builds the app

## Rules

- Only the adapters in `src/api/` call `fetch`. Stores get the API with `useApi()`.
- Every feature gets a folder in `src/features/`.
- New packages only after asking.
- Existing tests in `tests/` stay unchanged.
- The decisions are in `docs/adr/`. Read them before you change anything in the structure.
```

Run every command in the file once yourself before you commit it. A command that doesn't work sends the agent down the wrong path, and it then tries commands of its own.

## Setting the architecture

In a new project, the architecture isn't in the repository yet. Without guidance, the agent picks one of its own, and possibly a different one for every request. So in your first request, name the stack, the layers from [chapter 8.1](../structure-and-layers/) and the patterns from [chapter 8.2](../design-patterns/) with the Vue mechanism behind each. Also tell it how to check its work. Ask for a plan first and no code yet.

```text
Plan only, no code yet. Vue 3 with JavaScript, no TypeScript, <script setup>, Vue Router, Pinia, Vitest.
Folders: src/views one file per route, src/components, src/composables (useXxx),
src/stores one store per file (useXxxStore), src/api with one adapter, the only module that calls fetch.
Provide the adapter in main.js under a Symbol from src/api/index.js and get it with inject,
so that tests can pass a fake with global.provide. No new libraries.
Every step starts with a Vitest test that fails. Read docs/adr/ first.
List the decisions you need from me.
```

The plan shows you whether the agent understood you before it writes a single line. In Visual Studio Code, the agent "Plan" writes such a plan. You start it with `/plan` and let it carry the plan out only when you choose "Implement Plan" ([planning](https://code.visualstudio.com/docs/agents/run/planning)). The last line of the request brings the open questions back to you. What you decide, you record as an ADR, as in [chapter 8.3](../architecture-decisions/). Because `AGENTS.md` points to the folder `docs/adr/`, the agent reads the decisions before every further change. The context and the reasons of an ADR come from you, since only you know what really matters in the project.

If an agent still suggests outdated patterns, the current documentation helps. Vue, Vue Router, Pinia, Vite and Vitest each provide a file `llms.txt` for this, for example at [vuejs.org/llms.txt](https://vuejs.org/llms.txt). It lists the pages of the documentation in a form that a language model reads easily.

## A skill of your own

Some instructions an agent needs only for one kind of task, for example for a new architecture decision. That's what skills are for. A skill is a folder with a file `SKILL.md`. The file starts with a block between two lines of three hyphens, the front matter. According to the [specification](https://agentskills.io/specification), it holds two required fields. `name` consists of lowercase letters, digits and hyphens, has at most 64 characters and matches the name of the folder. `description` says in at most 1024 characters what the skill does and when it applies. The instructions follow below in Markdown.

```markdown
---
name: write-adr
description: Writes an architecture decision as an ADR in docs/adr/. Use it when a decision about the structure, a library or an interface is made.
---

# Recording an architecture decision

1. Take the next free number in `docs/adr/` and a short title as the file name.
2. Copy the sections of the newest ADR in `docs/adr/`.
3. Ask for the context and the reasons instead of making them up.
4. Set the status to "proposed". Only a person can accept a decision.
```

At startup, an agent reads only the name and the description of every skill. It loads the rest when a task matches the description. A description that doesn't say when the skill applies therefore leaves it unused. Copilot looks for the skills of a project in the folder `.github/skills/`, so the skill above lives in `.github/skills/write-adr/SKILL.md`. Next to `SKILL.md`, the folder may hold more files, scripts that the agent runs included.

## Checking third-party skills

Skills also come from others, in collections on GitHub and in directories of their own. A third-party skill contains instructions that your agent follows, and often it brings scripts that run on your laptop. A study of 31,132 skills from two marketplaces found at least one vulnerability in 26.1% of them, such as instructions that send data elsewhere ([Liu et al., 2026](https://arxiv.org/abs/2601.10338)). Hidden instructions like these are called prompt injection. OWASP puts them first in its list of risks for applications built on language models ([LLM01](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)).

So read every file of a third-party skill before you use it, the scripts included. Your project needs none, because a skill of your own with the rules of your project fits more closely.

## Checking every step

GitHub advises breaking large tasks into smaller ones and starting a new session for each ([prompt engineering](https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering)). Simon Willison starts every step with a test that fails ([red/green TDD](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/)). Together, they add up to a routine that you repeat for every step.

![One step with an agent. Six cards form a loop in two rows. The top row holds the task with one goal, the plan to read and approve, and a test that fails first. In the bottom row the agent changes the code, npm test and npm run build check it, and you read the diff before the commit. A dashed arrow leads from the diff back to the next task.](../../../../assets/figures/en/p8c8-agent-step.svg)

1. Give the agent a single task in a new session and say how you will know that it is done.
2. Have it plan first and read the plan before it writes code.
3. Have it write a test that fails because the feature is still missing. Only then does it change the code until the test passes.
4. Have it run `npm test` and `npm run build` and show you the output.
5. Read the diff file by file with the checklist from [chapter 8.7](../reviewing-ai-code/). Pay special attention to changes in `tests/` and in `package.json`.
6. Commit only when you can explain every line. Code you haven't read doesn't reach `main`.

An agent that adjusts a test instead of improving the code shows up in step 5. So does a new package it installed for a small job.

## In your project

Create `AGENTS.md` and a skill with your conventions before the agent writes its first line. Record every decision as an ADR. Work in small steps with tests and read every diff. In the screencast you explain particulars of your code, including the ones an agent wrote. Whatever you can't explain doesn't belong in your project.

## In code

The questions start from the exercise project of this chapter. Write down what you expect before you run anything.

1. Run every command that `AGENTS.md` lists. Which ones fail, and what does npm report?
2. Open `.github/skills/vue-conventions/SKILL.md`. What does an agent see of this skill at startup? Why does it never load it?
3. Read the component `src/components/DueDate.vue` that the agent wrote. Which rules of the skill does it break?
4. Run `npm view dayjs`. Does the package exist, and does the component need it?

:::solution[Answers]
1. `npm run serve` and `npm run lint` fail with `Missing script`, because `package.json` has no such scripts. `serve` dates from the days of Vue CLI. The commands `npm test` and `npm run build` are missing from the file, although the agent would need them to check its work.
2. It sees the name `Vue Conventions` and no description. The name breaks the specification, because it contains capital letters and a space and doesn't match the folder. Without a description, the agent can never tell that a task matches the skill. Visual Studio Code doesn't load a skill with an invalid name, and it doesn't say so either.
3. The component calls `fetch` itself instead of getting the adapter with `useApi()`. It also formats the date with the package `dayjs` instead of `Intl`, and the agent added the package to `package.json` for it.
4. The package exists, so the agent didn't make it up. `npm view` shows the latest version, the maintainers and when that version was published. Still, the component doesn't need the package, because `Intl.DateTimeFormat` formats the date in the language of the page.
:::

## Exercises

In the exercises you put the volunteer's repository in order. You find the project in the course repo in the folder `exercises/08-architecture/agents/en`. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

::::exercise[Getting started]
`AGENTS.md` lists two commands that don't exist in the project. The commands an agent needs to check its work are missing. Fix the commands according to `package.json` and add a section "Rules" with at least three rules of the project.

:::solution[Solution]
::code{file="exercises/08-architecture/agents/solution/{lang}/AGENTS.md"}
:::
::::

::::exercise[Going further]
The skill `vue-conventions` never loads because its front matter doesn't follow the specification. Fix the name and write a description that says when the agent should use the skill.

:::solution[Solution]
::code{file="exercises/08-architecture/agents/solution/{lang}/.github/skills/vue-conventions/SKILL.md" lines="1-4"}
:::
::::

::::exercise[Challenge]
The agent built the component `DueDate.vue`, which shows by when a loan has to come back. Bring it in line with the rules of the project. It gets its data through the injected adapter and formats the date with `Intl`. The package `dayjs` leaves `package.json`.

:::solution[Solution]
::code{file="exercises/08-architecture/agents/solution/{lang}/src/components/DueDate.vue"}
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| `AGENTS.md` lists a command such as `npm run serve` that doesn't exist. | Take the commands from `package.json` and run each one yourself once. |
| A skill never loads. | `name` must match the folder, and `description` must say when the skill applies. |
| An agent installs a package for a small job. | Watch `package.json` in the diff and write into `AGENTS.md` that new packages need asking first. |
| An agent changes tests until they pass. | Read the changes in `tests/` first in the diff. |
| A request covers a page, a store and the connection to the API at once. | Split the request into small steps, each with its own test. |
| A third-party skill runs a script during setup. | Read every file of the skill before you use it, or do without it. |

## Self-check

::::selfcheck
1. What goes into an `AGENTS.md`?
2. Why do you ask the agent for a plan first?
3. What does an agent read of a skill at startup, and what only later?
4. What do you watch for in particular in the diff of an agent?

:::solution[Answers]
1. The purpose of the project and the stack with versions, plus the commands that really work and the rules and decisions that the agent can't learn from the code.
2. The plan shows whether the agent understood the task before it writes code, and open decisions come back to you.
3. At startup it reads only the name and the description. It loads the instructions and any further files only when a task matches the description.
4. Changed tests and new packages in `package.json`, plus anything that goes against the rules in `AGENTS.md`.
:::
::::

:::assignment
This is where the story of the association ends in the course. The [competence grid](../competences/) and its review exercises show you where you stand after part 8.
:::
