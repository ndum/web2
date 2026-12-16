<script setup>
import { provide, readonly, ref } from 'vue'

import AppHeader from '@/components/AppHeader.vue'
import { logoutKey, memberKey } from '@/keys.js'
import ItemView from '@/views/ItemView.vue'
import items from '../data/items.json'

// The test member until the login of part 6
const member = ref({ number: 'M-117', name: 'Martina Hostettler' })

// Every component below App can inject the member, readonly keeps the changes in App
provide(memberKey, readonly(member))

// Components below may sign the member out, but only through this function of App
provide(logoutKey, () => {
  member.value = null
})
</script>

<template>
  <AppHeader />
  <main>
    <ItemView :item="items[0]" />
  </main>
</template>
