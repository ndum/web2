<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, name: 'Bohrmaschine' },
  { id: 2, name: 'Zelt für vier Personen' },
  { id: 3, name: 'Raclette-Ofen' },
])
</script>

<template>
  <button type="button" @click="items.shift()">Erstes Ding entfernen</button>
  <ul>
    <!-- What someone types stays in the input element, the data know nothing of it -->
    <li v-for="(item, index) in items" :key="item.id">
      {{ index + 1 }}. {{ item.name }}
      <input :aria-label="`Notiz zu ${item.name}`">
    </li>
  </ul>
</template>
