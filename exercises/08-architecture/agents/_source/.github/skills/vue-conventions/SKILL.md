---
name: Vue Conventions
---

# [%Konventionen für Vue|Vue conventions%]

- [%Komponenten verwenden `<script setup>`. Props haben Typen in `defineProps`, Events stehen in `defineEmits`.|Components use `<script setup>`. Props have types in `defineProps`, events are declared with `defineEmits`.%]
- [%Gemeinsame Logik steht in Composables `useXxx` in `src/composables/`.|Shared logic lives in composables `useXxx` in `src/composables/`.%]
- [%Jeder Store hat eine eigene Datei in `src/stores/` und heisst `useXxxStore`.|Every store has a file of its own in `src/stores/` and is named `useXxxStore`.%]
- [%Nur der Adapter in `src/api/` holt Daten. Komponenten und Stores bekommen ihn mit `useApi()`.|Only the adapter in `src/api/` fetches data. Components and stores get it with `useApi()`.%]
- [%Datum und Beträge formatierst du mit `Intl`, nicht mit einem Paket.|Format dates and amounts with `Intl`, not with a package.%]
- [%Jede neue Komponente bekommt einen Test in `tests/`.|Every new component gets a test in `tests/`.%]
