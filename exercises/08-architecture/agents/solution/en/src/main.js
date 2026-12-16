import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { apiKey, createApi } from './api'

const app = createApp(App)

// Components and stores get the API from here, a test passes a stand-in with global.provide
app.provide(apiKey, createApi())
app.use(createPinia())

app.mount('#app')
