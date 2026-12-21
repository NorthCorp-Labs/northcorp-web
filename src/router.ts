import { createRouter, createWebHistory } from 'vue-router'

const SITE = 'NorthCorp Labs'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('./pages/HomePage.vue'), meta: { title: `${SITE}: Precision software. Efficient compute.` } },
    { path: '/products', component: () => import('./pages/ProductsPage.vue'), meta: { title: `Products · ${SITE}` } },
    // Hands-on LexForge workspace (live backend, access-key gated).
    { path: '/products/lexforge/workspace', component: () => import('./pages/LexForgePage.vue'), meta: { title: `LexForge workspace · ${SITE}` } },
    { path: '/products/:slug', component: () => import('./pages/CaseStudyPage.vue') },
    { path: '/achievements', component: () => import('./pages/AchievementsPage.vue'), meta: { title: `Results · ${SITE}` } },
    { path: '/company', component: () => import('./pages/CompanyPage.vue'), meta: { title: `Company · ${SITE}` } },
    { path: '/contact', component: () => import('./pages/ContactPage.vue'), meta: { title: `Contact · ${SITE}` } },
    // Old URLs from the previous site.
    { path: '/projects/lexforge', redirect: '/products/lexforge' },
    { path: '/projects/:slug', redirect: (to) => `/products/${to.params.slug}` },
    { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFoundPage.vue'), meta: { title: `Not found · ${SITE}` } },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 24 }
    if (to.path === from.path) return false // query-only changes (filters)
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title as string
})
