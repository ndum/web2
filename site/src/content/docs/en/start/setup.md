---
title: Setup
description: Node.js and npm, an editor with the Vue extension, Git and GitHub, the browser DevTools and a small project that checks whether everything is ready.
sidebar:
  order: 2
---

:::assignment
Martina Hostettler wants to know whether you're ready to start. "Which tools do you use, and is a project already running on your laptop?"
:::

:::goals
After this chapter you can:

- Install Node.js and npm and check their versions
- Set up an editor with the extension for Vue
- Configure Git and download the course repo
- Open the browser DevTools and read the console
- Install an exercise project, start it and run its tests
:::

## Tools for the course

All you need is a laptop with Windows, macOS or Linux and an internet connection. These are the tools you will install:

1. Node.js with npm, which run JavaScript outside the browser and install packages
2. An editor, ideally Visual Studio Code with the extension "Vue (Official)"
3. Git and a GitHub account, at the latest for your project
4. A current browser such as Firefox, Chrome or Edge

## Node.js and npm

Node.js runs JavaScript outside the browser, and Vite, the tests and many other tools of the course depend on it. npm, the package manager of Node.js, comes along with it.

Download the LTS version from [nodejs.org](https://nodejs.org/). LTS stands for "Long Term Support", and versions with this label get bug fixes for a long time. On Windows the terminal command `winget install OpenJS.NodeJS.LTS` works as well. Then open a new terminal and check the versions.

```bash
node --version
npm --version
```

Node.js 26, the current LTS version, is recommended. The course tools also support Node.js 24 from 24.12 and Node.js 22 from 22.18, but no older versions. Node.js 22 stops receiving fixes in May 2027.

## An editor for Vue

Visual Studio Code is free and handles Vue well once you install the extension "Vue (Official)". The extension colors the code in Vue files, completes names and shows errors while you type. Older guides call it "Volar", its former name. WebStorm supports Vue too, and students get the JetBrains products for free.

## Git and GitHub

Git keeps track of the versions of your code. Install it from [git-scm.com](https://git-scm.com/) or with `winget install Git.Git`. Then open a new terminal, check with `git --version` that Git is ready, and set your name and email address.

```bash
git --version
git config --global user.name "First Last"
git config --global user.email "name@example.com"
```

For the project you need an account on [GitHub](https://github.com/). You download the course repo with Git. `git clone` creates a folder `web2` for it, and `cd` takes you inside, where the exercise projects live in the folder `exercises`.

```bash
git clone https://github.com/ndum/web2.git
cd web2
```

## Without installation in Codespaces

If you aren't allowed to install anything on your laptop, GitHub Codespaces lets you work in the browser. A codespace is a computer in the cloud that runs Visual Studio Code in your browser. The course repo includes a configuration that sets up Node.js 26 and the Vue extension. Open the [course repo on GitHub](https://github.com/ndum/web2), click "Code", choose the tab "Codespaces" and create a codespace on `main`. Its terminal then works like a local one, for example with `npm install` and `npm test`, and when you start `npm run dev`, Codespaces opens the page at an address of its own. Each GitHub account has a monthly allowance for Codespaces, so stop a codespace when you aren't using it.

## The browser DevTools

Every current browser comes with developer tools, which you open with F12, or with Cmd+Option+I on a Mac. Three areas matter most for the course. The console shows the output and the error messages of JavaScript, and you can type JavaScript there and run it with Enter. "Elements" or "Inspector" shows the HTML that is on the page right now. "Network" lists every request to a server. Vue adds the Vue DevTools, which you meet in part 3.

## The setup project

A small project in the course repo checks whether everything is ready. From the folder `web2`, change to the project's folder, install the packages and run the tests.

```bash
cd exercises/00-start/setup/en
npm install
npm test
```

`npm install` downloads the packages listed in `package.json` into the folder `node_modules`. `npm test` runs two tests, one for the version of Node.js and one for whether the start page of the app appears. Once both are green, start the app.

```bash
npm run dev
```

Vite shows an address, usually `http://localhost:5173/`. Open it in the browser to see "Everything is ready" along with the version of Vue. Ctrl+C in the terminal stops the server.

## Exercises and tests

The exercise projects of the chapters work like the setup project, except that you work on them in a copy next to the course repo. The course repo stays unchanged that way, and `git pull` can fetch later fixes of the course without clashing with your solutions. With the terminal in the folder `web2`, this command copies the exercise project of the chapter [Modules and packages](../../javascript/modules/) into a folder `modules` next to the course repo. It works in Git Bash and in the terminal on macOS and Linux.

```bash
cp -r exercises/01-javascript/modules/en ../modules
```

In Windows PowerShell the command is `Copy-Item`.

```powershell
Copy-Item -Recurse exercises\01-javascript\modules\en ..\modules
```

Then change to the copy and install the packages there. For other chapters, use the folder the chapter names and pick your own name for the copy.

```bash
cd ../modules
npm install
npm test
```

Each level has its own file in the folder `tests`, `level-1.test.js` for "Getting started", `level-2.test.js` for "Going further" and `level-3.test.js` for "Challenge". `npm test` runs them all and marks every test with a check mark or a cross. Below a cross you see what was expected and what came out.

To check a single level, name its file, for example `npx vitest run tests/level-1.test.js`. With `npx vitest` the tests run again by themselves whenever you save a change.

## Common mistakes

| Mistake | What helps |
|---|---|
| The terminal doesn't know `node` after the installation. | Close the terminal and open a new one, so it picks up the new path. |
| `npm install` stops with a network error. | Try another network, such as your phone's hotspot. `npm config get proxy` shows whether npm goes through a proxy server to reach the internet, as some company networks require. |
| PowerShell says that `npm.ps1` cannot be loaded because running scripts is disabled. | Type `npm.cmd` instead of `npm`, or use the command prompt or Git Bash, where the commands work the same way. |
| The app runs on port 5174 instead of 5173. | Another project still holds the port, so Vite took the next free one. Stop the old project with Ctrl+C in its terminal. |
| An AI assistant recommends the Vue CLI with `vue create`. | The Vue CLI is no longer developed. New projects start with `npm create vue@latest`, as in part 3. |

## Exercises

::::exercise[Getting started]
Install the setup project and run the tests until both are green. Write down the versions of Node.js and npm.

:::solution[Solution]
`node --version` prints a version that starts with `v`. Any version from Node.js 26 on works, with Node.js 24 you need at least `v24.12.0`, and with Node.js 22 at least `v22.18.0`. `npm --version` prints the version of npm, and `npm test` shows two green tests. If the version test fails, install the current LTS version.
:::
::::

::::exercise[Going further]
Start the project with `npm run dev` and change the text "Everything is ready" in `src/App.vue`. Watch the browser as you save.

:::solution[Solution]
The browser shows the new text without reloading the page. When you save, Vite swaps only the module that changed, which is called hot module replacement. Part 2 covers it in more detail.
:::
::::

::::exercise[Challenge]
Change the name "Lorraine Commons" in `src/App.vue` and run `npm test`. Read the message of the failing test and find out what the test expected.

:::solution[Solution]
The test "shows the start page" fails. Its message shows the text the app displays now and the part that is missing from it, "Lorraine Commons". From now on you read the message of every failing exercise this way. Restore the name afterwards.
:::
::::

## Self-check

::::selfcheck
1. Why do you need Node.js, even though the app ends up running in the browser?
2. What does `npm install` do, and where do the packages go?
3. In which area of the DevTools do you see JavaScript error messages?
4. How do you check only the exercise "Getting started" of an exercise project?

:::solution[Answers]
1. The development tools run on Node.js, among them Vite, the tests and npm. Only the result runs in the browser later.
2. It downloads the packages listed in `package.json` into the folder `node_modules` of the project.
3. In the console.
4. With `npx vitest run tests/level-1.test.js`.
:::
::::

:::assignment
"Laptop running? Then I'd also like to know how you work with AI assistants," writes Martina Hostettler. The [next chapter](../tools-and-ai/) lists every tool of the course and shows how to use AI without handing your learning over to it.
:::
