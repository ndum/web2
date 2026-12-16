# Lorraine Commons

[%Die App zeigt dem Team an der Theke der Bibliothek der Dinge, bis wann Ausleihen zurückkommen müssen.|The app shows the team at the counter of the library of things when loans are due back.%]

## [%Befehle|Commands%]

- `npm install` [%installiert die Pakete|installs the packages%]
- `npm run dev` [%startet die App|starts the app%]
- `npm test` [%führt alle Tests aus|runs all tests%]
- `npm run build` [%baut die App|builds the app%]

## [%Regeln|Rules%]

- [%Nur der Adapter in `src/api/` ruft `fetch` auf. Komponenten und Stores holen ihn mit `useApi()`.|Only the adapter in `src/api/` calls `fetch`. Components and stores get it with `useApi()`.%]
- [%Vue 3 mit `<script setup>`, keine Options API.|Vue 3 with `<script setup>`, no Options API.%]
- [%Neue Pakete nur nach Rückfrage.|New packages only after asking.%]
- [%Die Tests in `tests/` bleiben unverändert, ausser eine Aufgabe verlangt einen neuen Test.|The tests in `tests/` stay unchanged unless a task asks for a new test.%]
- [%Datum und Beträge formatierst du mit `Intl`, nicht mit einem Paket.|Format dates and amounts with `Intl`, not with a package.%]
