<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import ProductCard from '../components/ProductCard.vue'
import { useReveal } from '../composables/useReveal'
import { products, type Kind } from '../content/products'

const { rescan } = useReveal()
const route = useRoute()
const router = useRouter()

const filters: { key: Kind | 'All'; label: string }[] = [
  { key: 'All', label: 'All' },
  { key: 'Product', label: 'Products' },
  { key: 'Research', label: 'Research' },
  { key: 'Client solution', label: 'Client solutions' },
]
const active = computed<Kind | 'All'>(() => (route.query.kind as Kind) || 'All')
const list = computed(() => (active.value === 'All' ? products : products.filter((p) => p.kind === active.value)))
const count = (k: Kind | 'All') => (k === 'All' ? products.length : products.filter((p) => p.kind === k).length)
function pick(k: Kind | 'All') {
  router.replace({ query: k === 'All' ? {} : { kind: k } })
  rescan()
}
</script>

<template>
  <main class="page">
    <header class="wrap wide page-head">
      <div class="crumbs"><RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span><span>Products</span></div>
      <h1 class="display">Products and systems.</h1>
      <p class="lede">Our own products, research, and systems built for clients. Each page lists stage, current work and results.</p>
    </header>

    <section class="wrap wide">
      <div class="tabs" role="tablist">
        <button
          v-for="f in filters" :key="f.key" role="tab" :aria-selected="active === f.key"
          :class="{ on: active === f.key }" @click="pick(f.key)"
        >{{ f.label }} <span>{{ count(f.key) }}</span></button>
      </div>
      <div class="grid">
        <div v-for="p in list" :key="p.slug" data-reveal><ProductCard :product="p" /></div>
      </div>
    </section>

    <CtaBlock title="Have a workload like these?" />
    <SiteFooter />
  </main>
</template>

<style scoped>
.tabs { display: flex; gap: 4px; flex-wrap: wrap; padding-bottom: 28px; margin-bottom: 40px; border-bottom: 1px solid var(--line); }
.tabs button {
  font-family: var(--font); font-size: 13px; color: var(--ink-2); background: none; cursor: pointer;
  border: 1px solid transparent; border-radius: 999px; height: 32px; padding: 0 14px; transition: color .2s, border-color .2s;
}
.tabs button span { font-family: var(--mono); font-size: 10.5px; color: var(--ink-3); margin-left: 4px; }
.tabs button:hover { color: var(--ink); }
.tabs button.on { color: var(--ink); border-color: var(--line-2); background: rgba(255,255,255,.03); }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px 28px; padding-bottom: 120px; }
@media (max-width: 1000px) { .grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
</style>
