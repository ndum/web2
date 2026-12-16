<script setup>
import DueDate from '@/components/DueDate.vue'

// The numbers of the loans that the team looks up at the counter
const loanIds = [4, 6, 7]
</script>

<template>
  <header class="site">
    <span class="brand">Lorraine Commons</span>
  </header>
  <main>
    <h1>[%Rückgaben an der Theke|Returns at the counter%]</h1>
    <section v-for="id in loanIds" :key="id">
      <h2>[%Ausleihe|Loan%] {{ id }}</h2>
      <DueDate :loan-id="id" />
    </section>
  </main>
</template>
