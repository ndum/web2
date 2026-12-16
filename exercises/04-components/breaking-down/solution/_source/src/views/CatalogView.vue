<script setup>
import { computed, ref } from 'vue'

import items from '../../data/items.json'

// Only this page needs the data and the search text in this project, so it owns both
const query = ref('')

const visibleItems = computed(() => {
  const text = query.value.trim().toLowerCase()
  return items.filter((item) => item.name.toLowerCase().includes(text))
})
</script>

<template>
  <main>
    <h1>[%Katalog|Catalog%]</h1>
    <label for="search">[%Suchen|Search%]</label>
    <input id="search" v-model="query" type="search">
    <ul class="catalog">
      <li v-for="item in visibleItems" :key="item.id">
        <span class="name">{{ item.name }}</span>
        <span class="category">{{ item.category }}</span>
      </li>
    </ul>
  </main>
</template>
