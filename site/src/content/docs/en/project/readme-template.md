---
title: README template
description: A short template for the README of your project that explains how to start it and what it needs.
sidebar:
  order: 3
---

The README explains how to start your project. Your teacher follows it on a fresh clone, as the criterion "Runs as described" in the [project assignment](../assignment/#grading) describes. Copy the template into the file `README.md` of your repository, replace the hints in square brackets and leave out what your project doesn't need.

````md
# [Name of the project]

[One or two sentences on what the app does and for whom.]

## Requirements

- Node.js [version] with npm
- [other software, such as Docker for a backend of your own]

## Starting

```bash
npm install
npm run dev
```

The app then runs at [address, such as http://localhost:5173].

## What else you need

[Environment variables from `.env.example`, a key for an API and where to get it, test accounts with their roles, a backend that has to run first.]

## Tests

```bash
npm test
```
````

A key for an API never goes into the repository. Add a line to `.env.example` for every environment variable and write in the README where to get the value.
