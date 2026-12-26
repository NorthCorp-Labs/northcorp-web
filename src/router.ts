import { createRouter, createWebHistory } from 'vue-router'

import { company } from './content/site'
import { titles } from './content/copy'
import { findProduct } from './content/products'

const SITE = company.name
const t = (x: string) => `${x} · ${SITE}`

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('./pages/HomePage.vue'), meta: { title: titles.home } },
    { path: '/products', component: () => import('./pages/ProductsPage.vue'), meta: { title: t(titles.products) } },
    // Hands-on LexForge workspace (live backend, access-key gated).
    { path: '/products/lexforge/workspace', component: () => import('./pages/LexForgePage.vue'), meta: { title: t(titles.workspace) } },
    { path: '/products/:slug', component: () => import('./pages/CaseStudyPage.vue') },
    { path: '/achievements', component: () => import('./pages/AchievementsPage.vue'), meta: { title: t(titles.results) } },
    { path: '/company', component: () => import('./pages/CompanyPage.vue'), meta: { title: t(titles.company) } },
    { path: '/careers', component: () => import('./pages/CareersPage.vue'), meta: { title: t(titles.careers) } },
    { path: '/contact', component: () => import('./pages/ContactPage.vue'), meta: { title: t(titles.contact) } },
    // Old URLs from the previous site.
    { path: '/projects/lexforge', redirect: '/products/lexforge' },
    { path: '/projects/:slug', redirect: (to) => `/products/${to.params.slug}` },
    { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFoundPage.vue'), meta: { title: t(titles.notFound) } },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 24 }
    if (to.path === from.path) return false // query-only changes (filters)
    return { top: 0 }
  },
})

// Set the title before the URL changes, so analytics page views carry the new page's name.
router.beforeResolve((to) => {
  const product = to.path.startsWith('/products/') && !to.meta.title ? findProduct(String(to.params.slug)) : undefined
  if (to.meta.title) document.title = to.meta.title as string
  else if (product) document.title = `${product.name} · ${SITE}`
  else if (to.path.startsWith('/products/')) document.title = t(titles.notFound)
})
