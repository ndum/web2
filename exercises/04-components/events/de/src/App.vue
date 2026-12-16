<script setup>
import { computed, ref } from 'vue'

import ItemCard from '@/components/ItemCard.vue'
import items from '../data/items.json'

const query = ref('')
const category = ref('')

// Every category once, in alphabetical order
const categories = computed(() =>
  [...new Set(items.map((item) => item.category))].sort((a, b) => a.localeCompare(b, 'de-CH')),
)

const visibleItems = computed(() => {
  const text = query.value.trim().toLowerCase()
  return items.filter(
    (item) => item.name.toLowerCase().includes(text) && (category.value === '' || item.category === category.value),
  )
})
</script>

<template>
  <h1>Katalog</h1>
  <div class="search">
    <label for="search">Suchen</label>
    <input id="search" v-model="query" type="search">
  </div>
  <div class="filter">
    <label for="category">Kategorie</label>
    <select id="category" v-model="category">
      <option value="">Alle Kategorien</option>
      <option v-for="name in categories" :key="name">{{ name }}</option>
    </select>
  </div>
  <div class="grid">
    <ItemCard
      v-for="item in visibleItems"
      :id="item.id"
      :key="item.id"
      :name="item.name"
      :category="item.category"
      :available="item.availableFrom === null"
    />
  </div>
</template>
