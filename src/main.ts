import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import './style.css'
import { initAnalytics } from './lib/analytics'

document.documentElement.setAttribute('data-theme', 'dark')
initAnalytics()
createApp(App).use(router).mount('#app')
