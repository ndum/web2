<script setup>
import { inject, ref } from 'vue'

import BaseDialog from './BaseDialog.vue'
import { logoutKey, memberKey } from '@/keys.js'

defineProps({ item: { type: Object, required: true } })

const member = inject(memberKey, null)
const logout = inject(logoutKey, () => {})
// The field starts with the number of the signed-in member and stays editable
const memberNumber = ref(member?.value.number ?? '')
const open = ref(false)

// App changes the member, the form empties the field it owns
function signOut() {
  logout()
  memberNumber.value = ''
}
</script>

<template>
  <form class="fields" @submit.prevent="open = true">
    <p v-if="member" class="member">
      [%Angemeldet als|Signed in as%] {{ member.name }}
      <button type="button" class="logout" @click="signOut">[%Abmelden|Sign out%]</button>
    </p>
    <label for="member">[%Mitgliedernummer|Member number%]</label>
    <input id="member" v-model.trim="memberNumber">
    <button type="submit">[%Anfrage senden|Send request%]</button>
  </form>
  <BaseDialog v-if="open" @close="open = false">
    <template #title>[%Anfrage prüfen|Check the request%]</template>
    <p>{{ item.name }}, {{ memberNumber }}</p>
  </BaseDialog>
</template>
