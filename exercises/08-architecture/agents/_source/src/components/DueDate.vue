<script setup>
import dayjs from 'dayjs'
import { onMounted, ref } from 'vue'

const props = defineProps({
  loanId: { type: Number, required: true },
})

const until = ref('')

onMounted(async () => {
  const response = await fetch('/loans.json')
  const loans = await response.json()
  const loan = loans.find((entry) => entry.id === props.loanId)
  until.value = dayjs(loan.until).format('[%D.M.YYYY|M/D/YYYY%]')
})
</script>

<template>
  <p v-if="until" class="due">[%Zurück bis|Due back by%] {{ until }}</p>
</template>
