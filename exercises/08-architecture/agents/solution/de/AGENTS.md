# Lorraine Commons

Die App zeigt dem Team an der Theke der Bibliothek der Dinge, bis wann Ausleihen zurückkommen müssen.

## Befehle

- `npm install` installiert die Pakete
- `npm run dev` startet die App
- `npm test` führt alle Tests aus
- `npm run build` baut die App

## Regeln

- Nur der Adapter in `src/api/` ruft `fetch` auf. Komponenten und Stores holen ihn mit `useApi()`.
- Vue 3 mit `<script setup>`, keine Options API.
- Neue Pakete nur nach Rückfrage.
- Die Tests in `tests/` bleiben unverändert, ausser eine Aufgabe verlangt einen neuen Test.
- Datum und Beträge formatierst du mit `Intl`, nicht mit einem Paket.
