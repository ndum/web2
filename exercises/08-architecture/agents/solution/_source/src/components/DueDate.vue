<script setup>
import { onMounted, ref } from 'vue'

import { useApi } from '@/api'

const props = defineProps({
  loanId: { type: Number, required: true },
})

// The adapter comes from main.js, in a test from global.provide
const api = useApi()
// A date without a time is midnight in UTC, so the format uses UTC to show the same day everywhere
const dateFormat = new Intl.DateTimeFormat('[%de-CH|en-US%]', { timeZone: 'UTC' })
const until = ref('')
const error = ref('')

onMounted(async () => {
  const { ok, data } = await api.loadLoan(props.loanId)
  if (ok) until.value = dateFormat.format(new Date(data.until))
  else error.value = data.error
})
</script>

<template>
  <p v-if="until" class="due">[%Zurück bis|Due back by%] {{ until }}</p>
  <p v-else-if="error" class="error">{{ error }}</p>
</template>
