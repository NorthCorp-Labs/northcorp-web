import { createRouter, createWebHistory } from 'vue-router'

const LandingPage = () => import('./pages/LandingPage.vue')
const LexForgePage = () => import('./pages/LexForgePage.vue')

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'landing', component: LandingPage },
    { path: '/projects/lexforge', name: 'lexforge', component: LexForgePage },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})
