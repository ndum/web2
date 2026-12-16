<script setup>
import { computed } from 'vue'

import CategoryFilter from '@/components/CategoryFilter.vue'
import ItemCard from '@/components/ItemCard.vue'
import SearchBar from '@/components/SearchBar.vue'

const props = defineProps({ items: { type: Array, required: true } })
// Events of a component rise no further than its parent, so the page passes reserve on to App
const emit = defineEmits(['reserve'])

// App owns search text and category, the page reads and changes them through two named models
const query = defineModel('query', { type: String, default: '' })
const category = defineModel('category', { type: String, default: '' })

// Every category once, in alphabetical order
const categories = computed(() =>
  [...new Set(props.items.map((item) => item.category))].sort((a, b) => a.localeCompare(b, '[%de-CH|en%]')),
)

const visibleItems = computed(() => {
  const text = query.value.trim().toLowerCase()
  return props.items.filter(
    (item) => item.name.toLowerCase().includes(text) && (category.value === '' || item.category === category.value),
  )
})
</script>

<template>
  <section>
    <h1>[%Katalog|Catalog%]</h1>
    <SearchBar v-model="query" />
    <CategoryFilter v-model="category" :categories="categories" />
    <div class="grid">
      <ItemCard
        v-for="item in visibleItems"
        :id="item.id"
        :key="item.id"
        :name="item.name"
        :category="item.category"
        :available="item.availableFrom === null"
        @reserve="emit('reserve', $event)"
      />
    </div>
  </section>
</template>
