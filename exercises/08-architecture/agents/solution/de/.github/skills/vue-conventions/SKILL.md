---
name: vue-conventions
description: Hält fest, wie Komponenten, Composables, Stores, Datenzugriff und Tests in diesem Projekt aussehen. Verwenden, wenn du Komponenten, Composables, Stores oder Tests schreibst oder änderst.
---

# Konventionen für Vue

- Komponenten verwenden `<script setup>`. Props haben Typen in `defineProps`, Events stehen in `defineEmits`.
- Gemeinsame Logik steht in Composables `useXxx` in `src/composables/`.
- Jeder Store hat eine eigene Datei in `src/stores/` und heisst `useXxxStore`.
- Nur der Adapter in `src/api/` holt Daten. Komponenten und Stores bekommen ihn mit `useApi()`.
- Datum und Beträge formatierst du mit `Intl`, nicht mit einem Paket.
- Jede neue Komponente bekommt einen Test in `tests/`.
