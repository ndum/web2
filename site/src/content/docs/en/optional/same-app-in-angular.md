---
title: The same app in Angular
description: The catalog as Angular components with signals, inputs and outputs, checked by the Angular compiler without the CLI.
sidebar:
  order: 11
---

Angular is a complete framework from Google with a router, forms, an HTTP client and a command-line tool, as the chapter [Frameworks compared](../../vue/frameworks/) describes. Its components are classes with the decorator `@Component` and a template, and Angular uses TypeScript throughout. This page shows the catalog with search and favorites as two Angular components.

## In your project

The [project assignment](../../project/assignment/) allows Angular for your project as well. It pays off if you need it at work or want to build a larger project with firm conventions. After `npm install -g @angular/cli`, you create a new project with `ng new`. Since version 22, a new major version appears once a year and usually gets 24 months of support. Before you start, check which versions of Node and TypeScript it requires, since Angular 22 needs TypeScript 6.0. The table in the section [Transfer](../../vue/frameworks/#transfer) maps the terms of Vue onto those of Angular.

## A small example

The example under `optional/angular/en` works without the CLI. `npm run build` compiles the components with the Angular compiler `ngc`, which also checks the templates against the types.

To see the catalog in the browser, create a project with `ng new`. Copy `catalog.ts`, `item-card.ts` and `item.ts` into its `src/app`, and copy the folder `data` into the project folder. Replace the content of `src/main.ts` with the example's, which starts the app with `bootstrapApplication(Catalog)`. In `src/index.html`, replace `<app-root>` with `<app-catalog>`, because Angular mounts the app at the element that matches the selector of its starting component. If the compiler asks for the option `resolveJsonModule` to import `items.json`, copy it from the example's `tsconfig.json`. `ng serve` then shows the catalog at `http://localhost:4200`.

Signals hold the state, much like `ref` does in Vue. `signal('')` creates a value that the template reads by calling `query()` and that the code changes with `set` or `update`. `computed` derives the hits from it. `@for` needs a key through `track`, and `@empty` shows a text when the list is empty.

::code{file="optional/angular/{lang}/src/app/catalog.ts"}

The card receives its data through `input.required()` and `input()`, and `output()` reports the click, much as `defineProps` and `defineEmits` do in Vue. Since version 19, components are standalone by default, so the catalog lists the card in its `imports` array.

::code{file="optional/angular/{lang}/src/app/item-card.ts"}

The compiler catches mistakes in the templates. If the card is used without the input `item`, ngc reports the error NG8008, and if an `@for` lacks `track`, it reports NG5002. A signal in a template without parentheses causes a type error, since only calling it returns the value.

## Official links

- [Angular, installation](https://angular.dev/installation)
- [Angular, tutorial in the browser](https://angular.dev/tutorials/learn-angular)
- [Angular, signals](https://angular.dev/guide/signals)
- [Angular, versions and support](https://angular.dev/reference/releases)
