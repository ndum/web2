<script setup>
import { ref } from 'vue'

const items = ref([
  { id: 1, name: 'Drill' },
  { id: 2, name: 'Tent for four' },
  { id: 3, name: 'Raclette oven' },
])
</script>

<template>
  <button type="button" @click="items.shift()">Remove the first thing</button>
  <ul>
    <!-- What someone types stays in the input element, the data know nothing of it -->
    <li v-for="(item, index) in items" :key="item.id">
      {{ index + 1 }}. {{ item.name }}
      <input :aria-label="`Note on ${item.name}`">
    </li>
  </ul>
</template>
