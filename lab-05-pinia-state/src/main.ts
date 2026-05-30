import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import { useTaskStore } from './stores/taskStore.ts'

const pinia = createPinia()

createApp(App).use(pinia).mount('#app')
useTaskStore().loadFromStorage()