<script setup>
import { ref } from 'vue'

import AppHeader from '@/components/AppHeader.vue'
import ItemView from '@/views/ItemView.vue'
import items from '../data/items.json'

// The test member until the login of part 6
const member = ref({ number: 'M-117', name: 'Martina Hostettler' })
</script>

<template>
  <AppHeader />
  <main>
    <ItemView :item="items[0]" />
  </main>
</template>
