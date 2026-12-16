---
title: Glossary
description: The terms of the course in a sentence or two, with the chapter that introduces them.
---

Each entry explains a term from the course in a sentence or two and links to the chapter that introduces it. Many of these terms stay in English on the German pages too, such as props, slots, store, router and composable, because that's how you meet them in documentation, error messages and code.

| Term | Meaning | Chapter |
|---|---|---|
| Accessibility | The quality of an app that people can use with the keyboard alone, with a screen reader or with strong magnification. | [8.5](../architecture/accessibility/) |
| Action | A function in a store that changes its state, often after a request to the server. | [7.2](../state/pinia/) |
| Adapter | A design pattern that translates an outside interface into the one your own code expects. In the running case app, it hides the course API behind functions like `loadItems()`, so the implementation can be swapped. | [8.2](../architecture/design-patterns/) |
| ADR | A short file that records one architecture decision with its title, status, context, decision and consequences. ADR stands for architecture decision record. | [8.3](../architecture/architecture-decisions/) |
| Agent | An AI assistant that carries out a task in several steps on its own. It reads and edits the files of a project and runs commands such as `npm test`. | [0.3](../start/tools-and-ai/), [8.8](../architecture/building-with-agents/) |
| `AGENTS.md` | A Markdown file in the folder of a project. It holds what an agent cannot learn from the code, such as the commands that check the work and the rules of the project. | [0.3](../start/tools-and-ai/), [8.8](../architecture/building-with-agents/) |
| API | The interface an app uses to get data from a server and send data to it. In the course this is the course API, which serves JSON over HTTP. | [7.3](../state/data-from-an-api/) |
| `async` and `await` | A way of writing asynchronous code so that it reads from top to bottom like ordinary code. `await` waits until a promise is fulfilled. | [1.4](../javascript/async/) |
| Base path | The subfolder an app is published in, such as `/lorraine-commons/` on GitHub Pages. With the option `base`, Vite puts it at the start of every path in the build. | [2.3](../spa/tools/) |
| Build | The step in which Vite bundles and minifies the code for publishing. The result ends up in the folder `dist`. | [2.3](../spa/tools/) |
| Callback | A function you pass to another function so that it can call it later, as with `map` or an event. | [1.3](../javascript/functions-and-arrays/) |
| Closure | A function that keeps access to the variables of the scope it was created in. | [1.3](../javascript/functions-and-arrays/) |
| Component | A building block of the interface with its own template, logic and styles. | [4.1](../components/breaking-down/) |
| Component test | A test that mounts a component and checks what it renders and reports, in the course with Vitest and Vue Test Utils. | [8.4](../architecture/testing/) |
| Composable | A function that bundles state and logic with the Composition API so that several components can use it. Its name starts with `use`. | [5.4](../reactivity/composables/) |
| `computed` | A value that Vue derives from other reactive values and only recalculates when one of them changes. | [3.4](../vue/reactive-state/) |
| CORS | A mechanism by which the server of one origin allows a page from another origin to read its responses. Without that permission the browser blocks the response. CORS stands for cross-origin resource sharing. | [7.3](../state/data-from-an-api/) |
| Coverage | The share of the code that the tests run, such as the lines that at least one test reached. It doesn't show whether a test would notice a mistake in those lines. | [8.4](../architecture/testing/) |
| CSRF | An attack in which another site triggers requests to a different site in the name of a signed-in person. The browser sends that site's cookies along, but it leaves out a cookie marked `SameSite=Strict` on such requests. CSRF stands for cross-site request forgery. | [7.4](../state/persistence/) |
| Dependency injection | A design pattern in which a piece of code gets its dependencies from outside instead of creating them itself, such as a store getting the API. In Vue, `provide` and `inject` pass them on. | [8.2](../architecture/design-patterns/) |
| Deployment | Publishing the built app on a server, in the course on GitHub Pages. | [8.6](../architecture/build-and-deployment/) |
| Design pattern | A proven solution to a problem that keeps coming up when designing software, such as an adapter or a facade. Its name lets you refer to the solution in a single word. | [8.2](../architecture/design-patterns/) |
| Diff | The list of lines that a change adds to or removes from each file. | [0.3](../start/tools-and-ai/) |
| Directive | An attribute in a template such as `v-if`, `v-for` or `v-on` that tells Vue what to do with an element. | [3.3](../vue/template-syntax/) |
| End-to-end test | A test that drives the whole app in a real browser and checks workflows across several pages, for example with Playwright. | [8.4](../architecture/testing/) |
| Environment variable | A value such as the address of the API that Vite reads from files like `.env.local`. In code it is available under `import.meta.env`. | [2.3](../spa/tools/) |
| Event | Something that happens in the browser, such as a click or an input, for which you attach a function to an element with `addEventListener`. In Vue also a message from a child component to its parent, raised with `emit`. | [0.4](../start/entry-test/), [J8](../js/dom-and-events/), [4.3](../components/events-and-v-model/) |
| Event loop | The mechanism that runs waiting tasks such as timers or responses from a server once the call stack is empty. | [1.4](../javascript/async/) |
| Facade | A design pattern that gives a whole subsystem one simple entry point. In the running case app, the catalog store keeps the pages from seeing how it loads and how the API answers. | [8.2](../architecture/design-patterns/) |
| Framework | A foundation that takes care of rendering, reactivity and routing for an app, such as Vue, React or Angular. | [3.1](../vue/frameworks/) |
| Getter | A derived value in a store, like `computed` in a component. In JavaScript in general, a function that runs when a property is read. | [1.5](../javascript/proxies/), [7.2](../state/pinia/) |
| Hash mode | Routing in which the path follows the `#` sign in the address. The browser never sends that part to the server. | [2.2](../spa/spa-by-hand/), [6.1](../routing/vue-router/) |
| History mode | Routing with ordinary paths such as `/items/6`. The server has to deliver the app for every such address. | [6.1](../routing/vue-router/) |
| Hot module replacement | Swapping changed parts such as CSS or a Vue component in the running browser without reloading the whole page, as Vite's dev server does. | [2.3](../spa/tools/) |
| Language model | A program that has learned from a very large amount of text which words are likely to come next. AI assistants are built on one. | [0.3](../start/tools-and-ai/) |
| Layer | A part of an app with a job of its own, such as the features, the shared building blocks or the layer for the API. Imports only point from a layer to the ones below it. | [8.1](../architecture/structure-and-layers/) |
| Lazy loading | Loading the code of a route only when someone opens it. | [6.5](../routing/lazy-loading-and-404/) |
| Lifecycle | The phases of a component from creation through mounting to removal. Hooks such as `onMounted` run in these phases. | [5.3](../reactivity/lifecycle/) |
| Linter | A tool such as ESLint that reads code without running it and reports errors and suspicious spots. | [3.2](../vue/first-project/) |
| Live region | An area of the page, such as one with `role="status"`, whose new content a screen reader reads out without the focus moving there. The area has to be on the page before its content changes. | [8.5](../architecture/accessibility/) |
| `localStorage` | Browser storage that keeps text per origin, even after the browser was closed. | [7.4](../state/persistence/) |
| Lock file | A file such as `package-lock.json` that records the exact versions of every installed package. | [1.1](../javascript/modules/) |
| Mode | The name Vite starts under, such as `development`, `production` or one of your own like `demo`. It decides which extra files Vite reads, such as `.env.demo`. | [8.6](../architecture/build-and-deployment/) |
| Module | A file with its own scope that shares values with `export` and takes values from other modules with `import`. | [1.1](../javascript/modules/) |
| MPA | A multi-page application, a website in which every click on a link loads a new HTML page from the server. | [2.1](../spa/web-pages-and-web-apps/) |
| Mutation test | A test of the tests that builds small mistakes, so-called mutants, into the code and checks whether the tests fail afterwards. A mutant that passes all tests shows a gap in the tests. | [8.4](../architecture/testing/) |
| Navigation guard | A function that Vue Router calls during a navigation. A guard that runs before the change can allow it, redirect it or cancel it. | [6.4](../routing/navigation-guards/) |
| npm | The package manager of Node.js. It installs packages and runs the scripts in `package.json`. | [1.1](../javascript/modules/) |
| Observer | A design pattern in which dependent parts learn automatically that an object has changed. Vue's reactivity follows this pattern. | [8.2](../architecture/design-patterns/) |
| Origin | The scheme, host and port of an address taken together, such as `http://localhost:5173`. The browser keeps storage such as `localStorage` apart by origin and only hands a script responses from another origin when that server allows it with CORS. | [7.3](../state/data-from-an-api/) |
| Parameter | A variable part of a path, such as `:id` in `/items/:id`. | [6.2](../routing/params-and-query/) |
| Persistence | Keeping state across a reload of the page or a later visit. | [7.4](../state/persistence/) |
| Pinia | The library for stores that the Vue documentation recommends for shared state. | [7.2](../state/pinia/) |
| Promise | An object for a result that is only known later. A promise is either fulfilled or rejected. | [1.4](../javascript/async/) |
| Prompt injection | An attack with instructions hidden in text that a language model reads, such as a web page or a skill. | [8.8](../architecture/building-with-agents/) |
| Props | Values a parent component passes to a child component. The child reads them but doesn't change them. | [4.2](../components/props/) |
| Provide and inject | A way to pass values to components further down the tree without handing them down as props. A component makes them available with `provide`, and the others get them with `inject`. | [4.5](../components/provide-and-inject/) |
| Proxy | An object that intercepts access to another object, in JavaScript the basis of Vue's reactivity. In Vite, the part of the dev server that forwards requests to another server is called a proxy too. | [1.5](../javascript/proxies/), [2.3](../spa/tools/) |
| Query | The part of the address after the `?` sign, such as `?q=saw`, used for search and filters. | [6.2](../routing/params-and-query/) |
| Reactivity | Vue's ability to track which values a template or a `computed` reads and to update the interface when those values change. | [5.1](../reactivity/in-detail/) |
| `ref` | A reactive container for a value. In the script you read and write it through `.value`. | [3.4](../vue/reactive-state/) |
| Render function | A function that turns state into HTML. In the course you first write one by hand. | [2.2](../spa/spa-by-hand/) |
| Route | The mapping of a path to a page of the app. | [6.1](../routing/vue-router/) |
| Router | The part of the app that reads the address and shows the matching page. In Vue this is Vue Router. | [6.1](../routing/vue-router/) |
| Scroll position | The point down to which someone has scrolled a page. After back and forward, Vue Router restores it through `scrollBehavior` and `savedPosition`. | [6.5](../routing/lazy-loading-and-404/) |
| Server state | Data that belongs to the server and that an app only keeps a copy of, such as the catalog. | [7.5](../state/server-state/) |
| Session cookie | A cookie without an expiration date, which ends when the browser closes. The course API keeps the sign-in in a session cookie marked `HttpOnly`. | [7.4](../state/persistence/) |
| Session ID | A random identifier by which a server recognizes a session, such as a person's sign-in. It never belongs in browser storage. The course API sends it in a session cookie. | [7.4](../state/persistence/) |
| `sessionStorage` | Browser storage that keeps text only until the tab is closed. | [7.4](../state/persistence/) |
| Single file component | A file ending in `.vue` that holds the template, script and styles of a component. | [3.2](../vue/first-project/) |
| Single page application | A web app that loads once and then changes pages in the browser without fetching new HTML pages from the server. | [2.1](../spa/web-pages-and-web-apps/) |
| Skill | A folder with a file `SKILL.md` that gives an agent instructions for one kind of task. The agent loads it when its description fits the task. | [8.8](../architecture/building-with-agents/) |
| Slot | A placeholder in a component that the parent fills with content of its own. | [4.4](../components/slots/) |
| SSR | Rendering on the server, which creates the HTML of a page before the browser receives it. SSR stands for server-side rendering. | [2.1](../spa/web-pages-and-web-apps/) |
| Stand-in | A replacement that answers like the original from the outside, such as an API that keeps its data in the browser's memory. Demos and tests run with it without a server. | [7.3](../state/data-from-an-api/), [8.2](../architecture/design-patterns/) |
| State | The data an app currently holds and from which it draws the interface. | [7.1](../state/where-state-belongs/) |
| Store | Shared state with actions and getters that several components use. | [7.2](../state/pinia/) |
| Strategy | A design pattern for interchangeable procedures that do the same task. In the running case app, every sort order is a strategy, a function that compares two things. | [8.2](../architecture/design-patterns/) |
| Teleport | A built-in component of Vue that renders part of a component at another place in the DOM, such as a dialog at the end of the page. | [4.5](../components/provide-and-inject/) |
| Template | HTML with Vue's syntax, from which Vue creates the interface of a component. | [3.3](../vue/template-syntax/) |
| Template ref | A reference to an element in the template, for example to move the focus. In Vue you get it with `useTemplateRef`. | [5.3](../reactivity/lifecycle/) |
| Test | Code that checks whether other code does what it should. In the course you write tests with Vitest and Vue Test Utils. | [8.4](../architecture/testing/) |
| Unit test | A test that checks a function, a composable or a store on its own, in the course with Vitest. | [8.4](../architecture/testing/) |
| User story | A wish for the app in one sentence following the pattern "As a …, I want …, so that …". It says who wants something, what that person wants and why. | [0.1](../start/overview/) |
| `v-model` | A two-way binding between an input or a component and a value. | [3.5](../vue/forms/), [4.3](../components/events-and-v-model/) |
| Vibe coding | Building software with an AI assistant without reading and checking the code. | [0.3](../start/tools-and-ai/) |
| Vite | A tool with a dev server and a build for web projects, which create-vue also sets up. | [2.3](../spa/tools/) |
| Watcher | A function that triggers something after a value changes, such as saving or a request to the server. In Vue you write one with `watch` or `watchEffect`. | [5.2](../reactivity/watchers/) |
| WCAG | The W3C's guidelines for accessible web content, with success criteria at the levels A, AA and AAA. WCAG stands for Web Content Accessibility Guidelines, and the current version is 2.2. | [8.5](../architecture/accessibility/) |
| Workflow | A file below `.github/workflows` that describes what GitHub Actions does after an event like a push. In the course, a workflow tests, builds and publishes the app. | [8.6](../architecture/build-and-deployment/) |
