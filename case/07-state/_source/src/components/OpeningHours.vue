<script setup>
// The opening days as numbers of getDay, 0 is Sunday, each with its hours
const OPENING_DAYS = [
  { day: 3, name: '[%Mittwoch|Wednesday%]', hours: '[%17 bis 19 Uhr|5 to 7 p.m.%]' },
  { day: 6, name: '[%Samstag|Saturday%]', hours: '[%10 bis 13 Uhr|10 a.m. to 1 p.m.%]' },
]

const weekday = new Date().getDay()
const today = OPENING_DAYS.find((entry) => entry.day === weekday)
// The week of getDay starts on Sunday, so ?? only matters if the opening days change
const next = OPENING_DAYS.find((entry) => entry.day > weekday) ?? OPENING_DAYS[0]

const status = today
  ? `[%Heute offen, ${today.hours}|Open today, ${today.hours}%]`
  : `[%Heute geschlossen, nächste Öffnung am ${next.name}|Closed today, next opening on ${next.name}%]`
</script>

<template>
  <section class="opening-hours">
    <h2>[%Öffnungszeiten|Opening hours%]</h2>
    <p v-for="entry in OPENING_DAYS" :key="entry.day">{{ entry.name }} {{ entry.hours }}</p>
    <p class="today">{{ status }}</p>
  </section>
</template>
