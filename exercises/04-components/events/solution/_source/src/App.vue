<script setup>
import { ref } from 'vue'

import CatalogView from '@/views/CatalogView.vue'
import items from '../data/items.json'

// App owns search text and category, so that both would survive a visit to the page of a thing
const query = ref('')
const category = ref('')
const message = ref('')

function reserve(id) {
  const item = items.find((entry) => entry.id === id)
  message.value = `[%Reservation für ${item.name} angefragt.|Reservation requested for ${item.name}.%]`
}
</script>

<template>
  <p class="message" role="status">{{ message }}</p>
  <CatalogView v-model:query="query" v-model:category="category" :items="items" @reserve="reserve" />
</template>
