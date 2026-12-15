<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AppNav from '../components/AppNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import CtaBlock from '../components/CtaBlock.vue'
import ProductCard from '../components/ProductCard.vue'
import { useReveal } from '../composables/useReveal'
import { stageMeaning, stageClass } from '../composables/stage'
import { products, type Kind, type Stage } from '../content/products'

const { rescan } = useReveal()
const route = useRoute()
const router = useRouter()

const filters: { key: Kind | 'All'; label: string }[] = [
  { key: 'All', label: 'All work' },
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

const stages = Object.keys(stageMeaning) as Stage[]
</script>

<template>
  <div class="wrap">
    <AppNav current="products" />

    <header class="page-head">
      <div class="crumbs"><RouterLink to="/">NorthCorp Labs</RouterLink><span>/</span><span>Products & work</span></div>
      <h1 class="page-title">Everything we've <em>shipped</em><span class="accent">.</span></h1>
      <p class="lede">
        Our own web products, published research, and systems delivered to customers. Each one has a
        case study covering the problem, how we built it, where it is now, and who uses it.
      </p>
    </header>

    <div class="toolbar">
      <div class="tabs" role="tablist">
        <button
          v-for="f in filters"
          :key="f.key"
          role="tab"
          :aria-selected="active === f.key"
          :class="{ on: active === f.key }"
          @click="pick(f.key)"
        >
          {{ f.label }} <span>{{ count(f.key) }}</span>
        </button>
      </div>
      <div class="legend">
        <span v-for="s in stages" :key="s" class="stage" :class="stageClass(s)" :title="stageMeaning[s]">{{ s }}</span>
      </div>
    </div>

    <section class="grid">
      <div v-for="p in list" :key="p.slug" data-reveal><ProductCard :product="p" /></div>
    </section>

    <CtaBlock title="Have a problem" accent="like these?" />
    <SiteFooter />
  </div>
</template>

<style scoped>
.toolbar {
  display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap;
  padding: 20px 0; border-bottom: 1px solid var(--line); margin-bottom: 28px;
}
.tabs { display: flex; gap: 8px; flex-wrap: wrap; }
.tabs button {
  font-family: 'Geist', sans-serif; font-size: 13px; color: var(--ink-2); cursor: pointer;
  background: transparent; border: 1px solid var(--line-2); border-radius: 99px; padding: 7px 14px;
  transition: all .2s;
}
.tabs button span { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3); margin-left: 6px; }
.tabs button:hover { color: var(--ink); border-color: var(--ink-3); }
.tabs button.on { background: var(--ink); color: var(--bg); border-color: var(--ink); }
.tabs button.on span { color: var(--bg); opacity: .7; }
.legend { display: flex; gap: 8px; flex-wrap: wrap; }
.legend .stage { cursor: help; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding-bottom: 88px; }
@media (max-width: 1100px) { .grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 700px) { .grid { grid-template-columns: 1fr; padding-bottom: 80px; } }
</style>
