---
title: Tools and AI
description: Which tools the course uses, how chat, inline suggestions and agents differ, how to learn with AI, what vibe coding is, and which data never go into an AI tool.
sidebar:
  order: 3
---

:::assignment
Martina Hostettler has two more questions before you start.

> Which programs do you actually work with? And I've read that AI assistants write entire apps. But we need someone who can still change our app later on. How do you deal with that?
:::

:::goals
After this chapter you can:

- Name the tools of the course and say when you need them
- Tell chat, inline suggestions and agents apart
- Use AI tools in a way that keeps you learning
- Explain what vibe coding is and when it fits
- Decide which data never go into an AI tool
- Use a file `AGENTS.md` to set how an agent works in a project
:::

## Tools across the course

[Chapter 0.2](../setup/) set up the tools you need from day one. Others join in later parts. The table lists all of them, each with the chapter that introduces it.

| Tool | What it's for | In the course |
|---|---|---|
| Node.js and npm | run the development tools and install packages | [0.2](../setup/) |
| Visual Studio Code with "Vue (Official)" | an editor that understands Vue files and flags errors as you type | [0.2](../setup/) |
| Git and GitHub | keep the versions of your code and, later on, your project | [0.2](../setup/) |
| Browser with DevTools | shows the console, the HTML and the requests to servers | [0.2](../setup/) |
| Vitest | runs the tests of the exercise projects | [0.2](../setup/), your own tests in [8.4](../../architecture/testing/) |
| Vite | starts the development server and builds the app | [2.3](../../spa/tools/) |
| create-vue | creates a Vue project, with a linter if you want one | [3.2](../../vue/first-project/) |
| Vue DevTools | show components and their state in the browser | [3.2](../../vue/first-project/) |
| Course API | plays the association's server from part 7 on | [7.3](../../state/data-from-an-api/) |
| GitHub Actions and GitHub Pages | check and publish the app | [8.6](../../architecture/build-and-deployment/) |
| GitHub Codespaces, optional | replaces the installation with a computer in the cloud | [0.2](../setup/) |
| an AI assistant such as GitHub Copilot, optional | explains code, suggests code and edits files as an agent | this chapter |

You don't install all of these yourself. Vitest, Vite and the Vue DevTools come into every project with `npm install`, and the course API ships with the course repo.

## Three kinds of assistants

An AI assistant is built on a language model, a program that has learned from huge amounts of text and code which words are likely to come next. That is why its answers sound plausible and its code looks right. Whether either is correct, the model doesn't check.

![Three kinds of assistants. Three cards stand side by side. In a chat you read an answer and copy what you need yourself. Inline suggestions complete the code as you type, and the Tab key accepts them. An agent reads and edits files and runs commands. An arrow below the cards shows that the more an assistant does on its own, the more you have to check.](../../../../assets/figures/en/p0c3-assistants.svg)

In a chat you ask a question and read the answer in a separate window. Whatever you need from it, you copy into your files yourself. A chat is a good way to have code or an error message explained to you.

Inline suggestions show up while you type, as gray text after the cursor. The Tab key accepts a suggestion. It all happens so fast that you can easily take over code you never read.

An agent gets a task and carries it out in several steps on its own. It reads files of the project, edits several of them and runs commands such as `npm test` until the task seems done. The diff shows what it changed, the list of lines that were added to or removed from each file. The more an assistant does on its own, the more you have to check afterwards.

The course uses [GitHub Copilot](https://docs.github.com/en/copilot) as its example. In Visual Studio Code, Copilot works in all three ways. Students get the Copilot Student plan at no cost through [GitHub Education](https://github.com/education/students) once GitHub has verified their status. Other assistants work much the same, but their offers change often. You don't need an assistant for the course, since every exercise can be solved without one.

## Learning with AI

AI assistants explain code and find bugs, and if you ask, they write entire solutions. That can support your learning or replace it. When an AI solves an exercise for you, you're left with a solution you don't understand, and understanding is exactly what the exam and the screencast of your project ask for.

A study with nearly 1,000 high school students measured this ([Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122)). One group practiced math with a plain chat. It did better on the practice problems than the group without AI, yet afterwards it scored 17% lower on the exam without AI. The researchers explain this by the group leaning on the chat as a crutch while practicing. A second group practiced with an assistant whose instructions were designed to protect learning, and for them the harm in the exam largely disappeared.

Five rules help you keep learning while you work with an assistant.

1. Try it yourself first, for at least ten minutes. Once you have been stuck, you understand the answer better.
2. Ask for a hint, not for the solution, for example "Explain why this test fails, but don't show me any code".
3. Ask for an explanation, line by line, of code you don't understand.
4. Check what the AI gives you. For Vue, assistants often write patterns the course doesn't use or that are outdated, such as the Options API instead of `<script setup>` or Vuex instead of Pinia. The tables of common mistakes in the chapters list the most frequent cases.
5. Never enter passwords, keys or personal data into an AI tool.

You may use AI in the project, for code too. In the screencast you show that you understand your code. The [project assignment](../../project/assignment/) has the details.

## Vibe coding

The AI researcher Andrej Karpathy coined the term vibe coding in February 2025. He used it for having an assistant write code and accepting every change without reading it, until he almost forgot that the code existed at all. For a throwaway weekend project, he found that fine.

The developer Simon Willison [draws a sharper line](https://simonwillison.net/2025/Mar/19/vibe-coding/). To him, vibe coding means building software with a language model without reviewing the code. If you have read and tested the code and can explain it to someone else, you are developing software with an assistant. That gives you a simple test for your own code.

Vibe coding fits a prototype you throw away afterwards, for example to find out whether a calendar view of the reservations is easier to read than a list. It doesn't fit your project, where the screencast asks you to explain particulars of your code. Even less does it fit code that handles personal data or signs members in.

Research shows why checking matters. In one experiment, participants with an AI assistant wrote less secure code than those without one and more often believed it was secure ([Perry et al., 2023](https://arxiv.org/abs/2211.03622)). Assistants also suggest packages that don't exist. With commercial models, at least 5.2% of the suggested packages were made up, with openly available models 21.7% ([Spracklen et al., 2025](https://arxiv.org/abs/2406.10279)). Whoever publishes a package under such a name gets their code into every project that installs the suggestion unchecked.

So check every suggested package before you install it. `npm view` shows the details of a package from the npm registry, such as its latest version and its maintainers. Field names after the package ask for specific details. The second line asks for the repository and the day the package was first published.

```bash
npm view pinia
npm view pinia time.created repository.url
```

If the package doesn't exist, npm stops with the error `E404`. Often you need no package at all, because JavaScript does the job itself. The tables of common mistakes in part 1 show examples.

## Protecting data

Whatever you type into an assistant goes to its provider's servers, and an agent also sends along the content of the files it reads. Passwords, API keys and personal data therefore never go into an AI tool, not even as an example. The member list of Lorraine Commons with names and email addresses stays with the association. When you need test data, make it up, just as the data in this course are made up.

Since an agent reads the files of your project, use only keys during development that can do little and that you can replace at any time.

## An AGENTS.md for a project

An agent knows a project only as far as it reads it. Whatever it can't learn from the code goes into a file `AGENTS.md` in the project folder. It is plain Markdown with no required fields. [AGENTS.md](https://agents.md/) is not one vendor's product, and Copilot reads the file just like many other agents. It shapes chat and agents but not the suggestions while you type.

For the copy of an exercise project, it could start like this.

```markdown
# Exercise project "Modules and packages"

An exercise project of the course WEB2. The exercises are in chapter 1.1.

## Commands

- `npm install` installs the packages
- `npm test` runs all tests
- `npx vitest run tests/level-1.test.js` checks only the exercise "Getting started"
```

An agent reads this file before it starts working. It then knows which command checks whether an exercise is done. What it may and may not do, you write down in the same style under a heading of its own. How to work with an agent on a whole project is the topic of [chapter 8.8](../../architecture/building-with-agents/) in the optional part 8.

## Common mistakes

| Mistake | What helps |
|---|---|
| An assistant suggests a package you don't know. | Check with `npm view` whether the package exists and who maintains it. Often JavaScript does the job itself. |
| An agent changes a test until it passes. | Read the diff and write into `AGENTS.md` that the files in `tests/` stay unchanged. |
| The assistant answers with `export default { data() { … } }` or with Vuex. | Tell it that the project uses Vue 3 with `<script setup>` and Pinia, ideally in `AGENTS.md`. |
| After the AI solved an exercise, the self-check doesn't work out. | Solve the exercise again without the assistant and ask only for hints. |
| A request contains real names or email addresses. | Make up the data or use placeholders such as `name@example.com`. |

## Exercises

::::exercise[Getting started]
A test fails and you're stuck on an exercise. Write a request to an AI assistant that gets you unstuck without giving away the solution.

:::solution[Solution]
This request, for example.

> I'm learning Vue and working on an exercise. The test "shows the deposit with two decimals" fails, and the message is below. Explain what the message means and where I should look. Don't show me any finished code.

It says that you are learning, includes the error message and asks outright for a hint rather than a solution.
:::
::::

::::exercise[Going further]
For each situation, decide whether it is vibe coding and whether the approach fits. Give your reason in one sentence.

1. One evening you have an assistant write a prototype of a calendar view for the reservations, try it out and then throw it away.
2. An agent builds the reservation form of your project. The tests pass, but you haven't read the code.
3. An agent writes a store. You read the diff, run the tests and can explain every function.
4. You paste the real member list into the chat so that the assistant turns it into test data.

:::solution[Solution]
1. This is vibe coding, and here it fits, because the prototype only serves to try out an idea and never reaches the project.
2. This is vibe coding, and it doesn't fit. Passing tests only show what the tests check, and in the screencast you have to explain particulars of your code.
3. This is not vibe coding. You have read and tested the code and can explain it.
4. This is out of the question, vibe coding or not. Personal data never go into an AI tool, and you make up test data instead.
:::
::::

::::exercise[Challenge]
Write a section "Rules" for the `AGENTS.md` of the exercise project above, so that the agent helps you with the exercises without solving them for you. Think of the five rules for learning with AI.

:::solution[Solution]
These rules, for example.

```markdown
## Rules

- I solve the exercises myself. Explain error messages and give hints, but don't write code into the files under `src/`.
- Never change the files in the folder `tests/`.
- Use Vue 3 with `<script setup>` and Pinia, no Options API and no Vuex.
- Don't install packages.
- Answer in English.
```

The first rule puts rules 2 and 3 for learning with AI into practice. The second keeps an agent from adjusting a test instead of improving your code. The third anticipates rule 4. Because an agent reads the file before every task, you don't have to repeat the rules in each request.
:::
::::

## Self-check

::::selfcheck
1. How does an agent differ from a chat?
2. According to Simon Willison, how can you tell whether code came from vibe coding?
3. Why do you check a suggested package before you install it?
4. What goes into an `AGENTS.md`?

:::solution[Answers]
1. In a chat you read an answer and copy what you need yourself. An agent edits files and runs commands on its own.
2. By whether someone has read and tested the code and can explain it. Taking over code unchecked is vibe coding.
3. Assistants also name packages that don't exist, and someone can later publish harmful code under such a name.
4. What the agent can't learn from the code, such as the commands that check the work and the rules it should follow.
:::
::::

:::assignment
"So now I know what you work with," writes Martina Hostettler. "Next, let's see where you stand with JavaScript." The [entry test](../entry-test/) shows you which basics to brush up before part 1 begins.
:::
