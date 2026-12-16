---
name: Vue Conventions
---

# Vue conventions

- Components use `<script setup>`. Props have types in `defineProps`, events are declared with `defineEmits`.
- Shared logic lives in composables `useXxx` in `src/composables/`.
- Every store has a file of its own in `src/stores/` and is named `useXxxStore`.
- Only the adapter in `src/api/` fetches data. Components and stores get it with `useApi()`.
- Format dates and amounts with `Intl`, not with a package.
- Every new component gets a test in `tests/`.
