# Lorraine Commons

The app shows the team at the counter of the library of things when loans are due back.

## Commands

- `npm install` installs the packages
- `npm run dev` starts the app
- `npm test` runs all tests
- `npm run build` builds the app

## Rules

- Only the adapter in `src/api/` calls `fetch`. Components and stores get it with `useApi()`.
- Vue 3 with `<script setup>`, no Options API.
- New packages only after asking.
- The tests in `tests/` stay unchanged unless a task asks for a new test.
- Format dates and amounts with `Intl`, not with a package.
