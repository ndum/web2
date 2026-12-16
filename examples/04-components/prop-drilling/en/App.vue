<script setup>
import ItemView from './ItemView.vue'

const member = { number: 'M-117', name: 'Martina Hostettler' }
</script>

<template>
  <ItemView :member="member" />
</template>
